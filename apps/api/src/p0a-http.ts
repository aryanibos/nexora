import { randomBytes, timingSafeEqual } from "node:crypto";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { Sql } from "postgres";
import {
  applyMutation,
  commitIntake,
  input,
  key,
  lookup,
  mutation,
  Notice,
  object,
  register,
  uuid,
} from "./p0a-intake.js";
import {
  actions,
  canSee,
  eligible,
  ids,
  personas,
  publicTicket,
  scoped,
  type Persona,
  type Scope,
  type TicketRow,
} from "./p0a-store.js";

type SessionView = { user_id: string; display_name: string; csrf_token: string };
export type P0aOptions = {
  sql: Sql;
  origin: string;
  fixtureAuth?: boolean;
  installAuth?: (
    app: FastifyInstance,
    issue: (person: Persona, reply: FastifyReply) => SessionView,
  ) => void;
};
type Session = SessionView & { persona: Persona; expires: number };
type Params = { orgId?: string; ticketId?: string };
const API = "/api/v1";
const SESSION = "nx_p0a";
const SESSION_TTL = 86400;
const token = () => randomBytes(32).toString("base64url");
const words: Record<string, string> = {
  INTAKE_FIELDS_INVALID: "Periksa isian laporan.",
  OUTCOME_UNKNOWN: "Pengiriman belum terkonfirmasi",
  RECEIPT_NOT_VISIBLE: "Bukti penerimaan belum terkonfirmasi.",
  UNAUTHENTICATED: "Silakan masuk kembali.",
  FORBIDDEN: "Tindakan tidak diizinkan.",
  INTENT_RETIRED: "Jendela pengiriman ini berakhir.",
};
function view(s: Session): SessionView {
  return { user_id: s.user_id, display_name: s.display_name, csrf_token: s.csrf_token };
}
function sessionToken(r: FastifyRequest) {
  const matches = (r.headers.cookie ?? "")
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part.startsWith(SESSION + "="));
  return matches.length === 1 ? matches[0]?.slice(SESSION.length + 1) : undefined;
}
function same(a: unknown, b: string) {
  return (
    typeof a === "string" &&
    a.length === b.length &&
    Buffer.byteLength(a) === Buffer.byteLength(b) &&
    timingSafeEqual(Buffer.from(a), Buffer.from(b))
  );
}
function expires(now: number) {
  return now + SESSION_TTL * 1000;
}
function workspace(p: Persona) {
  return p === "outsider" ? ids.control : ids.workspace;
}
function pruned(s: Map<string, Session>) {
  for (const [key, value] of s) if (value.expires <= Date.now()) s.delete(key);
  if (s.size >= 1000) throw new Notice(429, "SESSION_LIMIT");
}

