import assert from "node:assert/strict";
import { test } from "node:test";
import {
  canAutoCheck,
  clearPending,
  fetchP0a,
  openPending,
  pendingSlot,
  readFieldIssues,
  readLookup,
  readReceipt,
  storePending,
  validateDraft,
} from "./src/p0a-intake.ts";

const ticket_id = "8aaabbbb-1234-4804-a213-123456789abc";
const receipt_id = "6aaa4444-1234-4804-a213-123456789abc";
const proof = {
  status: "committed",
  ticket_id,
  receipt_id,
  initial_state: "new",
  initial_version: 1,
  received_at: "2026-12-19T05:00:00Z",
};
const lookup = {
  status: "committed",
  receipt_id,
  operation_id: "createTicket",
  committed_at: "2026-12-19T05:00:02Z",
  intake_receipt: proof,
};
function memory() {
  const entries = new Map();
  return {
    getItem: (k) => entries.get(k) ?? null,
    setItem: (k, v) => entries.set(k, v),
    removeItem: (k) => entries.delete(k),
  };
}

test("receipt only represents an exact valid original New proof", () => {
  assert.deepEqual(readReceipt(proof), proof);
  for (const value of [
    null,
    { ...proof, ticket_id: "not-an-id" },
    { ...proof, initial_state: "assigned" },
    { ...proof, received_at: "2026-02-30T01:05:00Z" },
    { ...proof, initial_version: 0 },
    { ...proof, actor: "x" },
  ]) {
    assert.equal(readReceipt(value), undefined);
  }
});
test("receipt recovery accepts only the correlated intake operation and original version", () => {
  assert.deepEqual(readLookup(lookup), proof);
  assert.deepEqual(readLookup({ ...lookup, resource_id: ticket_id, resource_version: 1 }), proof);
  for (const value of [
    { ...lookup, resource_id: receipt_id },
    { ...lookup, receipt_id: ticket_id },
    { ...lookup, resource_version: 2 },
    { ...lookup, operation_id: "transitionTicket" },
    { ...lookup, committed_at: "2026-12-19T04:59:59Z" },
    { ...lookup, other: "unexpected" },
  ]) {
    assert.equal(readLookup(value), undefined);
  }
});
test("intake limits count Unicode code points without removing submitted spaces", () => {
  assert.deepEqual(validateDraft({ title: "😀".repeat(120), description: "b".repeat(2000) }), {});
  assert.deepEqual(
    validateDraft({ title: " " + "😀".repeat(120), description: "b".repeat(2001) }),
    { title: "too_long", description: "too_long" },
  );
  assert.deepEqual(validateDraft({ title: "\u00a0", description: "\t\n" }), {
    title: "required",
    description: "required",
  });
});
test("field error only accepts fixed safe messages and treatment per field", () => {
  const error = {
    code: "INTAKE_FIELDS_INVALID",
    message: "Periksa isian laporan.",
    request_id: "x",
    field_errors: { title: "too_long" },
  };
  assert.deepEqual(readFieldIssues({ error }), { title: "too_long" });
  assert.equal(
    readFieldIssues({ error: { ...error, field_errors: { title: "raw user text" } } }),
    undefined,
  );
  assert.equal(readFieldIssues({ error: { ...error, message: "raw user text" } }), undefined);
  assert.equal(
    readFieldIssues({ error: { ...error, field_errors: { secret: "too_long" } } }),
    undefined,
  );
});
test("journal preserves uncertain key on reload and isolates actor and workspace", () => {
  const store = memory();
  const slot = pendingSlot("actor-a", "workspace-a");
  const intent = { key: "safe_1", attemptedAt: 1234, automaticCheckUsed: true };
  assert.equal(storePending(store, slot, intent), true);
  assert.deepEqual(openPending(store, slot), intent);
  assert.equal(openPending(store, pendingSlot("actor-b", "workspace-a")), null);
  assert.equal(openPending(store, pendingSlot("actor-a", "workspace-b")), null);
  assert.equal(clearPending(store, slot), true);
  assert.equal(openPending(store, slot), null);
});
test("journal corruption or inaccessible storage never becomes a new send", () => {
  const store = memory();
  store.setItem("slot", "{");
  assert.equal(openPending(store, "slot"), "unavailable");
  store.setItem(
    "slot",
    JSON.stringify({ key: "safe\n", attemptedAt: 1, automaticCheckUsed: false }),
  );
  assert.equal(openPending(store, "slot"), "unavailable");
  assert.equal(
    openPending(
      {
        getItem() {
          throw Error("denied");
        },
      },
      "slot",
    ),
    "unavailable",
  );
  assert.equal(
    storePending(
      {
        setItem() {
          throw Error("denied");
        },
      },
      "slot",
      { key: "a", attemptedAt: 0, automaticCheckUsed: false },
    ),
    false,
  );
});
test("automatic read is allowed at most once, never at or beyond the window", () => {
  const intent = { key: "same", attemptedAt: 1234, automaticCheckUsed: false };
  assert.equal(canAutoCheck(intent, 1234), true);
  assert.equal(canAutoCheck(intent, 1233), false);
  assert.equal(canAutoCheck(intent, 1234 + 86_400_000), false);
  assert.equal(canAutoCheck({ ...intent, automaticCheckUsed: true }, 1234), false);
});
test("wire handling rejects HTML, malformed JSON and redirect follow", async (t) => {
  const headers = { "Content-Type": "application/json" };
  const fake = t.mock.method(globalThis, "fetch", async (_path, init) => {
    assert.equal(init.redirect, "error");
    assert.equal(init.cache, "no-store");
    assert.equal(init.credentials, "same-origin");
    return new Response("<b>Redirected</b>", {
      status: 200,
      headers: { "Content-Type": "text/html" },
    });
  });
  assert.deepEqual(await fetchP0a("/api/v1/test"), { status: 200, payload: null });
  fake.mock.mockImplementation(async () => new Response("{", { status: 201, headers }));
  assert.deepEqual(await fetchP0a("/api/v1/test"), { status: 201, payload: null });
  fake.mock.mockImplementation(async () => {
    throw new TypeError("redirect");
  });
  assert.equal(await fetchP0a("/api/v1/test"), undefined);
});
