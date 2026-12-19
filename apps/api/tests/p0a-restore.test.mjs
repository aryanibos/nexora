import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { test } from "node:test";
import { startP0aPostgres, runtimeRole } from "../../../tooling/p0a-postgres.mjs";
import { createApp } from "../dist/app.js";
import { ids, installP0a } from "../dist/p0a-store.js";

const options = { binDir: process.env.NEXORA_PG_BIN, shareDir: process.env.NEXORA_PG_SHARE };
const origin = "http://127.0.0.1:4197";
const tickets = "/api/v1/orgs/" + ids.workspace + "/tickets";

async function scopedTicketCount(sql, org) {
  return sql.begin(async (tx) => {
    if (org) await tx`SELECT set_config('nexora.org',${org},true)`;
    const [visible] = await tx`SELECT count(*)::int AS n FROM nexora_p0a.ticket`;
    return visible.n;
  });
}

function pg(name, owner, args, signal) {
  const { host, port, database, user, pass } = owner.options;
  assert.deepEqual(host, ["127.0.0.1"]);
  assert.match(user, /^nexora_owner$/);
  assert.equal(database, "postgres");
  assert.equal(typeof pass, "string");
  return spawn(
    options.binDir ? join(options.binDir, name) : name,
    [
      "--no-password",
      "--host",
      host[0],
      "--port",
      String(port[0]),
      "--username",
      user,
      "--dbname",
      database,
      ...args,
    ],
    {
      // Both credentials are ephemeral and scoped to separately generated loopback clusters. Never pass them in argv/logs.
      env: { PATH: process.env.PATH, LANG: "C", PGPASSWORD: pass },
      stdio: name === "pg_dump" ? ["ignore", "pipe", "ignore"] : ["pipe", "ignore", "ignore"],
      signal,
    },
  );
}

async function copyPg(source, target) {
  assert.notDeepEqual(source.options.port, target.options.port);
  const signal = AbortSignal.timeout(15_000);
  const start = performance.now();
  const dump = pg("pg_dump", source, ["--schema", "nexora_p0a", "--format", "custom"], signal);
  const restore = pg(
    "pg_restore",
    target,
    ["--exit-on-error", "--single-transaction", "--no-owner"],
    signal,
  );
  // Custom-format archive never touches disk; pipe directly into the new cluster.
  const [dumpExit, restoreExit] = await Promise.all([
    once(dump, "close"),
    once(restore, "close"),
    pipeline(dump.stdout, restore.stdin, { signal }),
  ]);
  assert.deepEqual(dumpExit, [0, null], "pg_dump exit");
  assert.deepEqual(restoreExit, [0, null], "pg_restore exit");
  return performance.now() - start;
}

async function fixtureLogin(app, persona) {
  const r = await app.inject({
    method: "POST",
    url: "/api/v1/local/session",
    headers: { origin },
    payload: { persona },
  });
  assert.equal(r.statusCode, 200, r.body);
  return {
    cookie: r.headers["set-cookie"].split(";")[0],
    origin,
    "x-csrf-token": r.json().csrf_token,
  };
}

test("TL-S1-03 rehearsal: synthetic PostgreSQL restore preserves receipt, audit, and tenant policy", async (t) => {
  const source = await startP0aPostgres(options);
  t.after(() => source.close());
  const from = createApp({ sql: source.sql, origin, fixtureAuth: true });
  t.after(() => from.close());
  await installP0a(source.owner, runtimeRole);
  const reporter = await fixtureLogin(from, "reporter");
  const payload = {
    title: "Cadangan uji sintetis",
    description: "Data fixture untuk simulasi pemulihan.",
  };
  const ikey = "seeded-restore-key";
  const original = await from.inject({
    method: "POST",
    url: tickets,
    headers: { ...reporter, "idempotency-key": ikey },
    payload,
  });
  assert.equal(original.statusCode, 201, original.body);

  const target = await startP0aPostgres(options);
  t.after(() => target.close());
  const elapsed = await copyPg(source.owner, target.owner);
  const to = createApp({ sql: target.sql, origin, fixtureAuth: true });
  t.after(() => to.close());
  const reporter2 = await fixtureLogin(to, "reporter");
  const control = await fixtureLogin(to, "outsider");
  const replay = await to.inject({
    method: "POST",
    url: tickets,
    headers: { ...reporter2, "idempotency-key": ikey },
    payload,
  });
  assert.equal(replay.statusCode, 201, replay.body);
  assert.deepEqual(replay.json(), original.json());
  const path = "/api/v1/orgs/" + ids.workspace + "/mutation-receipt";
  const lookupHeaders = { "idempotency-key": ikey, "x-operation-id": "createTicket" };
  const visible = await to.inject({ url: path, headers: { ...reporter2, ...lookupHeaders } });
  assert.equal(visible.statusCode, 200, visible.body);
  assert.deepEqual(visible.json().intake_receipt, original.json());
  const denied = await to.inject({ url: path, headers: { ...control, ...lookupHeaders } });
  assert.equal(denied.statusCode, 404);
  assert.equal(denied.json().error.code, "RECEIPT_NOT_VISIBLE");
  const [audit] =
    await target.owner`SELECT count(*)::int AS n FROM nexora_p0a.audit WHERE ticket=${original.json().ticket_id}`;
  const [events] =
    await target.owner`SELECT count(*)::int AS n FROM nexora_p0a.event WHERE ticket=${original.json().ticket_id}`;
  assert.deepEqual([audit.n, events.n], [1, 1]);
  assert.equal(await scopedTicketCount(target.sql, ids.workspace), 1);
  assert.equal(await scopedTicketCount(target.sql, ids.control), 0);
  assert.equal(await scopedTicketCount(target.sql), 0);
  t.diagnostic(
    "Observed in-memory pg_dump→pg_restore transfer: " +
      Math.round(elapsed) +
      " ms (not an RTO/RPO result).",
  );
});
