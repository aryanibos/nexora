# 06 | Ringkasan dan audit

> **Status:** Usulan, tidak ada endpoint produk yang dipasang lewat reorganisasi ini.

**Jejak kelompok:** FR-07, FR-08; US-13, US-14. Gunakan [RTM](../qa/requirements-traceability.md) dan [AC sumber](../business/acceptance-criteria.md) saat menautkan kartu.

[Konvensi](01-conventions.md) mencakup otorisasi, error, pagination dan receipt. [OpenAPI](openapi-p0.yaml) adalah schema sumber; tidak ada request, response atau angka baru dari perapian.

## 1. getPilotReport

- **Request:** GET /orgs/{orgId}/reports/pilot. Parameter/header: orgId, cohort, from_utc, to_utc.
- **Akses:** Lead/PO/analyst scoped aggregate grant.
- **Fase:** P0A+P0V.
- **Perilaku:** Redacted aggregate, metric definitions/counts/unknown, no row export.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 2. listAuditEvents

- **Request:** GET /orgs/{orgId}/audit-events. Parameter/header: orgId, cursor, limit.
- **Akses:** Auditor read grant.
- **Fase:** P0A.
- **Perilaku:** Redacted read-only; query cursor scoped, not raw analytics export.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.
