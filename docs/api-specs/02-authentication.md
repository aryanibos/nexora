# 02 | Identitas dan membership

> **Status:** Usulan, tidak ada endpoint produk yang dipasang lewat reorganisasi ini.

**Jejak kelompok:** FR-01; US-01, US-02, US-18. Gunakan [RTM](../qa/requirements-traceability.md) dan [AC sumber](../business/acceptance-criteria.md) saat menautkan kartu.

[Konvensi](01-conventions.md) mencakup otorisasi, error, pagination dan receipt. [OpenAPI](openapi-p0.yaml) adalah schema sumber; tidak ada request, response atau angka baru dari perapian.

## 1. getMe

- **Request:** GET /me. Parameter/header: lihat schema.
- **Akses:** Session user.
- **Fase:** P0A.
- **Perilaku:** Identitas minimal dan status sesi tanpa role palsu dari client.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 2. listWorkspaces

- **Request:** GET /workspaces. Parameter/header: cursor, limit.
- **Akses:** Session user.
- **Fase:** P0A.
- **Perilaku:** Keanggotaan aktif, pagination bounded bila perlu.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 3. acceptInvite

- **Request:** POST /invites/accept. Parameter/header: Idempotency-Key, X-CSRF-Token.
- **Akses:** Akun IdP verified yang dituju.
- **Fase:** P0A.
- **Perilaku:** Token sekali pakai dalam body, no email enumeration, scope server-derived.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 4. createInvite

- **Request:** POST /orgs/{orgId}/invites. Parameter/header: orgId, Idempotency-Key, X-CSRF-Token.
- **Akses:** Org admin grant.
- **Fase:** P0A.
- **Perilaku:** Intent record; channel delivery tidak diasumsikan oleh kontrak ini.
- **Status response dalam rancangan:** 201, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 5. changeMembership

- **Request:** PATCH /orgs/{orgId}/members/{memberId}. Parameter/header: orgId, memberId, Idempotency-Key, X-CSRF-Token.
- **Akses:** Org admin grant.
- **Fase:** P0A.
- **Perilaku:** Role/status revision and policy validation; revoke no stale authority.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.
