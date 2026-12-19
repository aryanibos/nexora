import { createHash, randomUUID } from "node:crypto";
import type { Grant, Scope, TicketRow } from "./p0a-store.js";
import { actions, canSee, eligible, ids } from "./p0a-store.js";

export class Notice extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly fields?: Record<string, string>,
  ) {
    super(code);
  }
}
type Input = { title: string; description: string; priority?: string };
type Intent = {
  fingerprint: string;
  grant_basis: Grant;
  at: Date;
  live: boolean;
  committed_at: Date | null;
  receipt: Record<string, string | number> | null;
};

export function object(value: unknown, allowed: readonly string[]): Record<string, unknown> {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    Object.getPrototypeOf(value) !== Object.prototype ||
    !Object.keys(value).every((key) => allowed.includes(key))
  ) {
    throw new Notice(400, "MALFORMED_REQUEST");
  }
  return value as Record<string, unknown>;
}

export function key(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length < 1 ||
    value.length > 128 ||
    /[^A-Za-z0-9_-]/.test(value)
  )
    throw new Notice(400, "MALFORMED_REQUEST");
  return value;
}

export function input(value: unknown): Input {
  const body = object(value, ["title", "description", "priority"]);
  const fields: Record<string, string> = {};
  for (const [field, max] of [
    ["title", 120],
    ["description", 2000],
  ] as const) {
    const x = body[field];
    if (x === undefined || (typeof x === "string" && !x.trim())) fields[field] = "required";
    else if (typeof x !== "string") fields[field] = "invalid_type";
    else if ([...x].length > max) fields[field] = "too_long";
    else if (x.includes("\0") || !x.isWellFormed()) fields[field] = "invalid_type";
  }
  if (Object.keys(fields).length) throw new Notice(400, "INTAKE_FIELDS_INVALID", fields);
  const p = body.priority;
  if (p !== undefined && !["low", "normal", "high", "critical"].some((l) => l === p)) {
    throw new Notice(422, "INVALID_PRIORITY");
  }
  return {
    title: body.title as string,
    description: body.description as string,
    ...(p === undefined ? {} : { priority: p as string }),
  };
}

export const uuid = (value: unknown): value is string =>
  typeof value === "string" &&
  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);
const operation = "createTicket";
const fingerprint = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

function requireReport(s: Scope) {
  if (s.org !== ids.workspace || !s.member.grants.includes("report"))
    throw new Notice(403, "FORBIDDEN");
}

// Phase one is deliberately durably committed before the ticket transaction. Its nonrenewing
// window survives outages between registration and the mutation. No cleanup in a live namespace.
export async function register(s: Scope, ikey: string, body: Input) {
  requireReport(s);
  const { tx, org, actor } = s;
  await tx`INSERT INTO nexora_p0a.intent(org,actor,operation,ikey,fingerprint,grant_basis)
    VALUES(${org},${actor},${operation},${ikey},${fingerprint(body)},'report') ON CONFLICT DO NOTHING`;
}

async function lockIntent(s: Scope, op: string, ikey: string): Promise<Intent | undefined> {
  const { tx, org, actor } = s;
  const locked = await tx`SELECT 1 FROM nexora_p0a.intent
    WHERE org=${org} AND actor=${actor} AND operation=${op} AND ikey=${ikey} FOR UPDATE`;
  if (!locked.length) return;
  // Evaluate expiry after lock acquisition; a stalled replay may cross the cutoff.
  const [row] = await tx<Intent[]>`SELECT fingerprint,at,committed_at,receipt,grant_basis,
    clock_timestamp() < at + interval '24 hours' AS live FROM nexora_p0a.intent
    WHERE org=${org} AND actor=${actor} AND operation=${op} AND ikey=${ikey}`;
  return row;
}

async function writeEvidence(
  s: Scope,
  ticket: string,
  action: string,
  event: string,
  after?: {
    reason: string;
    evidence?: string;
    prior: TicketRow;
    state: TicketRow["state"];
    nextPic: string | null;
    grant: string;
  },
) {
  const { tx, org, actor } = s;
  await tx`INSERT INTO nexora_p0a.event(org,id,ticket,actor,kind,reason,evidence,from_state,to_state,prior_pic,next_pic)
    VALUES(${org},${event},${ticket},${actor},${action},${after?.reason ?? null},${after?.evidence ?? null},
      ${after?.prior.state ?? null},${after?.state ?? "new"},${after?.prior.pic ?? null},${after?.nextPic ?? null})`;
  await tx`INSERT INTO nexora_p0a.audit(org,id,ticket,actor,action,grant_basis)
    VALUES(${org},${randomUUID()},${ticket},${actor},${action},${after?.grant ?? "report"})`;
}

