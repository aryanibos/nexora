import assert from "node:assert/strict";
import { test } from "node:test";
import { startP0aPostgres, runtimeRole } from "../../../tooling/p0a-postgres.mjs";
import { createApp } from "../dist/app.js";
import { ids, installP0a, personas } from "../dist/p0a-store.js";

const origin = "http://127.0.0.1:4197";
const org = "/api/v1/orgs/" + ids.workspace;
const report = {
  title: "Monitor antrean uji",
  description: "Tampilan sintetis tidak memuat data contoh.",
};

test("P0A uses real PostgreSQL for isolated ticket lifecycle, receipts, and rollback", async (t) => {
  const db = await startP0aPostgres({
    binDir: process.env.NEXORA_PG_BIN,
    shareDir: process.env.NEXORA_PG_SHARE,
  });
  const app = createApp({ sql: db.sql, origin, fixtureAuth: true });
  t.after(async () => {
    await app.close();
    await db.close();
  });
  await installP0a(db.owner, runtimeRole);
  const auth = async (persona) => {
    const r = await app.inject({
      method: "POST",
      url: "/api/v1/local/session",
      headers: { origin },
      payload: { persona },
    });
    assert.equal(r.statusCode, 200, r.body);
    const c = r.headers["set-cookie"];
    assert.match(c, /HttpOnly.*SameSite=Strict/);
    return { origin, cookie: c.split(";")[0], "x-csrf-token": r.json().csrf_token };
  };
  const reporter = await auth("reporter"),
    dispatcher = await auth("dispatcher"),
    pic = await auth("pic"),
    lead = await auth("lead"),
    outsider = await auth("outsider");
  let seq = 0;
  const post = (actor, suffix, payload, key = "key-" + ++seq) =>
    app.inject({
      method: "POST",
      url: org + suffix,
      headers: { ...actor, "idempotency-key": key },
      payload,
    });
  const get = (actor, suffix, extra = {}) =>
    app.inject({ url: org + suffix, headers: { ...actor, ...extra } });
  const lookup = (actor, key) =>
    get(actor, "/mutation-receipt", { "idempotency-key": key, "x-operation-id": "createTicket" });
  const expect = (r, status) => {
    assert.equal(r.statusCode, status, r.body);
    return r.body ? r.json() : undefined;
  };
  const create = async () => expect(await post(reporter, "/tickets", report), 201).ticket_id;
  const move = async (actor, id, target, expected_version, extras = {}) =>
    post(actor, "/tickets/" + id + "/transitions", {
      target,
      expected_version,
      reason_code: target,
      ...extras,
    });
  const assign = (id, actor) =>
    post(dispatcher, "/tickets/" + id + "/decisions", {
      decision: "manual_assign",
      expected_version: 2,
      reason_code: "manual_assign",
      category_id: ids.category,
      queue_id: ids.queue,
      pic_membership_id: personas[actor][0],
    });

  await t.test(
    "tenant A/B, CSRF, durable replay, original receipt and exact key conflict",
    async () => {
      expect(await post({}, "/tickets", report), 401);
      expect(await post({ ...reporter, origin: "http://127.0.0.1:9999" }, "/tickets", report), 403);
      expect(await post(dispatcher, "/tickets", report), 403);
      expect(await post(outsider, "/tickets", report), 403);
      const noB = await app.inject({
        method: "POST",
        url: "/api/v1/orgs/" + ids.control + "/tickets",
        headers: { ...outsider, "idempotency-key": "control-negative" },
        payload: report,
      });
      expect(noB, 403);
      const invalid = expect(await post(reporter, "/tickets", { ...report, title: "   " }), 400);
      assert.deepEqual(invalid.error.field_errors, { title: "required" });
      const res = await Promise.all([
        post(reporter, "/tickets", report, "same-key"),
        post(reporter, "/tickets", report, "same-key"),
      ]);
      const first = expect(res[0], 201);
      assert.deepEqual(expect(res[1], 201), first);
      assert.equal(
        expect(
          await post(reporter, "/tickets", { ...report, title: "Laporan baru" }, "same-key"),
          409,
        ).error.code,
        "IDEMPOTENCY_CONFLICT",
      );
      assert.deepEqual(expect(await lookup(reporter, "same-key"), 200).intake_receipt, first);
      assert.equal(
        expect(await lookup(outsider, "same-key"), 404).error.code,
        "RECEIPT_NOT_VISIBLE",
      );
      expect(await lookup(reporter, "never-created"), 404);
      const [rows, events, audits] = await Promise.all([
        db.owner`SELECT count(*)::int AS n FROM nexora_p0a.ticket`,
        db.owner`SELECT count(*)::int AS n FROM nexora_p0a.event`,
        db.owner`SELECT count(*)::int AS n FROM nexora_p0a.audit`,
      ]);
      assert.deepEqual([rows[0].n, events[0].n, audits[0].n], [1, 1, 1]);
      const out = await db.sql`SELECT id FROM nexora_p0a.ticket WHERE org=${ids.workspace}`;
      assert.equal(out.length, 0, "no tenant context is default deny");
      const control = await db.sql.begin(async (tx) => {
        await tx`SELECT set_config('nexora.org',${ids.control},true)`;
        return await tx`SELECT id FROM nexora_p0a.ticket`;
      });
      assert.equal(control.length, 0);
      await db.owner`UPDATE nexora_p0a.intent SET at=clock_timestamp()-interval '24 hours' WHERE ikey='same-key'`;
      expect(await lookup(reporter, "same-key"), 404);
      assert.equal(
        expect(await post(reporter, "/tickets", report, "same-key"), 410).error.code,
        "INTENT_RETIRED",
      );
    },
  );

  await t.test("manual flow, PIC-only denial, dual-role close, both Return branches", async () => {
    for (const assignee of ["lead", "pic", "pic"]) {
      const id = await create(),
        actor = assignee === "lead" ? lead : pic;
      expect(await get(outsider, "/tickets/" + id), 403);
      expect(await move(reporter, id, "manual_triage", 1), 403);
      assert.equal(
        expect(await move(dispatcher, id, "manual_triage", 1), 200).state,
        "manual_triage",
      );
      const [n] = await db.owner`SELECT pic FROM nexora_p0a.ticket WHERE id=${id}`;
      assert.equal(n.pic, null);
      expect(await assign(id, assignee), 200);
      expect(await move(actor, id, "in_progress", 3), 200);
      expect(
        await move(actor, id, "resolved", 4, { evidence_note: "Bukti sintetis diperiksa." }),
        200,
      );
      const actionPath = "/tickets/" + id + "/local/actions";
      const review = expect(await get(lead, actionPath), 200);
      assert.equal(review.ticket_id, id);
      assert.equal(review.version, 5);
      assert.equal(review.verification_evidence, "Bukti sintetis diperiksa.");
      assert.equal(expect(await get(reporter, actionPath), 200).verification_evidence, undefined);
      expect(await get(outsider, actionPath), 403);
      if (assignee === "lead") {
        assert.equal(expect(await move(lead, id, "closed", 5), 200).state, "closed");
        const [audit] =
          await db.owner`SELECT grant_basis FROM nexora_p0a.audit WHERE ticket=${id} AND action='closed'`;
        assert.equal(audit.grant_basis, "verify");
        continue;
      }
      assert.equal(expect(await get(pic, actionPath), 200).verification_evidence, undefined);
      expect(await move(pic, id, "closed", 5), 403);
      const [before] =
        await db.owner`SELECT first_assigned_at,first_resolved_at FROM nexora_p0a.ticket WHERE id=${id}`;
      const [count] =
        await db.owner`SELECT count(*)::int AS n FROM nexora_p0a.event WHERE kind='return' AND to_state='in_progress'`;
      if (count.n)
        await db.owner`UPDATE nexora_p0a.member SET grants=ARRAY[]::text[] WHERE actor=${personas.pic[0]}`;
      const answer = expect(
        await post(lead, "/tickets/" + id + "/return", {
          expected_version: 5,
          reason_code: "Periksa ulang bukti.",
        }),
        200,
      );
      assert.equal(answer.state, count.n ? "manual_triage" : "in_progress");
      assert.equal(expect(await get(lead, actionPath), 200).verification_evidence, undefined);
      const [after] =
        await db.owner`SELECT pic,first_assigned_at,first_resolved_at FROM nexora_p0a.ticket WHERE id=${id}`;
      assert.equal(after.pic, count.n ? null : personas.pic[0]);
      assert.deepEqual(after.first_assigned_at, before.first_assigned_at);
      assert.deepEqual(after.first_resolved_at, before.first_resolved_at);
      const events =
        await db.owner`SELECT kind,reason,evidence FROM nexora_p0a.event WHERE ticket=${id} ORDER BY seq`;
      assert.equal(events.find((x) => x.kind === "resolved").evidence, "Bukti sintetis diperiksa.");
      assert.equal(events.find((x) => x.kind === "return").reason, "Periksa ulang bukti.");
    }
  });

  await t.test(
    "versions serialize competing triage writes; history does not duplicate",
    async () => {
      const id = await create();
      const results = await Promise.all([
        move(dispatcher, id, "manual_triage", 1),
        move(dispatcher, id, "manual_triage", 1),
      ]);
      assert.deepEqual(
        results.map((r) => r.statusCode).sort((a, b) => a - b),
        [200, 409],
      );
      const [ticket] = await db.owner`SELECT state,version FROM nexora_p0a.ticket WHERE id=${id}`;
      const [n] =
        await db.owner`SELECT count(*)::int AS n FROM nexora_p0a.event WHERE ticket=${id} AND kind='manual_triage'`;
      assert.deepEqual([ticket.state, ticket.version, n.n], ["manual_triage", 2, 1]);
    },
  );

  await t.test("read and write check current membership even with a valid session", async () => {
    const id = await create();
    await db.owner`UPDATE nexora_p0a.member SET active=false WHERE actor=${personas.reporter[0]}`;
    try {
      expect(await get(reporter, "/tickets/" + id), 403);
      expect(await post(reporter, "/tickets", report), 403);
      const r = await app.inject({ url: "/api/v1/workspaces", headers: reporter });
      assert.deepEqual(expect(r, 200).workspaces, []);
    } finally {
      await db.owner`UPDATE nexora_p0a.member SET active=true WHERE actor=${personas.reporter[0]}`;
    }
  });

  await t.test("real transaction rollback on audit failure preserves pending intent", async () => {
    const [before] = await db.owner`SELECT count(*)::int AS n FROM nexora_p0a.ticket`;
    await db.owner.unsafe(
      "ALTER TABLE nexora_p0a.audit ADD CONSTRAINT fixture_denies_insert CHECK (false) NOT VALID",
    );
    try {
      const result = expect(await post(reporter, "/tickets", report, "audit-rollback"), 503);
      assert.equal(result.error.code, "OUTCOME_UNKNOWN");
      expect(await lookup(reporter, "audit-rollback"), 404);
      const [after] = await db.owner`SELECT count(*)::int AS n FROM nexora_p0a.ticket`;
      const [intent] =
        await db.owner`SELECT receipt FROM nexora_p0a.intent WHERE ikey='audit-rollback'`;
      assert.equal(after.n, before.n);
      assert.equal(intent.receipt, null);
    } finally {
      await db.owner.unsafe("ALTER TABLE nexora_p0a.audit DROP CONSTRAINT fixture_denies_insert");
    }
  });
});
