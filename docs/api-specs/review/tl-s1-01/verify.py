"""Verification fixtures for the unapproved TL-S1-01 contract preview only."""
import copy
import hashlib
import json
import sys
from pathlib import Path

from jsonschema import Draft202012Validator

HERE = Path(__file__).resolve().parent
# Historical preview remains reproducible against its immutable, SHA-pinned input.
ROOT = HERE.parents[3]
MANIFEST = json.loads((ROOT / "docs/technical-specs/FOUNDATION_MANIFEST.json").read_text())
BASE = ROOT / MANIFEST["contract"]["archivedFile"]
OUT = HERE / "intake-preview.openapi.json"
BASE_HASH = "298e78f66b5c93a62764db97c178eb099280e8bcee6df963d1c0926d61da715c"
KEY_SCHEMA = {"type": "string", "minLength": 1, "maxLength": 128,
              "not": {"pattern": "[^A-Za-z0-9_-]"}}
# Exact ECMAScript trim whitespace; JSON Schema pattern requires a nonblank code point.
NONBLANK = "[^\u0009-\u000d\u0020\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]"

POST = "/orgs/{orgId}/tickets"
GET = "/orgs/{orgId}/mutation-receipt"

def ref(name):
    return {"$ref": "#/components/schemas/" + name}

def application(response):
    return response["content"]["application/json"]

def candidate(base):
    rg = copy.deepcopy(base["paths"][GET]["get"])
    rp = copy.deepcopy(base["paths"][POST]["post"])
    schemas = base["components"]["schemas"]
    source_responses = base["components"]["responses"]
    out = {
        "openapi": base["openapi"],
        "info": {"title": "NEXORA P0A intake review preview", "version": "0.1.0-draft",
                 "description": "Unapproved two-operation excerpt for TL-S1-01; no runtime changes."},
        "servers": copy.deepcopy(base["servers"]),
        "security": copy.deepcopy(base["security"]),
        "x-contract-status": "REVIEW ONLY — not approved, implemented, or merged",
        "paths": {POST: {"post": rp}, GET: {"get": rg}},
        "components": {
            "securitySchemes": copy.deepcopy(base["components"]["securitySchemes"]),
            "schemas": {k: copy.deepcopy(schemas[k]) for k in
                        ("TicketCreate", "TicketCreateReceipt", "MutationReceipt", "Error")},
            "responses": {
                k: copy.deepcopy(v) for k, v in source_responses.items()
                if any(s.get("$ref") == "#/components/responses/" + k
                       for op in (rg, rp) for s in op["responses"].values())
            },
        },
    }
    target = out["components"]["schemas"]
    # Candidate interpretation: Unicode code points on the received, untrimmed string.
    # The whitespace rule only rejects empty/whitespace-only values, without rewriting values.
    for field, bounds in (("title", 120), ("description", 2000)):
        target["TicketCreate"]["properties"][field].update(maxLength=bounds, pattern=NONBLANK)
    for parameter in rp["parameters"]:
        if parameter["name"] == "Idempotency-Key":
            parameter["schema"] = copy.deepcopy(KEY_SCHEMA)
    # GET is shared. The wire header stays unchanged for non-intake operations.
    rg["x-intake-idempotency-key"] = {"operation": "createTicket", "schema": copy.deepcopy(KEY_SCHEMA)}
    rp["description"] = ("Receive a manual P0A report. The 201 receipt describes the original "
                         "New state; read the ticket for its current state.")
    rg["description"] += " For createTicket, one read also returns the original intake proof."
    specific = copy.deepcopy(schemas["MutationReceipt"])
    specific["properties"]["operation_id"] = {"const": "createTicket"}
    specific["properties"]["intake_receipt"] = ref("TicketCreateReceipt")
    specific["required"].append("intake_receipt")
    target["IntakeLookupReceipt"] = specific
    target["NonIntakeLookupReceipt"] = {
        "allOf": [ref("MutationReceipt"),
                  {"not": {"type": "object", "required": ["operation_id"],
                           "properties": {"operation_id": {"const": "createTicket"}}}}],
    }
    application(rg["responses"]["200"])["schema"] = {
        "oneOf": [ref("IntakeLookupReceipt"), ref("NonIntakeLookupReceipt")],
    }
    field_values = {"enum": ["required", "too_long", "invalid_type"]}
    target["IntakeFieldError"] = {
        "type": "object", "required": ["error"], "additionalProperties": False,
        "properties": {"error": {
            "type": "object", "required": ["code", "message", "request_id", "field_errors"],
            "additionalProperties": False, "properties": {
                "code": {"const": "INTAKE_FIELDS_INVALID"},
                "message": {"const": "Periksa isian laporan."},
                "request_id": copy.deepcopy(schemas["Error"]["properties"]["error"]["properties"]["request_id"]),
                "field_errors": {"type": "object", "minProperties": 1, "additionalProperties": False,
                                 "properties": {k: copy.deepcopy(field_values) for k in ("title", "description")}},
            },
        }},
    }
    target["IntakeGeneric400"] = {"allOf": [ref("Error"), {"not": {
        "type": "object", "required": ["error"], "properties": {
            "error": {"type": "object", "required": ["code"],
                      "properties": {"code": {"const": "INTAKE_FIELDS_INVALID"}}}
        }
    }}]}
    resp400 = copy.deepcopy(source_responses["Error400"])
    resp400["description"] = "Malformed request or invalid title/description for createTicket."
    application(resp400)["schema"] = {"oneOf": [ref("IntakeGeneric400"), ref("IntakeFieldError")]}
    rp["responses"]["400"] = resp400
    return out

