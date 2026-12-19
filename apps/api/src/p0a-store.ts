import type { Sql, TransactionSql } from "postgres";

// Stable synthetic identifiers; never resolved against a corporate identity directory.
export const ids = {
  workspace: "10000000-0000-4000-8000-000000000001",
  control: "10000000-0000-4000-8000-000000000002",
  category: "10000000-0000-4000-8000-000000000003",
  queue: "10000000-0000-4000-8000-000000000004",
  controlQueue: "10000000-0000-4000-8000-000000000005",
};
export const personas = {
  reporter: ["10000000-0000-4000-8000-000000000011", "Pelapor Uji", ["report"]],
  dispatcher: ["10000000-0000-4000-8000-000000000012", "User Triase", ["triage", "assign"]],
  pic: ["10000000-0000-4000-8000-000000000013", "PIC Uji", ["work"]],
  lead: ["10000000-0000-4000-8000-000000000014", "Team Lead Uji", ["verify", "work"]],
  outsider: ["10000000-0000-4000-8000-000000000015", "User Kontrol", []],
} as const;
export type Persona = keyof typeof personas;
export type Grant = "report" | "triage" | "assign" | "work" | "verify";
export type State = "new" | "manual_triage" | "assigned" | "in_progress" | "resolved" | "closed";
export type Action =
  | "manual_triage"
  | "manual_assign"
  | "in_progress"
  | "resolved"
  | "closed"
  | "return";
type Member = { actor: string; grants: Grant[]; label: string };
export type TicketRow = {
  id: string;
  actor: string;
  state: State;
  version: number;
  title: string;
  description: string;
  received_at: Date;
  first_assigned_at: Date | null;
  category_id: string | null;
  queue_id: string;
  pic: string | null;
  evidence: string | null;
};
export type Scope = { tx: TransactionSql; org: string; actor: string; member: Member };

const schema = `
CREATE SCHEMA nexora_p0a;
CREATE TABLE nexora_p0a.member(
 org uuid NOT NULL, actor uuid NOT NULL, label text NOT NULL, grants text[] NOT NULL,
 active boolean NOT NULL DEFAULT true, PRIMARY KEY(org,actor));
CREATE TABLE nexora_p0a.ticket(
 org uuid NOT NULL, id uuid NOT NULL, actor uuid NOT NULL, state text NOT NULL
 CHECK(state IN ('new','manual_triage','assigned','in_progress','resolved','closed')),
 version integer NOT NULL CHECK(version>0), title text NOT NULL CHECK(char_length(title) BETWEEN 1 AND 120),
 description text NOT NULL CHECK(char_length(description) BETWEEN 1 AND 2000), priority text
 CHECK(priority IN ('low','normal','high','critical')), received_at timestamptz NOT NULL,
 first_assigned_at timestamptz, first_resolved_at timestamptz, category_id uuid, queue_id uuid NOT NULL, pic uuid, evidence text,
 PRIMARY KEY(org,id), FOREIGN KEY(org,actor) REFERENCES nexora_p0a.member(org,actor),
 FOREIGN KEY(org,pic) REFERENCES nexora_p0a.member(org,actor),
 CHECK (state NOT IN ('assigned','in_progress','resolved','closed') OR pic IS NOT NULL),
 CHECK (state NOT IN ('resolved','closed') OR evidence IS NOT NULL));
CREATE TABLE nexora_p0a.intent(
 org uuid NOT NULL, actor uuid NOT NULL, operation text NOT NULL, ikey text NOT NULL,
 fingerprint text NOT NULL, grant_basis text NOT NULL, at timestamptz NOT NULL DEFAULT clock_timestamp(), committed_at timestamptz,
 receipt jsonb, PRIMARY KEY(org,actor,operation,ikey),
 FOREIGN KEY(org,actor) REFERENCES nexora_p0a.member(org,actor),
 CHECK((receipt IS NULL) = (committed_at IS NULL)),
 CHECK(committed_at IS NULL OR committed_at >= at));
CREATE TABLE nexora_p0a.event(
 org uuid NOT NULL, id uuid NOT NULL, ticket uuid NOT NULL, actor uuid NOT NULL,
 kind text NOT NULL, reason text, evidence text, from_state text, to_state text, prior_pic uuid, next_pic uuid, at timestamptz NOT NULL DEFAULT clock_timestamp(), seq bigint GENERATED ALWAYS AS IDENTITY,
 PRIMARY KEY(org,id), FOREIGN KEY(org,ticket) REFERENCES nexora_p0a.ticket(org,id),
 FOREIGN KEY(org,actor) REFERENCES nexora_p0a.member(org,actor));
CREATE TABLE nexora_p0a.audit(
 org uuid NOT NULL, id uuid NOT NULL, ticket uuid NOT NULL, actor uuid NOT NULL, action text NOT NULL, grant_basis text NOT NULL,
 at timestamptz NOT NULL DEFAULT clock_timestamp(), PRIMARY KEY(org,id),
 FOREIGN KEY(org,ticket) REFERENCES nexora_p0a.ticket(org,id),
 FOREIGN KEY(org,actor) REFERENCES nexora_p0a.member(org,actor));
`;

