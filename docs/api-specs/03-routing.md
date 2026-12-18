# 03 | Katalog dan panduan routing

> **Status:** Usulan, tidak ada endpoint produk yang dipasang lewat reorganisasi ini.

**Jejak kelompok:** FR-04; US-05, US-17. Gunakan [RTM](../qa/requirements-traceability.md) dan [AC sumber](../business/acceptance-criteria.md) saat menautkan kartu.

[Konvensi](01-conventions.md) mencakup otorisasi, error, pagination dan receipt. [OpenAPI](openapi-p0.yaml) adalah schema sumber; tidak ada request, response atau angka baru dari perapian.

## 1. getCatalog

- **Request:** GET /orgs/{orgId}/catalog. Parameter/header: orgId.
- **Akses:** Active user scoped lookup.
- **Fase:** P0A.
- **Perilaku:** Kategori/queue per actor; PIC field minimal di reviewer grant; versi guide.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 2. publishGuide

- **Request:** POST /orgs/{orgId}/routing-guides. Parameter/header: orgId, Idempotency-Key, X-CSRF-Token.
- **Akses:** Org admin/config grant.
- **Fase:** P0A.
- **Perilaku:** Guide immutable dan pasangan active category/queue; config revision CAS.
- **Status response dalam rancangan:** 201, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.
