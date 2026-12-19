import { createHash } from "node:crypto";

// Review candidate only: no Fastify route or production repository imports this module.
const windowMs = 24 * 60 * 60 * 1000;
const priorities = ["low", "normal", "high", "critical"] as const;
type Priority = (typeof priorities)[number];
type Field = "title" | "description";
type Code = "required" | "too_long" | "invalid_type";
type Fields = Partial<Record<Field, Code>>;

export type IntakeScope = Readonly<{
  // The future adapter MUST derive this context from the session and current workspace grant.
  actorId: string;
  workspaceId: string;
  operation: "createTicket";
  key: string;
}>;
export type Receipt = Readonly<{
  status: "committed";
  receipt_id: string;
  ticket_id: string;
  initial_state: "new";
  initial_version: 1;
  received_at: string;
}>;
type NewInput = { title: string; description: string; priority?: Priority };
export type IntakeCommit = Readonly<{
  fingerprint: string;
  acceptedAt: number;
  receipt: Receipt;
  ticket: Readonly<
    NewInput & {
      id: string;
      workspaceId: string;
      reporterId: string;
      state: "new";
      picId: null;
      source: "web";
    }
  >;
  audit: Readonly<{
    event: "ticket_created";
    actorId: string;
    workspaceId: string;
    ticketId: string;
  }>;
}>;
type Seen = { kind: "absent" } | { kind: "retired" } | { kind: "committed"; value: IntakeCommit };
type Tx = { now: number; seen: Seen };
type Update<R> = { response: R; commit?: IntakeCommit };
type StoreResult<R> = { kind: "value"; value: R } | { kind: "denied" };

export interface IntakeStore {
  // A durable adapter must revalidate the actor's grant at the transaction boundary, serialize this
  // scope, pass database time, and publish ticket/audit/receipt together (or reject without receipt).
  // Opaque failure is handled by the service; it does not imply the mutation failed to commit.
  transact<R>(scope: IntakeScope, decide: (tx: Tx) => Update<R>): Promise<StoreResult<R>>;
  // Reads must authorize the same scope with current access inside the read snapshot.
  inspect(scope: IntakeScope): Promise<StoreResult<Tx>>;
}

export type Caller =
  | { kind: "unauthenticated" }
  | { kind: "denied" }
  | { kind: "authorized"; actorId: string; workspaceId: string };

type Notice<S extends number> = Readonly<{ status: S; code: string; field_errors?: Fields }>;
type Create = { status: 201; receipt: Receipt } | Notice<400 | 401 | 403 | 409 | 422 | 503>;
type Lookup =
  | {
      status: 200;
      receipt: {
        status: "committed";
        operation_id: "createTicket";
        receipt_id: string;
        committed_at: string;
        intake_receipt: Receipt;
      };
    }
  | Notice<400 | 401 | 404 | 503>;

function validKey(key: unknown): key is string {
  return (
    typeof key === "string" && key.length >= 1 && key.length <= 128 && !/[^A-Za-z0-9_-]/.test(key)
  );
}

function isInputObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return (
    (proto === Object.prototype || proto === null) &&
    Object.keys(value).every((key) => ["title", "description", "priority"].includes(key))
  );
}

function fieldError(value: unknown, max: number): Code | undefined {
  if (value === undefined) return "required";
  if (typeof value !== "string") return "invalid_type";
  let length = 0;
  for (const _ of value) {
    if (++length > max) return "too_long";
  }
  if (value.trim() === "") return "required";
  return undefined;
}

function validate(body: unknown): { body: NewInput } | { error: Notice<400 | 422> } {
  if (!isInputObject(body)) return { error: { status: 400, code: "MALFORMED_REQUEST" } };
  const b = body as Record<string, unknown>;
  const errors: Fields = {};
  for (const [field, max] of [
    ["title", 120],
    ["description", 2_000],
  ] as const) {
    const x = Object.hasOwn(b, field) ? b[field] : undefined;
    const issue = fieldError(x, max);
    if (issue) errors[field] = issue;
  }
  if (Object.keys(errors).length) {
    return { error: { status: 400, code: "INTAKE_FIELDS_INVALID", field_errors: errors } };
  }
  const p = Object.hasOwn(b, "priority") ? b.priority : undefined;
  if (p !== undefined && !priorities.some((priority) => priority === p)) {
    return { error: { status: 422, code: "INVALID_PRIORITY" } };
  }
  return {
    body: {
      title: b.title as string,
      description: b.description as string,
      priority: p as Priority | undefined,
    },
  };
}

