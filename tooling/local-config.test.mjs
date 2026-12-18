import assert from "node:assert/strict";
import { test } from "node:test";
import { readApiPort, readLocalPorts } from "./local-config.mjs";

test("uses default ports and respects explicit local overrides", () => {
  assert.deepEqual(readLocalPorts({}), { apiPort: 4174, webPort: 4173 });
  assert.deepEqual(readLocalPorts({ NEXORA_API_PORT: "65535", NEXORA_WEB_PORT: "1024" }), {
    apiPort: 65535,
    webPort: 1024,
  });
  assert.equal(readApiPort({ NEXORA_API_PORT: "1" }), 1);
});

test("rejects malformed ports without echoing supplied values", () => {
  for (const value of ["", " 80", "80\n", "-1", "65536", "1e4", "5.5", "localhost", "000001"]) {
    assert.throws(() => readApiPort({ NEXORA_API_PORT: value }), {
      message: "NEXORA_API_PORT must be an integer from 0 to 65535.",
    });
  }
  assert.throws(() => readLocalPorts({ NEXORA_WEB_PORT: "bad" }), /NEXORA_WEB_PORT must be/);
});

test("rejects equal fixed ports and reserves ephemeral ports independently", () => {
  assert.throws(
    () => readLocalPorts({ NEXORA_API_PORT: "9000", NEXORA_WEB_PORT: "9000" }),
    /Use different API and web ports/,
  );
  assert.deepEqual(readLocalPorts({ NEXORA_API_PORT: "0", NEXORA_WEB_PORT: "0" }), {
    apiPort: 0,
    webPort: 0,
  });
});