export async function installP0a(owner: Sql, runtimeRole: string) {
  if (!/^[a-z][a-z0-9_]{0,39}$/.test(runtimeRole))
    throw new Error("Invalid synthetic runtime role");
  await owner.begin(async (tx) => {
    const [role] =
      await tx`SELECT rolbypassrls, rolsuper FROM pg_roles WHERE rolname = ${runtimeRole}
      AND rolname <> current_user AND NOT pg_has_role(oid, current_user, 'MEMBER')`;
    if (!role || role.rolsuper || role.rolbypassrls)
      throw new Error("Separate restricted runtime role required");
    await tx.unsafe(schema);
    for (const [name, [id, label, grants]] of Object.entries(personas)) {
      const org = name === "outsider" ? ids.control : ids.workspace;
      await tx`INSERT INTO nexora_p0a.member(org,actor,label,grants) VALUES(${org},${id},${label},${[...grants]})`;
    }
    await tx.unsafe(`GRANT USAGE ON SCHEMA nexora_p0a TO "${runtimeRole}";
      GRANT UPDATE (active) ON nexora_p0a.member TO "${runtimeRole}";
      GRANT SELECT ON nexora_p0a.member TO "${runtimeRole}";
      GRANT SELECT,INSERT,UPDATE ON nexora_p0a.ticket,nexora_p0a.intent TO "${runtimeRole}";
      GRANT SELECT,INSERT ON nexora_p0a.event,nexora_p0a.audit TO "${runtimeRole}";
      GRANT USAGE ON ALL SEQUENCES IN SCHEMA nexora_p0a TO "${runtimeRole}";`);
    for (const t of ["member", "ticket", "intent", "event", "audit"]) {
      const check = "org::text = current_setting('nexora.org', true)";
      await tx.unsafe(`ALTER TABLE nexora_p0a.${t} ENABLE ROW LEVEL SECURITY;
        CREATE POLICY scope ON nexora_p0a.${t} ${t === "member" ? "FOR SELECT" : ""} TO "${runtimeRole}" USING (${check}) ${t === "member" ? "" : `WITH CHECK (${check})`};`);
    }
    // Row locks use UPDATE visibility in PostgreSQL, but runtime may not change memberships.
    await tx.unsafe(`CREATE POLICY member_lock ON nexora_p0a.member FOR UPDATE TO "${runtimeRole}"
      USING (org::text = current_setting('nexora.org', true)) WITH CHECK (false)`);
  });
}

export async function scoped<T>(
  sql: Sql,
  org: string,
  actor: string,
  fn: (s: Scope) => Promise<T>,
) {
  return await sql.begin(async (tx) => {
    await tx`SELECT set_config('nexora.org',${org},true)`;
    const [member] = await tx<Member[]>`SELECT actor,label,grants FROM nexora_p0a.member
      WHERE org=${org} AND actor=${actor} AND active FOR SHARE`;
    return member ? { value: await fn({ tx, org, actor, member }) } : { value: undefined };
  });
}

export function canSee(s: Scope, t: TicketRow) {
  return (
    t.actor === s.actor ||
    t.pic === s.actor ||
    s.member.grants.some((g) => g === "triage" || g === "assign" || g === "verify")
  );
}
export function actions(s: Scope, t: TicketRow): Action[] {
  const g = s.member.grants;
  const out: Action[] = [];
  if (t.state === "new" && g.includes("triage")) out.push("manual_triage");
  if (t.state === "manual_triage" && g.includes("assign")) out.push("manual_assign");
  if (t.pic === s.actor && g.includes("work")) {
    if (t.state === "assigned") out.push("in_progress");
    if (t.state === "in_progress") out.push("resolved");
  }
  if (t.state === "resolved" && g.includes("verify") && t.evidence) out.push("closed", "return");
  return out;
}
export function publicTicket(t: TicketRow) {
  return {
    ticket_id: t.id,
    state: t.state,
    version: t.version,
    source: "web",
    title: t.title,
    description: t.description,
    received_at: t.received_at.toISOString(),
    first_assigned_at: t.first_assigned_at?.toISOString() ?? null,
    category_id: t.category_id,
    queue_id: t.queue_id,
  };
}

export async function eligible(s: Scope, actor?: string) {
  return await s.tx<Member[]>`SELECT actor,label,grants FROM nexora_p0a.member WHERE org=${s.org}
    AND active AND 'work'=ANY(grants) AND (${actor ?? null}::uuid IS NULL OR actor=${actor ?? null})
    ORDER BY actor FOR SHARE`;
}
