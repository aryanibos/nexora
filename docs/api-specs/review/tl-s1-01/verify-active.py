"""Offline JSON Schema and cross-field examples against the canonical TL-S1-01 design."""
import json
from datetime import datetime
from pathlib import Path

from jsonschema import Draft202012Validator as Validator

HERE = Path(__file__).resolve().parent
DOC = json.loads((HERE.parents[1] / "openapi-p0.yaml").read_text())
POST = DOC["paths"]["/orgs/{orgId}/tickets"]["post"]
GET = DOC["paths"]["/orgs/{orgId}/mutation-receipt"]["get"]


def valid(schema, instance):
    return Validator({"components": DOC["components"], "allOf": [schema]},
                     format_checker=Validator.FORMAT_CHECKER).is_valid(instance)


def response(operation, status):
    value = operation["responses"][str(status)]
    if "$ref" in value:
        value = DOC["components"]["responses"][value["$ref"].split("/")[-1]]
    return value["content"]["application/json"]["schema"]


def error(code, message="Permintaan tidak dapat diproses.", **extra):
    return {"error": {"code": code, "message": message, "request_id": "synthetic-1", **extra}}


def correlated(value):
    """Example consumer guard; equality across objects is not expressible by this schema."""
    if not valid(response(GET, 200), value) or value["operation_id"] != "createTicket":
        return False
    inner = value["intake_receipt"]
    return (value["receipt_id"] == inner["receipt_id"]
            and value.get("resource_id", inner["ticket_id"]) == inner["ticket_id"]
            and value.get("resource_version", inner["initial_version"]) == inner["initial_version"]
            and datetime.fromisoformat(value["committed_at"].replace("Z", "+00:00")) >=
            datetime.fromisoformat(inner["received_at"].replace("Z", "+00:00")))


def main():
    for value in DOC["components"]["schemas"].values():
        Validator.check_schema(value)
    body = POST["requestBody"]["content"]["application/json"]["schema"]
    policy = POST["x-intake-recovery"]
    assert policy == {"scope": ["actor", "workspace", "operation", "key"],
                      "windowSeconds": 24 * 3600, "clock": "server-first-durable-registration",
                      "endExclusive": True, "expiryRenewsOnReadOrReplay": False,
                      "automaticPostRetries": 0, "maxAutomaticReceiptLookupsPerUncertainIntent": 1,
                      "sameKeyDifferentCanonicalInput": 409}
    assert GET["responses"]["404"]["x-createTicket-error"] == {
        "code": "RECEIPT_NOT_VISIBLE", "message": "Bukti penerimaan belum terkonfirmasi."}
    assert response(GET, 404) == DOC["components"]["responses"]["Error404"]["content"]["application/json"]["schema"]
    def key_schema(op):
        return next(p["schema"] for p in op["parameters"] if p["name"] == "Idempotency-Key")
    key = key_schema(POST)
    assert GET["x-intake-idempotency-key"] == {"operation": "createTicket", "schema": key}
    # This is a shared GET: only intake uses the strict header extension.
    assert key_schema(GET) == {"type": "string", "minLength": 1}
    rid = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"
    tid = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"
    r = dict(status="committed", ticket_id=tid, receipt_id=rid, initial_state="new",
             initial_version=1, received_at="2026-12-19T02:00:00Z")
    lookup = dict(status="committed", operation_id="createTicket", receipt_id=rid,
                  committed_at="2026-12-19T02:00:05Z", intake_receipt=r)
    generic = {k: v for k, v in lookup.items() if k != "intake_receipt"}
    cases = [
        ("minimum key",key,"a",True), ("maximum key",key,"A_0-"*32,True),
        ("oversized key",key,"A"*129,False), ("empty key",key,"",False),
        ("key with newline",key,"a\n",False), ("key with space",key,"a b",False),
        ("generic GET outside intake",key_schema(GET),"other key",True),
        ("malformed intake GET key",response(GET,400),error("MALFORMED_REQUEST"),True),
        ("intake 404 has generic envelope",response(GET,404),{"error":{**GET["responses"]["404"]["x-createTicket-error"],"request_id":"synthetic-1"}},True),
        ("other operation 404 stays generic",response(GET,404),error("NOT_FOUND"),True),
        ("generic 404 cannot expose a ticket",response(GET,404),error("NOT_FOUND", ticket_id=tid),False),
        ("original 201", response(POST, 201), r, True),
        ("no false New state", response(POST, 201), dict(r, initial_state="closed"), False),
        ("lookup scoped receipt", response(GET, 200), lookup, True),
        ("no hollow intake receipt", response(GET, 200), generic, False),
        ("unrelated generic receipts", response(GET, 200), dict(generic, operation_id="transitionTicket"), True),
        ("no proof on wrong branch", response(GET, 200), dict(lookup, operation_id="transitionTicket"), False),
        ("valid unicode exact maximum", body, {"title":"😀"*120,"description":"a"*2000}, True),
        ("title too long", body, {"title":"a"*121,"description":"b"}, False),
        ("description too long", body, {"title":"a","description":"b"*2001}, False),
        ("whitespace", body, {"title":"\u00a0\u2003","description":"a"}, False),
        ("optional priority enum", body, {"title":"a","description":"b","priority":"high"}, True),
        ("unexpected priority", body, {"title":"a","description":"b","priority":"urgent"}, False),
        ("no attachment", body, {"title":"a","description":"b","attachment":"x"}, False),
        ("safe field error", response(POST,400), error("INTAKE_FIELDS_INVALID","Periksa isian laporan.",field_errors={"title":"required"}), True),
        ("no echo fields", response(POST,400), error("INTAKE_FIELDS_INVALID","Periksa isian laporan.",field_errors={"title":"actual text"}), False),
        ("malformed request",response(POST,400),error("MALFORMED_REQUEST"),True),
        ("payload conflict",response(POST,409),error("IDEMPOTENCY_CONFLICT"),True),
        ("conflict not retirement",response(POST,409),error("INTENT_RETIRED"),False),
        ("retired",response(POST,410),error("INTENT_RETIRED"),True),
        ("retirement not conflict",response(POST,410),error("IDEMPOTENCY_CONFLICT"),False),
        ("unknown commit",response(POST,503),error("OUTCOME_UNKNOWN","Pengiriman belum terkonfirmasi"),True),
        ("no alternate message for unknown",response(POST,503),error("OUTCOME_UNKNOWN","Sukses"),False),
        ("ordinary outage",response(POST,503),error("DEPENDENCY_UNAVAILABLE"),True),
        ("no receipt leak in 503",response(POST,503),error("OUTCOME_UNKNOWN","Pengiriman belum terkonfirmasi",ticket_id=tid),False),
    ]
    for name, schema, instance, expected in cases:
        assert valid(schema, instance) is expected, name
    guards = [(lookup, True), (dict(lookup, resource_id=tid, resource_version=1), True),
              (dict(lookup, receipt_id=tid), False), (dict(lookup, resource_id=rid), False),
              (dict(lookup, resource_version=2), False), (dict(lookup, committed_at="2026-12-19T01:59:59Z"), False)]
    for obj, expected in guards:
        assert correlated(obj) is expected
    print(f"{len(cases)}/{len(cases)} active schema fixtures, {len(guards)}/{len(guards)} offline receipt-correlation examples PASS; policy and component schemas checked")


if __name__ == "__main__":
    main()
