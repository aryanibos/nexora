import assert from "node:assert/strict";
import { test } from "node:test";
import {
  makeIntakeCandidate,
  type Caller,
  type IntakeCommit,
  type IntakeScope,
  type IntakeStore,
} from "./intake-candidate.js";

const OWNER: Caller = { kind: "authorized", actorId: "reporter-a", workspaceId: "workspace-a" };
const INPUT = { title: "Akses portal", description: "Data sintetis" };
const key = "synthetic_intent_A";
const day = 86_400_000;

function setup() {
  let now = 1_800_000_000_000;
  let sequence = 0;
  let reject = false;
  let loseResponse = false;
  let denied = false;
  const states = new Map<string, IntakeCommit | "retired">();
  const keyFor = (s: IntakeScope) => JSON.stringify([s.actorId, s.workspaceId, s.operation, s.key]);
  function snapshot(
    scope: IntakeScope,
  ): Extract<Awaited<ReturnType<IntakeStore["inspect"]>>, { kind: "value" }>["value"] {
    const found = states.get(keyFor(scope));
    return {
      now,
      seen:
        found === "retired"
          ? { kind: "retired" }
          : found
            ? { kind: "committed", value: found }
            : { kind: "absent" },
    };
  }
  const db: IntakeStore = {
    async inspect(scope) {
      return denied ? { kind: "denied" } : { kind: "value", value: snapshot(scope) };
    },
    async transact(scope, decide) {
      if (denied) return { kind: "denied" };
      // Synchronous in-memory fixture: this does not emulate PostgreSQL concurrency or durable commit.
      const result = decide(snapshot(scope));
      if (reject) throw Error("synthetic transaction failure");
      if (result.commit) states.set(keyFor(scope), result.commit);
      if (loseResponse) {
        loseResponse = false;
        throw Error("synthetic lost acknowledgement");
      }
      return { kind: "value", value: result.response };
    },
  };
  const service = makeIntakeCandidate(
    db,
    () => `00000000-0000-4000-8000-${String(++sequence).padStart(12, "0")}`,
  );
  return {
    service,
    states,
    advance: (n: number) => {
      now += n;
    },
    deny: (on: boolean) => {
      denied = on;
    },
    fail: (on: boolean) => {
      reject = on;
    },
    lost: () => {
      loseResponse = true;
    },
    retire: () => {
      if (OWNER.kind === "authorized")
        states.set(keyFor({ ...OWNER, operation: "createTicket", key }), "retired");
    },
  };
}

test("create binds ticket, audit and initial proof to the actor and workspace", async () => {
  const h = setup();
  const made = await h.service.create(OWNER, key, INPUT);
  assert.equal(made.status, 201);
  assert.ok("receipt" in made);
  assert.equal(made.receipt.initial_state, "new");
  const [value] = h.states.values();
  assert.ok(value && value !== "retired");
  assert.equal(value.ticket.picId, null);
  assert.equal(value.ticket.workspaceId, "workspace-a");
  assert.equal(value.audit.actorId, "reporter-a");
  assert.equal(value.audit.ticketId, made.receipt.ticket_id);
});

test("lookup returns the exact initial proof in one read", async () => {
  const h = setup();
  const made = await h.service.create(OWNER, key, INPUT);
  assert.ok("receipt" in made);
  h.advance(1000);
  const got = await h.service.lookup(OWNER, key);
  assert.ok("receipt" in got);
  assert.equal(got.receipt.receipt_id, made.receipt.receipt_id);
  assert.deepEqual(got.receipt.intake_receipt, made.receipt);
  assert.equal(h.states.size, 1);
});

test("same canonical payload reuses proof; changed payload cannot replace it", async () => {
  const h = setup();
  const made = await h.service.create(OWNER, key, INPUT);
  assert.deepEqual(
    await h.service.create(OWNER, key, { description: INPUT.description, title: INPUT.title }),
    made,
  );
  assert.deepEqual(await h.service.create(OWNER, key, { ...INPUT, title: "Perubahan" }), {
    status: 409,
    code: "INTENT_PAYLOAD_CONFLICT",
  });
  assert.equal(h.states.size, 1);
});