export function wireP0a(app: FastifyInstance, options: P0aOptions) {
  const origin = new URL(options.origin);
  if (
    origin.origin !== options.origin ||
    origin.hostname !== "127.0.0.1" ||
    origin.protocol !== "http:"
  ) {
    throw new Error("P0A requires an explicit HTTP 127.0.0.1 origin");
  }
  const sessions = new Map<string, Session>();
  const issue = (person: Persona, reply: FastifyReply) => {
    if (!Object.hasOwn(personas, person)) throw new Notice(403, "FORBIDDEN");
    pruned(sessions);
    const previous = sessionToken(reply.request);
    if (previous) sessions.delete(previous);
    const tokenId = token();
    const [user_id, display_name] = personas[person];
    const s = {
      user_id,
      display_name,
      csrf_token: token(),
      persona: person,
      expires: expires(Date.now()),
    };
    sessions.set(tokenId, s);
    reply
      .header("Cache-Control", "no-store")
      .header(
        "Set-Cookie",
        `${SESSION}=${tokenId}; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=${SESSION_TTL}`,
      );
    return view(s);
  };
  function authenticated(r: FastifyRequest) {
    const found = sessionToken(r);
    const session = found ? sessions.get(found) : undefined;
    if (!session || session.expires <= Date.now()) {
      if (found) sessions.delete(found);
      throw new Notice(401, "UNAUTHENTICATED");
    }
    return session;
  }
  function authenticWrite(r: FastifyRequest) {
    const s = authenticated(r);
    if (r.headers.origin !== origin.origin || !same(r.headers["x-csrf-token"], s.csrf_token))
      throw new Notice(403, "FORBIDDEN");
    return s;
  }
  function scope<T>(r: FastifyRequest, s: Session, deny: number, fn: (scope: Scope) => Promise<T>) {
    const { orgId } = r.params as Params;
    if (!uuid(orgId) || orgId !== workspace(s.persona))
      throw new Notice(deny, deny === 404 ? "RECEIPT_NOT_VISIBLE" : "FORBIDDEN");
    return scoped(options.sql, orgId, s.user_id, fn).then(({ value }) => {
      if (value === undefined)
        throw new Notice(deny, deny === 404 ? "RECEIPT_NOT_VISIBLE" : "FORBIDDEN");
      return value;
    });
  }
  const send = (status: number, body: unknown, reply: FastifyReply) =>
    reply.header("Cache-Control", "no-store").code(status).send(body);
  app.setErrorHandler((error, request, reply) => {
    const e = error as { statusCode?: number };
    const status = e.statusCode === 400 || e.statusCode === 413 || e.statusCode === 415 ? 400 : 503;
    const code = status === 400 ? "MALFORMED_REQUEST" : "DEPENDENCY_UNAVAILABLE";
    return send(
      status,
      { error: { code, message: "Permintaan tidak dapat diproses.", request_id: request.id } },
      reply,
    );
  });
  const api = (
    method: "GET" | "POST" | "DELETE",
    path: string,
    handler: (r: FastifyRequest, reply: FastifyReply) => unknown,
  ) => {
    app.route({
      method,
      url: API + path,
      bodyLimit: 16_384,
      handler: async (r, reply) => {
        try {
          return await handler(r, reply);
        } catch (error) {
          const e = error instanceof Notice ? error : new Notice(503, "DEPENDENCY_UNAVAILABLE");
          return send(
            e.status,
            {
              error: {
                code: e.code,
                message: words[e.code] ?? "Permintaan tidak dapat diproses.",
                request_id: r.id,
                ...(e.fields ? { field_errors: e.fields } : {}),
              },
            },
            reply,
          );
        }
      },
    });
  };
  const root = "/orgs/:orgId";
  const ticket = root + "/tickets/:ticketId";
  function tid(r: FastifyRequest) {
    const id = (r.params as Params).ticketId;
    if (!uuid(id)) throw new Notice(404, "NOT_FOUND");
    return id;
  }
  async function fetchTicket(s: Scope, id: string) {
    const [x] = await s.tx<
      TicketRow[]
    >`SELECT * FROM nexora_p0a.ticket WHERE org=${s.org} AND id=${id}`;
    if (!x || !canSee(s, x)) throw new Notice(404, "NOT_FOUND");
    return x;
  }
  if (options.fixtureAuth)
    api("POST", "/local/session", (r, reply) => {
      if (
        r.headers.origin !== origin.origin ||
        !r.headers["content-type"]?.startsWith("application/json")
      )
        throw new Notice(403, "FORBIDDEN");
      const { persona } = object(r.body, ["persona"]);
      if (typeof persona !== "string" || !Object.hasOwn(personas, persona))
        throw new Notice(400, "MALFORMED_REQUEST");
      return send(200, issue(persona as Persona, reply), reply);
    });
  options.installAuth?.(app, issue);
  api("GET", "/local/session", (r, reply) => send(200, view(authenticated(r)), reply));
  api("DELETE", "/local/session", (r, reply) => {
    authenticWrite(r);
    const old = sessionToken(r);
    if (old) sessions.delete(old);
    reply.header("Set-Cookie", `${SESSION}=; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=0`);
    return send(204, undefined, reply);
  });
  api("GET", "/me", (r, reply) =>
    send(200, { subject_scope: authenticated(r).user_id, session_state: "active" }, reply),
  );
  api("GET", "/workspaces", async (r, reply) => {
    const s = authenticated(r),
      org = workspace(s.persona);
    const { value } = await scoped(options.sql, org, s.user_id, async () => true);
    return send(
      200,
      {
        workspaces: value
          ? [
              {
                org_id: org,
                membership_id: s.user_id,
                label: org === ids.control ? "Kontrol B" : "Workspace A",
              },
            ]
          : [],
        next_cursor: null,
      },
      reply,
    );
  });
  api("GET", root + "/local/grants", async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) => ({ grants: s.member.grants })),
      reply,
    ),
  );
  api("GET", root + "/catalog", async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) => ({
        config_version: 1,
        guide_version: 1,
        categories: [{ id: ids.category, label: "Dukungan internal" }],
        queues: [
          { id: s.org === ids.control ? ids.controlQueue : ids.queue, label: "Antrean sintetis" },
        ],
        eligible_people: s.member.grants.includes("assign")
          ? (await eligible(s)).map((v) => ({ membership_id: v.actor, label: v.label }))
          : [],
      })),
      reply,
    ),
  );
  api("GET", root + "/tickets", async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) => {
        const all = s.member.grants.some((g) => g === "triage" || g === "assign" || g === "verify");
        const t = await s.tx<
          TicketRow[]
        >`SELECT id,state,version,received_at,title FROM nexora_p0a.ticket
      WHERE org=${s.org} AND (${all} OR actor=${s.actor} OR pic=${s.actor})
      ORDER BY received_at DESC,id LIMIT 100`;
        return {
          tickets: t.map((x) => ({
            ticket_id: x.id,
            state: x.state,
            version: x.version,
            received_at: x.received_at.toISOString(),
            title: x.title,
          })),
          next_cursor: null,
        };
      }),
      reply,
    ),
  );
  api("GET", ticket, async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) =>
        publicTicket(await fetchTicket(s, tid(r))),
      ),
      reply,
    ),
  );
  api("GET", ticket + "/local/actions", async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) => {
        const t = await fetchTicket(s, tid(r));
        return {
          ticket_id: t.id,
          version: t.version,
          actions: actions(s, t),
          ...(s.member.grants.includes("verify") &&
          (t.state === "resolved" || t.state === "closed") &&
          t.evidence
            ? { verification_evidence: t.evidence }
            : {}),
        };
      }),
      reply,
    ),
  );
  api("GET", ticket + "/events", async (r, reply) =>
    send(
      200,
      await scope(r, authenticated(r), 403, async (s) => {
        const t = await fetchTicket(s, tid(r));
        const rows = await s.tx<
          { id: string; kind: string; at: Date }[]
        >`SELECT id,kind,at FROM nexora_p0a.event WHERE org=${s.org} AND ticket=${t.id} ORDER BY seq LIMIT 100`;
        return {
          events: rows.map((x) => ({
            event_id: x.id,
            type: x.kind,
            at: x.at.toISOString(),
            label: x.kind,
          })),
          next_cursor: null,
        };
      }),
      reply,
    ),
  );
  api("POST", root + "/tickets", async (r, reply) => {
    const s = authenticWrite(r);
    let k: string | undefined, b: ReturnType<typeof input> | undefined;
    await scope(r, s, 403, async (ctx) => {
      if (!ctx.member.grants.includes("report")) throw new Notice(403, "FORBIDDEN");
      k = key(r.headers["idempotency-key"]);
      b = input(r.body);
      await register(ctx, k, b);
      return true;
    });
    if (k === undefined || b === undefined) throw new Notice(503, "DEPENDENCY_UNAVAILABLE");
    const ikey = k,
      payload = b;
    try {
      return send(
        201,
        await scope(r, s, 403, (ctx) =>
          commitIntake(ctx, ikey, payload, () => {
            authenticated(r);
          }),
        ),
        reply,
      );
    } catch (e) {
      if (e instanceof Notice) throw e;
      throw new Notice(503, "OUTCOME_UNKNOWN");
    }
  });
  api("GET", root + "/mutation-receipt", async (r, reply) => {
    const s = authenticated(r);
    const result = await scope(r, s, 404, async (ctx) => {
      const op = r.headers["x-operation-id"];
      if (typeof op !== "string" || op.length > 128 || !op.trim())
        throw new Notice(400, "MALFORMED_REQUEST");
      const rawKey = r.headers["idempotency-key"];
      const k = op === "createTicket" ? key(rawKey) : rawKey;
      if (typeof k !== "string" || !k) throw new Notice(400, "MALFORMED_REQUEST");
      const receipt = await lookup(ctx, op, k);
      if (!receipt) throw new Notice(404, "RECEIPT_NOT_VISIBLE");
      return receipt;
    });
    return send(200, result, reply);
  });
  for (const [name, path, op] of [
    ["transition", "/transitions", "transitionTicket"],
    ["assign", "/decisions", "decideTicket"],
    ["return", "/return", "returnTicket"],
  ] as const)
    api("POST", ticket + path, async (r, reply) => {
      const s = authenticWrite(r);
      const result = await scope(r, s, 403, (ctx) =>
        applyMutation(
          ctx,
          op,
          tid(r),
          key(r.headers["idempotency-key"]),
          mutation(name, r.body),
          () => {
            authenticated(r);
          },
        ),
      );
      return send(200, result, reply);
    });
}
