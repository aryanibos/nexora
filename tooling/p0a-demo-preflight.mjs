import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const isObject = (value) => !!value && typeof value === "object" && !Array.isArray(value);
const hasExactKeys = (value, keys) =>
  isObject(value) &&
  Object.keys(value).length === keys.length &&
  keys.every((key) => Object.hasOwn(value, key));
const validDigest = (value) => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
const validRef = (value) => typeof value === "string" && /^[A-Z][A-Z0-9-]{2,63}$/.test(value);

export function preflight(record) {
  if (
    !hasExactKeys(record, [
      "environment",
      "scope",
      "build",
      "contract",
      "migration",
      "fixture",
      "records",
    ])
  ) {
    return ["INVALID_MANIFEST"];
  }

  const blockers = [];
  if (record.environment !== "synthetic-local") blockers.push("ENVIRONMENT_NOT_SYNTHETIC");
  if (record.scope !== "one-queue-plus-negative-control") blockers.push("SCOPE_NOT_P0A");
  for (const [key, code] of [
    ["build", "BUILD_NOT_PINNED"],
    ["contract", "CONTRACT_NOT_PINNED"],
    ["migration", "MIGRATION_NOT_PINNED"],
    ["fixture", "FIXTURE_NOT_PINNED"],
  ]) {
    if (!validDigest(record[key])) blockers.push(code);
  }
  if (!hasExactKeys(record.records, ["g2", "demoPermission", "feS108"])) {
    return [...blockers, "INVALID_PREREQUISITES"];
  }
  for (const [key, state, missing, mismatch] of [
    ["g2", "approved", "G2_RECORD_MISSING", "G2_CONTRACT_MISMATCH"],
    ["demoPermission", "approved", "DEMO_PERMISSION_MISSING", "PERMISSION_BUILD_MISMATCH"],
    ["feS108", "done", "FE_S1_08_RECORD_MISSING", "WIRING_BUILD_MISMATCH"],
  ]) {
    const evidence = record.records[key];
    if (
      !hasExactKeys(evidence, ["reference", "state", "sha256"]) ||
      !validRef(evidence.reference) ||
      evidence.state !== state ||
      !validDigest(evidence.sha256)
    ) {
      blockers.push(missing);
      continue;
    }
    if (evidence.sha256 !== (key === "g2" ? record.contract : record.build)) {
      blockers.push(mismatch);
    }
  }
  return blockers;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("missing manifest");
    const blockers = preflight(JSON.parse(readFileSync(process.argv[2], "utf8")));
    if (blockers.length > 0) {
      console.error(`BLOCKED ${blockers.join(",")}`);
      process.exitCode = 1;
    } else {
      console.log("REFERENCES_PRESENT_REQUIRES_MANUAL_VERIFICATION");
    }
  } catch {
    console.error("BLOCKED UNREADABLE_OR_INVALID_MANIFEST");
    process.exitCode = 1;
  }
}
