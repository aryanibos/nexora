import assert from "node:assert/strict";
import { test } from "node:test";
import { preflight } from "./p0a-demo-preflight.mjs";

const build = "a".repeat(64);
const contract = "b".repeat(64);
const fixture = () => ({
  environment: "synthetic-local",
  scope: "one-queue-plus-negative-control",
  build,
  contract,
  migration: "c".repeat(64),
  fixture: "d".repeat(64),
  records: {
    g2: { reference: "G2-FIXTURE", state: "approved", sha256: contract },
    demoPermission: { reference: "DEMO-FIXTURE", state: "approved", sha256: build },
    feS108: { reference: "FE-S1-08-FIXTURE", state: "done", sha256: build },
  },
});

test("complete synthetic references have no structural blockers", () => {
  assert.deepEqual(preflight(fixture()), []);
});

test("rejects unknown root and nested fields without echoing values", () => {
  assert.deepEqual(preflight({ ...fixture(), note: "unexpected" }), ["INVALID_MANIFEST"]);
  const manifest = fixture();
  manifest.records.g2.note = "unexpected";
  assert.deepEqual(preflight(manifest), ["G2_RECORD_MISSING"]);
});

test("rejects production, other scopes and unpinned artifacts", () => {
  const manifest = { ...fixture(), environment: "production", scope: "more-queues", fixture: "" };
  assert.deepEqual(preflight(manifest), [
    "ENVIRONMENT_NOT_SYNTHETIC",
    "SCOPE_NOT_P0A",
    "FIXTURE_NOT_PINNED",
  ]);
});

test("keeps demo blocked without G2, explicit permission or FE-S1-08 evidence", () => {
  const manifest = fixture();
  manifest.records.g2 = null;
  manifest.records.demoPermission.state = "pending";
  manifest.records.feS108.state = "partial";
  assert.deepEqual(preflight(manifest), [
    "G2_RECORD_MISSING",
    "DEMO_PERMISSION_MISSING",
    "FE_S1_08_RECORD_MISSING",
  ]);
});

test("rejects approvals and wiring records tied to another build or contract", () => {
  const manifest = fixture();
  manifest.records.g2.sha256 = build;
  manifest.records.demoPermission.sha256 = contract;
  manifest.records.feS108.sha256 = contract;
  assert.deepEqual(preflight(manifest), [
    "G2_CONTRACT_MISMATCH",
    "PERMISSION_BUILD_MISMATCH",
    "WIRING_BUILD_MISMATCH",
  ]);
});
