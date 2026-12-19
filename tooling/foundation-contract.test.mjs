import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, realpath } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = await realpath(fileURLToPath(new URL("..", import.meta.url)));
const baseline = await load("docs/technical-specs/FOUNDATION_MANIFEST.json");
const design = await load(baseline.contract.file);
const apiDoc = await readFile(await projectFile(baseline.contract.documentTableFile), "utf8");
const methods = new Set(["get", "post", "patch", "put", "delete", "head", "options", "trace"]);
const writes = new Set(["post", "patch", "put", "delete"]);

async function projectFile(path) {
  assert.ok(typeof path === "string" && !isAbsolute(path), "Use a project-relative path.");
  const to = await realpath(resolve(root, path));
  const fromRoot = relative(root, to);
  assert.ok(
    fromRoot && fromRoot !== ".." && !fromRoot.startsWith(".." + sep) && !isAbsolute(fromRoot),
  );
  return to;
}

async function load(path) {
  return JSON.parse(await readFile(await projectFile(path), "utf8"));
}

function resolveRef(document, ref) {
  assert.ok(
    typeof ref === "string" && ref.startsWith("#/"),
    "Only internal references are allowed.",
  );
  return ref
    .slice(2)
    .split("/")
    .reduce((value, key) => {
      const property = key.replaceAll("~1", "/").replaceAll("~0", "~");
      assert.ok(value && Object.hasOwn(value, property), "Unresolved reference: " + ref);
      return value[property];
    }, document);
}

function* refs(value) {
  if (value === null || typeof value !== "object") return;
  if (Object.hasOwn(value, "$ref")) yield value.$ref;
  for (const child of Object.values(value)) yield* refs(child);
}

test("preserves 27 reviewed source files; any drift enters explicit review", async () => {
  const files = Object.entries(baseline.sourcePinsSha256);
  assert.equal(files.length, 27);
  for (const [path, expected] of files) {
    const actual = createHash("sha256")
      .update(await readFile(await projectFile(path)))
      .digest("hex");
    assert.equal(actual, expected, path);
  }
});

test("maps 19 proposed API operations to the inventory and API spec", async () => {
  assert.equal(
    createHash("sha256")
      .update(await readFile(await projectFile(baseline.contract.file)))
      .digest("hex"),
    baseline.contract.designSha256,
  );
  // Only two operations and explicitly named, additive intake schemas may differ.
  const archived = await load(baseline.contract.archivedFile);
  const unchanged = structuredClone(design);
  for (const [path, method] of [
    ["/orgs/{orgId}/tickets", "post"],
    ["/orgs/{orgId}/mutation-receipt", "get"],
  ]) {
    assert.deepEqual(
      Object.keys(unchanged.paths[path][method].responses).sort(),
      Object.keys(archived.paths[path][method].responses).sort(),
    );
    unchanged.paths[path][method] = archived.paths[path][method];
  }
  for (const schema of [
    "IntakeCreate",
    "IntakeLookupReceipt",
    "NonIntakeLookupReceipt",
    "IntakeFieldError",
    "IntakeGeneric400",
    "IntakeOutcomeUnknown",
    "IntakeServiceUnavailable",
  ]) {
    assert.ok(!Object.hasOwn(archived.components.schemas, schema));
    assert.ok(Object.hasOwn(unchanged.components.schemas, schema));
    delete unchanged.components.schemas[schema];
  }
  assert.deepEqual(unchanged, archived);
  assert.equal(design.openapi, "3.1.0");
  assert.deepEqual(
    design.servers.map((server) => server.url),
    ["/api/v1"],
  );
  assert.equal(design["x-contract-status"], "Final for PO review, not approved");
  assert.deepEqual(baseline.approvedAppRoutes, []);
  const operations = Object.entries(design.paths).flatMap(([path, item]) =>
    Object.entries(item)
      .filter(([verb]) => methods.has(verb))
      .map(([verb, op]) => ({
        method: verb.toUpperCase(),
        path,
        operationId: op.operationId,
        phase: op["x-phase"],
        status: op["x-runtime-status"],
      })),
  );
  const listed = Array.from(
    apiDoc.matchAll(
      /^\|\s*(GET|POST|PATCH|PUT|DELETE)\s*\|\s*(\/[^ |]+)\s*\|\s*([A-Za-z][A-Za-z0-9]+)\s*\|\s*([A-Z0-9+]+)\s*\|/gm,
    ),
    (match) => match.slice(1, 5).join(" "),
  );
  assert.equal(operations.length, 19);
  assert.equal(new Set(operations.map((item) => item.operationId)).size, 19);
  assert.deepEqual(operations, baseline.contract.operations);
  assert.deepEqual(
    operations
      .map(({ method, path, operationId, phase }) => [method, path, operationId, phase].join(" "))
      .sort(),
    listed.sort(),
  );
  assert.ok(operations.every((op) => op.status === "proposed; not implemented or tested"));
});

