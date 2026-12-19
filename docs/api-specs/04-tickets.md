# 04 | Tiket, tindakan dan receipt

> **Status:** Usulan, tidak ada endpoint produk yang dipasang lewat reorganisasi ini.

**Jejak kelompok:** FR-02, FR-03, FR-06; US-03, US-07, US-09, US-10, US-11, US-12, US-16, US-20. Gunakan [RTM](../qa/requirements-traceability.md) dan [AC sumber](../business/acceptance-criteria.md) saat menautkan kartu.

[Konvensi](01-conventions.md) mencakup otorisasi, error, pagination dan receipt. [OpenAPI](openapi-p0.yaml) adalah schema sumber; tidak ada request, response atau angka baru dari perapian.

## 1. listTickets

- **Request:** GET /orgs/{orgId}/tickets. Parameter/header: orgId, cursor, limit, state.
- **Akses:** Active scoped own/queue/PIC.
- **Fase:** P0A.
- **Perilaku:** Cursor bounded/access-bound, search generalized not P0.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 2. createTicket

- **Request:** POST /orgs/{orgId}/tickets. Parameter/header: orgId, Idempotency-Key, X-CSRF-Token.
- **Akses:** Reporter active grant.
- **Fase:** P0A.
- **Perilaku:** Ikuti [kontrak intake](intake-p0a.md): simpan atau replay sah menghasilkan 201 dengan receipt asli sesudah commit durabel. Status terkini dibaca melalui GET; intake sendiri tidak memulai triase P0A atau menetapkan PIC.
- **Status response dalam rancangan:** 201, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 3. getTicket

- **Request:** GET /orgs/{orgId}/tickets/{ticketId}. Parameter/header: orgId, ticketId.
- **Akses:** Active own/queue/PIC scoped.
- **Fase:** P0A.
- **Perilaku:** Latest version of authorized ticket; no attachment content.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 4. listTicketEvents

- **Request:** GET /orgs/{orgId}/tickets/{ticketId}/events. Parameter/header: orgId, ticketId, cursor, limit.
- **Akses:** Active ticket read grant.
- **Fase:** P0A.
- **Perilaku:** Redacted timeline; restricted audit separate.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 422, 429, 503. Bukan hasil runtime.

## 5. addTicketComment

- **Request:** POST /orgs/{orgId}/tickets/{ticketId}/comments. Parameter/header: orgId, ticketId, Idempotency-Key, X-CSRF-Token.
- **Akses:** Scoped reporter/comment or PIC/lead evidence.
- **Fase:** P0A.
- **Perilaku:** Types note and evidence_text; no file/ref fetch; append only scoped and versioned.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 6. transitionTicket

- **Request:** POST /orgs/{orgId}/tickets/{ticketId}/transitions. Parameter/header: orgId, ticketId, Idempotency-Key, X-CSRF-Token.
- **Akses:** PIC or lead/reviewer per transition.
- **Fase:** P0A.
- **Perilaku:** [delta Q-01](q01-manual-triage-delta.md) memakai operasi ini untuk mulai triase tanpa PIC; penugasan tetap operasi terpisah. [Delta Q-03](q03-team-lead-verification-delta.md) menjelaskan target `closed` dari `Resolved` dengan hak verifikasi aktif, termasuk Team Lead yang juga PIC. [Return Q-09](../decisions/2026-12-17-q09-p0a-return.md) perlu alasan, penentuan cabang oleh server dari kelayakan PIC terkini, dan penugasan baru yang terpisah bila kandidat lama tidak sah. Pemetaan operasi/error dan schema untuk Return masih bagian review Q-08; teks ini tidak menambah operasi, body, atau klaim implementasi.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 7. decideTicket

- **Request:** POST /orgs/{orgId}/tickets/{ticketId}/decisions. Parameter/header: orgId, ticketId, Idempotency-Key, X-CSRF-Token.
- **Akses:** untuk `manual_assign` P0A, User harus punya izin penugasan tersendiri pada antrean tiket; izin triase saja tidak cukup. Akses aksi lain tetap mengikuti policy masing-masing.
- **Fase:** P0A+P0B.
- **Perilaku:** [delta Q-06 usulan](q06-manual-assignment-delta.md) memakai operasi ini untuk satu keputusan manusia pada tiket Manual Triage, memilih PIC yang layak dari antrean yang sama. Jika tidak ada kandidat, tidak ada penugasan; rujukan tinjauan Team Lead bukan operasi API. Reassign dan accept/correct/reject AI P0B tidak diubah.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.

## 8. getMutationReceipt

- **Request:** GET /orgs/{orgId}/mutation-receipt. Parameter/header: orgId, Idempotency-Key, X-Operation-Id.
- **Akses:** Same actor with current authorized operation/object.
- **Fase:** P0A.
- **Perilaku:** gunakan kunci dan operasi dari intent asli dengan izin terkini. [Q-04](../decisions/2026-12-17-q04-p0a-receipt-first.md) memeriksa receipt sebelum replay; commit yang sudah terkonfirmasi tidak dikirim lagi. `404` berarti belum ada konfirmasi yang boleh dilihat, bukan bukti tidak commit. Jangan membuat kunci baru otomatis; jendela dan policy rekonsiliasi masih terbuka.
- **Status response dalam rancangan:** 200, 400, 401, 403, 404, 409, 410, 422, 429, 503. Bukan hasil runtime.