test("validity expires at exactly 24 hours without renewal", async () => {
  const h = setup();
  await h.service.create(OWNER, key, INPUT);
  h.advance(day - 1);
  assert.equal((await h.service.create(OWNER, key, INPUT)).status, 201);
  h.advance(1);
  assert.equal((await h.service.lookup(OWNER, key)).status, 404);
  assert.equal((await h.service.create(OWNER, key, INPUT)).status, 409);
  assert.equal(h.states.size, 1);
});

test("retired intent never creates a replacement", async () => {
  const h = setup();
  await h.service.create(OWNER, key, INPUT);
  h.retire();
  assert.equal((await h.service.create(OWNER, key, INPUT)).status, 409);
  assert.equal((await h.service.lookup(OWNER, key)).status, 404);
  assert.deepEqual([...h.states.values()], ["retired"]);
});

test("foreign actor/workspace and revoked access produce opaque lookup", async () => {
  const h = setup();
  await h.service.create(OWNER, key, INPUT);
  const noReceipt = await h.service.lookup(OWNER, "unknown");
  assert.equal(noReceipt.status, 404);
  for (const who of [
    { ...OWNER, actorId: "reporter-b" },
    { ...OWNER, workspaceId: "workspace-b" },
    { kind: "denied" },
  ] as Caller[]) {
    assert.deepEqual(await h.service.lookup(who, key), noReceipt);
  }
  assert.equal((await h.service.lookup({ kind: "unauthenticated" }, key)).status, 401);
  assert.equal((await h.service.create({ kind: "denied" }, key, INPUT)).status, 403);
});

test("validation is closed, counts Unicode, and never echoes rejected text", async () => {
  const h = setup();
  assert.deepEqual(
    await h.service.create(OWNER, key, { title: " ", description: "😀".repeat(2001) }),
    {
      status: 400,
      code: "INTAKE_FIELDS_INVALID",
      field_errors: { title: "required", description: "too_long" },
    },
  );
  assert.equal((await h.service.create(OWNER, key, { ...INPUT, attachment: {} })).status, 400);
  assert.equal(
    (await h.service.create(OWNER, key, { ...INPUT, priority: "highly urgent" })).status,
    422,
  );
  assert.equal(h.states.size, 0);
  assert.equal(
    (
      await h.service.create(OWNER, key, {
        title: "😀".repeat(120),
        description: "😀".repeat(2000),
      })
    ).status,
    201,
  );
});

test("known fixture rollback yields no receipt; lost acknowledgement reconciles after commit", async () => {
  const h = setup();
  h.fail(true);
  assert.equal((await h.service.create(OWNER, key, INPUT)).status, 503);
  assert.equal((await h.service.lookup(OWNER, key)).status, 404);
  assert.equal(h.states.size, 0);
  h.fail(false);
  h.lost();
  assert.deepEqual(await h.service.create(OWNER, key, INPUT), {
    status: 503,
    code: "OUTCOME_UNKNOWN",
  });
  assert.equal((await h.service.lookup(OWNER, key)).status, 200);
  assert.equal(h.states.size, 1);
});

test("late grant denial is not treated as unknown storage outcome", async () => {
  const h = setup();
  const initial = await h.service.create(OWNER, key, INPUT);
  assert.equal(initial.status, 201);
  h.deny(true);
  assert.deepEqual(await h.service.lookup(OWNER, key), {
    status: 404,
    code: "RECEIPT_NOT_VISIBLE",
  });
  assert.deepEqual(await h.service.create(OWNER, key, INPUT), {
    status: 403,
    code: "ACTION_NOT_ALLOWED",
  });
  assert.equal((await h.service.create(OWNER, "new-key", INPUT)).status, 403);
  assert.equal(h.states.size, 1);
});

test("candidate intake key rejects newline, oversize and invalid characters", async () => {
  const h = setup();
  for (const bad of ["", "x\n", "x\r", "two words", "y".repeat(129)]) {
    assert.equal((await h.service.create(OWNER, bad, INPUT)).status, 400);
    assert.equal((await h.service.lookup(OWNER, bad)).status, 400);
  }
  assert.equal(h.states.size, 0);
  assert.equal((await h.service.create(OWNER, "a".repeat(128), INPUT)).status, 201);
});