def verify(base, preview):
    got = preview["components"]["schemas"]
    old = base["components"]["schemas"]
    assert all(got[n] == old[n] for n in ("MutationReceipt", "TicketCreateReceipt", "Error"))
    assert set(preview["paths"]) == {POST, GET}
    for path, method, changed in [(GET, "get", "200"), (POST, "post", "400")]:
        current = preview["paths"][path][method]
        old_op = base["paths"][path][method]
        expected_parameters = copy.deepcopy(old_op["parameters"])
        if method == "post":
            for parameter in expected_parameters:
                if parameter["name"] == "Idempotency-Key":
                    parameter["schema"] = KEY_SCHEMA
        assert current["parameters"] == expected_parameters
        assert set(current["responses"]) == set(old_op["responses"])
        assert all(v == old_op["responses"][s] for s, v in current["responses"].items() if s != changed)
    def walk(obj):
        if isinstance(obj, dict):
            if "$ref" in obj:
                current = preview
                assert obj["$ref"].startswith("#/")
                for key in obj["$ref"][2:].split("/"):
                    current = current[key]
            for value in obj.values():
                walk(value)
        if isinstance(obj, list):
            for value in obj:
                walk(value)
    walk(preview)
    for schema in got.values():
        Draft202012Validator.check_schema(schema)
    def isvalid(schema, data):
        return Draft202012Validator(
            {"components": preview["components"], "allOf": [schema]},
            format_checker=Draft202012Validator.FORMAT_CHECKER,
        ).is_valid(data)
    lookup = application(preview["paths"][GET]["get"]["responses"]["200"])["schema"]
    errors = application(preview["paths"][POST]["post"]["responses"]["400"])["schema"]
    tid = "78d97f60-22b3-4c49-b441-b36560f64a11"
    rid = "648dd9e2-4146-4f82-9c7b-5ccb731af26f"
    original = dict(status="committed", receipt_id=rid, ticket_id=tid, initial_state="new",
                    initial_version=1, received_at="2026-12-18T02:12:00Z")
    generic = dict(status="committed", receipt_id=rid, operation_id="transitionTicket",
                   committed_at="2026-12-18T02:12:01Z")
    specific = dict(generic, operation_id="createTicket", intake_receipt=original)
    malformed = {"error": {"code": "MALFORMED_REQUEST", "message": "Permintaan tidak valid.", "request_id": "synthetic-1"}}
    fields = {"error": {"code": "INTAKE_FIELDS_INVALID", "message": "Periksa isian laporan.",
                        "request_id": "synthetic-1", "field_errors": {"title": "required", "description": "too_long"}}}
    checks = [
        ("POST receipt", ref("TicketCreateReceipt"), original, True),
        ("single GET lookup", lookup, specific, True),
        ("other operation unchanged", lookup, generic, True),
        ("create without original receipt", lookup, dict(generic, operation_id="createTicket"), False),
        ("wrong branch discriminator", lookup, dict(specific, operation_id="transitionTicket"), False),
        ("mutated original state", lookup, dict(specific, intake_receipt=dict(original, initial_state="closed")), False),
        ("missing original UTC date", lookup, dict(specific, intake_receipt={k:v for k,v in original.items() if k!="received_at"}), False),
        ("unexpected business number", lookup, dict(specific, intake_receipt=dict(original, ticket_number="NX-1")), False),
        ("malformed request error", errors, malformed, True),
        ("safe field details", errors, fields, True),
        ("field code without fields", errors, {"error": {k:v for k,v in fields["error"].items() if k!="field_errors"}}, False),
        ("empty field errors", errors, {"error": dict(fields["error"], field_errors={})}, False),
        ("unknown field path", errors, {"error": dict(fields["error"], field_errors={"priority": "required"})}, False),
        ("unknown field code", errors, {"error": dict(fields["error"], field_errors={"title": "raw fixture"} )}, False),
        ("echoed input", errors, {"error": dict(fields["error"], title="raw fixture")}, False),
        ("title and body exact limits", ref("TicketCreate"), {"title": "a"*120, "description": "😀"*2000}, True),
        ("title over limit", ref("TicketCreate"), {"title": "a"*121, "description": "a"}, False),
        ("body over limit", ref("TicketCreate"), {"title": "a", "description": "😀"*2001}, False),
        ("whitespace-only title", ref("TicketCreate"), {"title": "\u00a0\u2000\ufeff", "description": "a"}, False),
        ("whitespace preserved with content", ref("TicketCreate"), {"title": " a ", "description": "b"}, True),
        ("key at limit", KEY_SCHEMA, "a"*128, True),
        ("key over limit", KEY_SCHEMA, "a"*129, False),
        ("key with trailing newline", KEY_SCHEMA, "a\n", False),
        ("no attachment in intake", ref("TicketCreate"), {"title": "a", "description": "b", "attachment": {}}, False),
    ]
    for label, schema, value, expected in checks:
        assert isvalid(schema, value) is expected, label
    for obj in [specific, generic]:
        assert sum(isvalid(s, obj) for s in lookup["oneOf"]) == 1
    assert specific["intake_receipt"] == original
    print(f"{len(checks)}/{len(checks)} schema fixtures PASS; exclusive receipt branches, refs, unchanged status sets and shared schemas verified")

def main():
    raw = BASE.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == BASE_HASH, "Reviewed OpenAPI baseline changed; rerun review"
    baseline = json.loads(raw)
    expected = candidate(baseline)
    if sys.argv[1:] in (["--generate"], ["--refresh-candidate"]):
        mode = "x" if sys.argv[1:] == ["--generate"] else "w"
        with OUT.open(mode, encoding="utf-8") as f:
            f.write(json.dumps(expected, indent=2, ensure_ascii=False) + "\n")
    actual = json.loads(OUT.read_text(encoding="utf-8"))
    assert actual == expected, "Preview drifted from reproducible candidate"
    verify(baseline, actual)

if __name__ == "__main__":
    main()