test("resolves refs and preserves required mutation headers and path parameters", () => {
  const pointers = [...refs(design)];
  assert.equal(pointers.length, baseline.contract.localRefs.uses);
  assert.equal(new Set(pointers).size, baseline.contract.localRefs.distinct);
  for (const pointer of pointers) assert.equal(typeof resolveRef(design, pointer), "object");
  let protectedWrites = 0;
  for (const [path, item] of Object.entries(design.paths)) {
    const templateParams = Array.from(path.matchAll(/\{([^}]+)\}/g), (match) => match[1]).sort();
    for (const [verb, op] of Object.entries(item)) {
      if (!methods.has(verb)) continue;
      const params = [...(item.parameters ?? []), ...(op.parameters ?? [])].map((parameter) =>
        parameter.$ref ? resolveRef(design, parameter.$ref) : parameter,
      );
      const requiredPath = params
        .filter((parameter) => parameter.in === "path" && parameter.required)
        .map((parameter) => parameter.name)
        .sort();
      assert.deepEqual(requiredPath, templateParams, op.operationId);
      if (!writes.has(verb)) continue;
      const headers = new Set(
        params
          .filter((parameter) => parameter.in === "header" && parameter.required)
          .map((parameter) => parameter.name.toLowerCase()),
      );
      assert.ok(headers.has("idempotency-key") && headers.has("x-csrf-token"), op.operationId);
      protectedWrites++;
    }
  }
  assert.equal(protectedWrites, 9);
});

test("locks Bun installs to registry packages with integrity and no lifecycle scripts", async () => {
  const bunfig = await readFile(await projectFile("bunfig.toml"), "utf8");
  const manifest = await load("package.json");
  const source = await readFile(await projectFile("bun.lock"), "utf8");
  const { config: lock, error } = ts.parseConfigFileTextToJson("bun.lock", source);

  assert.equal(error, undefined);
  assert.match(bunfig, /^env = false$/m);
  assert.match(bunfig, /^ignoreScripts = true$/m);
  assert.match(bunfig, /^registry = "https:\/\/registry\.npmjs\.org"$/m);
  assert.deepEqual(manifest.trustedDependencies, []);
  assert.equal(manifest.packageManager, "bun@1.4.3");
  assert.equal(lock.lockfileVersion, 2);
  assert.deepEqual(Object.keys(lock.workspaces).sort(), ["", ...manifest.workspaces].sort());
  assert.ok(Object.keys(lock.packages).length > 0);

  const links = new Set(["@nexora/api@workspace:apps/api", "@nexora/web@workspace:apps/web"]);
  for (const [name, entry] of Object.entries(lock.packages)) {
    const [id, resolution, , integrity] = entry;
    if (links.has(id)) {
      assert.deepEqual(entry, [id]);
      links.delete(id);
    } else {
      assert.match(
        id,
        /^(?:@[a-z0-9._-]+\/)?[a-z0-9._-]+@\d+\.\d+\.\d+(?:[-+][a-z0-9.+-]+)?$/i,
        name,
      );
      assert.equal(resolution, "", name);
      assert.match(integrity, /^sha512-[A-Za-z0-9+/=]+$/, name);
    }
  }
  assert.equal(links.size, 0);
});
