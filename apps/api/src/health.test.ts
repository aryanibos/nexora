import assert from "node:assert/strict";
import { test } from "node:test";
import { createApp } from "./app.js";

test("reports local process liveness without claiming readiness", async (scope) => {
  const app = createApp();
  scope.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.match(response.headers["content-type"] ?? "", /^application\/json\b/);
  assert.equal(response.headers["cache-control"], "no-store");
  assert.deepEqual(response.json(), { status: "ok", scope: "local-foundation" });
});

test("does not mount health mutation, product, auth or reset endpoints", async (scope) => {
  const app = createApp();
  scope.after(() => app.close());
  const absent = [
    ["POST", "/health"],
    ["GET", "/api/v1/me"],
    ["GET", "/api/v1/orgs/synthetic/tickets"],
    ["POST", "/admin/reset-state"],
  ] as const;
  for (const [method, url] of absent) {
    const result = await app.inject({ method, url });
    assert.equal(result.statusCode, 404, method + " " + url);
  }
});