async function storeReceipt(
  s: Scope,
  op: string,
  ikey: string,
  receipt: Record<string, string | number>,
) {
  const { tx, org, actor } = s;
  // Timestamp is an authoritative in-transaction finalization sample, not a WAL commit timestamp.
  const rows =
    await tx`UPDATE nexora_p0a.intent SET receipt=${tx.json(receipt)},committed_at=clock_timestamp()
    WHERE org=${org} AND actor=${actor} AND operation=${op} AND ikey=${ikey}
    AND receipt IS NULL AND clock_timestamp() < at + interval '24 hours' RETURNING ikey`;
  if (rows.length !== 1) throw new Notice(410, "INTENT_RETIRED");
}

export async function commitIntake(s: Scope, ikey: string, body: Input, checkSession: () => void) {
  requireReport(s);
  const stored = await lockIntent(s, operation, ikey);
  checkSession();
  if (!stored || !stored.live) throw new Notice(410, "INTENT_RETIRED");
  if (stored.fingerprint !== fingerprint(body)) throw new Notice(409, "IDEMPOTENCY_CONFLICT");
  if (stored.receipt) return stored.receipt;
  const { tx, org, actor } = s;
  const ticket = randomUUID();
  await tx`INSERT INTO nexora_p0a.ticket(org,id,actor,state,version,title,description,priority,received_at,queue_id)
    SELECT org,${ticket},actor,'new',1,${body.title},${body.description},${body.priority ?? null},at,
    ${ids.queue} FROM nexora_p0a.intent
    WHERE org=${org} AND actor=${actor} AND operation=${operation} AND ikey=${ikey}
    AND clock_timestamp() < at + interval '24 hours' RETURNING id`.then((rows) => {
    if (rows.length !== 1) throw new Notice(410, "INTENT_RETIRED");
  });
  await writeEvidence(s, ticket, "ticket_created", randomUUID());
  // Read canonical registration time, using pg textual UTC for wire precision across retries.
  const receipt = {
    status: "committed",
    ticket_id: ticket,
    receipt_id: randomUUID(),
    initial_state: "new",
    initial_version: 1,
    received_at: stored.at.toISOString(),
  };
  checkSession();
  await storeReceipt(s, operation, ikey, receipt);
  return receipt;
}

export async function lookup(s: Scope, op: string, ikey: string) {
  const { tx, org, actor } = s;
  if (op === operation && !s.member.grants.includes("report")) return;
  const [row] = await tx<Intent[]>`SELECT receipt,committed_at,grant_basis FROM nexora_p0a.intent
    WHERE org=${org} AND actor=${actor} AND operation=${op} AND ikey=${ikey}
    AND clock_timestamp() < at + interval '24 hours'`;
  if (!row?.committed_at || !row.receipt || !s.member.grants.includes(row.grant_basis)) return;
  if (op !== operation) {
    const [ticket] = await tx<
      TicketRow[]
    >`SELECT * FROM nexora_p0a.ticket WHERE org=${org} AND id=${row.receipt.ticket_id as string}`;
    if (!ticket || !canSee(s, ticket) || (row.grant_basis === "work" && ticket.pic !== s.actor))
      return;
  }
  return {
    status: "committed",
    operation_id: op,
    receipt_id: row.receipt.receipt_id,
    committed_at: row.committed_at.toISOString(),
    ...(op === operation
      ? { intake_receipt: row.receipt }
      : { resource_id: row.receipt.ticket_id, resource_version: row.receipt.version }),
  };
}