function of(caller: Extract<Caller, { kind: "authorized" }>, key: string): IntakeScope {
  return {
    actorId: caller.actorId,
    workspaceId: caller.workspaceId,
    operation: "createTicket",
    key,
  };
}

function openWindow(now: number, start: number) {
  return (
    Number.isSafeInteger(now) &&
    Number.isSafeInteger(start) &&
    now >= start &&
    now - start < windowMs
  );
}

export function makeIntakeCandidate(store: IntakeStore, uuid: () => string) {
  return {
    async create(caller: Caller, key: unknown, payload: unknown): Promise<Create> {
      if (caller.kind === "unauthenticated") return { status: 401, code: "SESSION_REQUIRED" };
      if (caller.kind === "denied") return { status: 403, code: "ACTION_NOT_ALLOWED" };
      if (!validKey(key)) return { status: 400, code: "MALFORMED_REQUEST" };
      const parsed = validate(payload);
      if ("error" in parsed) return parsed.error;
      const scope = of(caller, key);
      const fingerprint = createHash("sha256").update(JSON.stringify(parsed.body)).digest("hex");
      try {
        const result = await store.transact<Create>(scope, ({ seen, now }) => {
          if (
            seen.kind === "retired" ||
            (seen.kind === "committed" && !openWindow(now, seen.value.acceptedAt))
          ) {
            return { response: { status: 409, code: "INTENT_NOT_REPLAYABLE" } };
          }
          if (seen.kind === "committed") {
            return seen.value.fingerprint === fingerprint
              ? { response: { status: 201, receipt: seen.value.receipt } }
              : { response: { status: 409, code: "INTENT_PAYLOAD_CONFLICT" } };
          }
          if (!Number.isSafeInteger(now) || now < 0) {
            return { response: { status: 503, code: "OUTCOME_UNKNOWN" } };
          }
          const ticket_id = uuid();
          const receipt: Receipt = Object.freeze({
            status: "committed",
            receipt_id: uuid(),
            ticket_id,
            initial_state: "new",
            initial_version: 1,
            received_at: new Date(now).toISOString(),
          });
          const commit: IntakeCommit = Object.freeze({
            fingerprint,
            acceptedAt: now,
            receipt,
            ticket: Object.freeze({
              ...parsed.body,
              id: ticket_id,
              workspaceId: scope.workspaceId,
              reporterId: scope.actorId,
              state: "new",
              picId: null,
              source: "web",
            }),
            audit: Object.freeze({
              event: "ticket_created",
              actorId: scope.actorId,
              workspaceId: scope.workspaceId,
              ticketId: ticket_id,
            }),
          });
          return { response: { status: 201, receipt }, commit };
        });
        return result.kind === "denied"
          ? { status: 403, code: "ACTION_NOT_ALLOWED" }
          : result.value;
      } catch {
        return { status: 503, code: "OUTCOME_UNKNOWN" };
      }
    },
    async lookup(caller: Caller, key: unknown): Promise<Lookup> {
      if (caller.kind === "unauthenticated") return { status: 401, code: "SESSION_REQUIRED" };
      const unknown = { status: 404, code: "RECEIPT_NOT_VISIBLE" } as const;
      if (caller.kind === "denied") return unknown;
      if (!validKey(key)) return { status: 400, code: "MALFORMED_REQUEST" };
      try {
        const result = await store.inspect(of(caller, key));
        if (result.kind === "denied") return unknown;
        const { now, seen } = result.value;
        if (seen.kind !== "committed" || !openWindow(now, seen.value.acceptedAt)) return unknown;
        const receipt = seen.value.receipt;
        return {
          status: 200,
          receipt: {
            status: "committed",
            operation_id: "createTicket",
            receipt_id: receipt.receipt_id,
            // The synthetic implementation uses one clock sample. A durable adapter must
            // supply independently defined receipt and committed timestamps before runtime wiring.
            committed_at: new Date(seen.value.acceptedAt).toISOString(),
            intake_receipt: receipt,
          },
        };
      } catch {
        return { status: 503, code: "OUTCOME_UNKNOWN" };
      }
    },
  };
}
