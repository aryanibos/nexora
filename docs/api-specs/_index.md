# API Specs | Operation Status Tracker

> **Status:** 19 operasi produk OpenAPI, belum disetujui atau diimplementasikan.

**Status seluruh operasi produk:** USULAN. Tidak menggunakan TODO, karena kontrak belum disetujui. Sesudah approval, status SCAFFOLD/WIP/OK memerlukan bukti per operasi. Health pondasi tidak termasuk dalam daftar ini.

- [Konvensi](01-conventions.md) · [Identitas](02-authentication.md) · [Routing](03-routing.md) · [Tiket](04-tickets.md)
- [AI](05-ai.md) · [Laporan dan audit](06-reporting-and-audit.md) · [Endpoint lokal](07-system.md)
- [OpenAPI 3.1](openapi-p0.yaml) memuat [kontrak intake TL-S1-01](intake-p0a.md) untuk create/cek receipt. Arsip awal tetap utuh; 17 operasi lain tidak berubah. [TSD](../technical-specs/_index.md) dan [RTM](../qa/requirements-traceability.md) menyimpan batas serta jejak.

| Method | Path relative to /api/v1 | Operation ID | Phase | Role and behavior |
| --- | --- | --- | --- | --- |
| GET | /me | getMe | P0A | Session user; Identitas minimal dan status sesi tanpa role palsu dari client. |
| GET | /workspaces | listWorkspaces | P0A | Session user; Keanggotaan aktif, pagination bounded bila perlu. |
| POST | /invites/accept | acceptInvite | P0A | Akun IdP verified yang dituju; Token sekali pakai dalam body, no email enumeration, scope server-derived. |
| POST | /orgs/{orgId}/invites | createInvite | P0A | Org admin grant; Intent record; channel delivery tidak diasumsikan oleh kontrak ini. |
| PATCH | /orgs/{orgId}/members/{memberId} | changeMembership | P0A | Org admin grant; Role/status revision and policy validation; revoke no stale authority. |
| GET | /orgs/{orgId}/catalog | getCatalog | P0A | Active user scoped lookup; Kategori/queue per actor; PIC field minimal di reviewer grant; versi guide. |
| POST | /orgs/{orgId}/routing-guides | publishGuide | P0A | Org admin/config grant; Guide immutable dan pasangan active category/queue; config revision CAS. |
| GET | /orgs/{orgId}/tickets | listTickets | P0A | Active scoped own/queue/PIC; Cursor bounded/access-bound, search generalized not P0. |
| POST | /orgs/{orgId}/tickets | createTicket | P0A | Grant reporter aktif. Receipt 201 awal tetap New; status terkini melalui GET. Tidak memulai triase P0A. |
| GET | /orgs/{orgId}/tickets/{ticketId} | getTicket | P0A | Active own/queue/PIC scoped; Latest version of authorized ticket; no attachment content. |
| GET | /orgs/{orgId}/tickets/{ticketId}/events | listTicketEvents | P0A | Active ticket read grant; Redacted timeline; restricted audit separate. |
| POST | /orgs/{orgId}/tickets/{ticketId}/comments | addTicketComment | P0A | Scoped reporter/comment or PIC/lead evidence; Types note and evidence_text; no file/ref fetch; append only scoped and versioned. |
| POST | /orgs/{orgId}/tickets/{ticketId}/transitions | transitionTicket | P0A | [Delta Q-01](q01-manual-triage-delta.md) dan [Q-03](q03-team-lead-verification-delta.md) menjelaskan mulai triase dan close. [Q-09](../decisions/2026-12-17-q09-p0a-return.md) menetapkan hasil Return; pemetaan kontrak masih Q-08. Belum diimplementasikan. |
| POST | /orgs/{orgId}/tickets/{ticketId}/decisions | decideTicket | P0A+P0B | [Delta Q-06 usulan](q06-manual-assignment-delta.md): `manual_assign` P0A perlu izin terpisah pada antrean tiket dan PIC yang layak. Reassign serta accept/correct/reject P0B tidak berubah. Belum diimplementasikan. |
| GET | /orgs/{orgId}/tickets/{ticketId}/recommendation | getRecommendation | P0B | Reviewer/lead with ticket and queue grant; Current ticket+guide+consent version; missing/stale safe abstain status. |
| PATCH | /orgs/{orgId}/ai-settings | updateAIProcessing | P0B | Approved AI operator grant; Generation CAS; scope/release approvals required for enabled; OAuth/provider management not exposed. |
| GET | /orgs/{orgId}/reports/pilot | getPilotReport | P0A+P0V | Lead/PO/analyst scoped aggregate grant; Redacted aggregate, metric definitions/counts/unknown, no row export. |
| GET | /orgs/{orgId}/audit-events | listAuditEvents | P0A | Auditor read grant; Redacted read-only; query cursor scoped, not raw analytics export. |
| GET | /orgs/{orgId}/mutation-receipt | getMutationReceipt | P0A | Same actor with current authorized operation/object; Idempotency-Key and X-Operation-Id headers. 404 means no visible confirmation, not proof no commit. |