type Mutation = {
  action: "manual_assign" | "manual_triage" | "in_progress" | "resolved" | "closed" | "return";
  expected: number;
  reason: string;
  evidence?: string;
  category?: string;
  queue?: string;
  assignee?: string;
};
export function mutation(name: "assign" | "transition" | "return", value: unknown): Mutation {
  const body = object(
    value,
    name === "assign"
      ? [
          "decision",
          "expected_version",
          "reason_code",
          "category_id",
          "queue_id",
          "pic_membership_id",
        ]
      : name === "return"
        ? ["expected_version", "reason_code"]
        : ["target", "expected_version", "reason_code", "evidence_note"],
  );
  if (
    !Number.isSafeInteger(body.expected_version) ||
    Number(body.expected_version) < 1 ||
    typeof body.reason_code !== "string" ||
    !body.reason_code.trim() ||
    [...body.reason_code].length > 500 ||
    /\0/.test(body.reason_code) ||
    !body.reason_code.isWellFormed()
  )
    throw new Notice(422, "INVALID_TRANSITION");
  const common = { expected: Number(body.expected_version), reason: body.reason_code };
  if (name === "return") return { ...common, action: "return" };
  if (name === "assign") {
    if (
      body.decision !== "manual_assign" ||
      !uuid(body.category_id) ||
      !uuid(body.queue_id) ||
      !uuid(body.pic_membership_id)
    )
      throw new Notice(422, "INVALID_ASSIGNMENT");
    return {
      ...common,
      action: "manual_assign",
      category: body.category_id,
      queue: body.queue_id,
      assignee: body.pic_membership_id,
    };
  }
  switch (body.target) {
    case "manual_triage":
    case "in_progress":
    case "closed":
      if (body.evidence_note !== undefined) throw new Notice(422, "INVALID_TRANSITION");
      return { ...common, action: body.target };
    case "resolved":
      if (
        typeof body.evidence_note !== "string" ||
        !body.evidence_note.trim() ||
        [...body.evidence_note].length > 2000 ||
        /\0/.test(body.evidence_note) ||
        !body.evidence_note.isWellFormed()
      )
        throw new Notice(422, "INVALID_EVIDENCE");
      return { ...common, action: "resolved", evidence: body.evidence_note };
    default:
      throw new Notice(422, "INVALID_TRANSITION");
  }
}

const grant = {
  manual_assign: "assign",
  manual_triage: "triage",
  in_progress: "work",
  resolved: "work",
  closed: "verify",
  return: "verify",
} as const;
export async function applyMutation(
  s: Scope,
  op: string,
  tid: string,
  ikey: string,
  m: Mutation,
  checkSession: () => void,
) {
  const { tx, org, actor } = s;
  const [t] = await tx<
    TicketRow[]
  >`SELECT * FROM nexora_p0a.ticket WHERE org=${org} AND id=${tid} FOR UPDATE`;
  if (!t || !canSee(s, t)) throw new Notice(404, "NOT_FOUND");
  if (
    !s.member.grants.includes(grant[m.action]) ||
    ((m.action === "in_progress" || m.action === "resolved") && t.pic !== actor)
  )
    throw new Notice(403, "FORBIDDEN");
  const hash = fingerprint({ tid, m });
  await tx`INSERT INTO nexora_p0a.intent(org,actor,operation,ikey,fingerprint,grant_basis)
    VALUES(${org},${actor},${op},${ikey},${hash},${grant[m.action]}) ON CONFLICT DO NOTHING`;
  const old = await lockIntent(s, op, ikey);
  checkSession();
  if (!old?.live) throw new Notice(410, "INTENT_RETIRED");
  if (old.fingerprint !== hash) throw new Notice(409, "IDEMPOTENCY_CONFLICT");
  if (old.receipt) return old.receipt;
  if (t.version !== m.expected) throw new Notice(409, "VERSION_CONFLICT");
  if (!actions(s, t).includes(m.action)) throw new Notice(409, "STATE_CONFLICT");
  let pose = t.pic;
  let category = t.category_id;
  let state: TicketRow["state"];
  if (m.action === "manual_assign") {
    if (
      m.queue !== t.queue_id ||
      m.category !== ids.category ||
      !m.assignee ||
      (await eligible(s, m.assignee)).length !== 1
    )
      throw new Notice(422, "NO_ELIGIBLE_PIC");
    pose = m.assignee;
    category = m.category;
    state = "assigned";
  } else if (m.action === "return") {
    if (pose && (await eligible(s, pose)).length === 1) state = "in_progress";
    else {
      state = "manual_triage";
      pose = null;
    }
  } else state = m.action;
  const rows =
    await tx`UPDATE nexora_p0a.ticket SET state=${state},pic=${pose},category_id=${category},
    first_assigned_at=CASE WHEN ${state}='assigned' THEN coalesce(first_assigned_at,clock_timestamp()) ELSE first_assigned_at END,
    first_resolved_at=CASE WHEN ${state}='resolved' THEN coalesce(first_resolved_at,clock_timestamp()) ELSE first_resolved_at END,
    evidence=${m.evidence ?? (m.action === "return" ? null : t.evidence)},version=version+1
    WHERE org=${org} AND id=${tid} AND version=${m.expected} RETURNING version`;
  if (rows.length !== 1) throw new Notice(409, "VERSION_CONFLICT");
  const event = randomUUID();
  const receipt = {
    status: "committed",
    receipt_id: randomUUID(),
    ticket_id: tid,
    state,
    version: m.expected + 1,
    event_id: event,
  };
  await writeEvidence(s, tid, m.action, event, {
    reason: m.reason,
    evidence: m.evidence,
    prior: t,
    state,
    nextPic: pose,
    grant: grant[m.action],
  });
  checkSession();
  await storeReceipt(s, op, ikey, receipt);
  return receipt;
}
