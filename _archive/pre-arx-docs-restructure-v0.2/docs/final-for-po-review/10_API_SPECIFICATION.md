# 10 · API, State Events and Integration Contract

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

**Design contract only.** Base relative path /api/v1. Appendix openapi-p0.yaml is OpenAPI 3.1 represented in JSON, valid as YAML 1.2; contains all 19 proposed in-scope service operations below. No public API URL, live server or contract test run. Role/grants scoped server-side; tenant token path does not grant access. Private no-store; responses never include token/secret/raw provider errors. Browser mutations use session cookie plus CSRF and Idempotency-Key. Machine AI is not an exposed app client. Actual payload limits, retention/cursor budgets and load limits require policy/approval before build/pilot.

| Method | Path relative to /api/v1 | Operation ID | Phase | Role and behavior |
|---|---|---|---|---|
| GET | /me | getMe | P0A | Session user; Identitas minimal dan status sesi tanpa role palsu dari client. |
| GET | /workspaces | listWorkspaces | P0A | Session user; Keanggotaan aktif, pagination bounded bila perlu. |
| POST | /invites/accept | acceptInvite | P0A | Akun IdP verified yang dituju; Token sekali pakai dalam body, no email enumeration, scope server-derived. |
| POST | /orgs/{orgId}/invites | createInvite | P0A | Org admin grant; Intent record; channel delivery tidak diasumsikan oleh kontrak ini. |
| PATCH | /orgs/{orgId}/members/{memberId} | changeMembership | P0A | Org admin grant; Role/status revision and policy validation; revoke no stale authority. |
| GET | /orgs/{orgId}/catalog | getCatalog | P0A | Active user scoped lookup; Kategori/queue per actor; PIC field minimal di reviewer grant; versi guide. |
| POST | /orgs/{orgId}/routing-guides | publishGuide | P0A | Org admin/config grant; Guide immutable dan pasangan active category/queue; config revision CAS. |
| GET | /orgs/{orgId}/tickets | listTickets | P0A | Active scoped own/queue/PIC; Cursor bounded/access-bound, search generalized not P0. |
| POST | /orgs/{orgId}/tickets | createTicket | P0A | Reporter active grant; 201 receipt original New; rapid manual or AI status available through GET. |
| GET | /orgs/{orgId}/tickets/{ticketId} | getTicket | P0A | Active own/queue/PIC scoped; Latest version of authorized ticket; no attachment content. |
| GET | /orgs/{orgId}/tickets/{ticketId}/events | listTicketEvents | P0A | Active ticket read grant; Redacted timeline; restricted audit separate. |
| POST | /orgs/{orgId}/tickets/{ticketId}/comments | addTicketComment | P0A | Scoped reporter/comment or PIC/lead evidence; Types note and evidence_text; no file/ref fetch; append only scoped and versioned. |
| POST | /orgs/{orgId}/tickets/{ticketId}/transitions | transitionTicket | P0A | PIC or lead/reviewer per transition; Approved role/state table; transitions are not shortcuts to assignment. |
| POST | /orgs/{orgId}/tickets/{ticketId}/decisions | decideTicket | P0A+P0B | Reviewer/lead explicit triage grant; Manual assign/reassign P0A; accept/correct/reject AI P0B. Human mutation only. |
| GET | /orgs/{orgId}/tickets/{ticketId}/recommendation | getRecommendation | P0B | Reviewer/lead with ticket and queue grant; Current ticket+guide+consent version; missing/stale safe abstain status. |
| PATCH | /orgs/{orgId}/ai-settings | updateAIProcessing | P0B | Approved AI operator grant; Generation CAS; scope/release approvals required for enabled; OAuth/provider management not exposed. |
| GET | /orgs/{orgId}/reports/pilot | getPilotReport | P0A+P0V | Lead/PO/analyst scoped aggregate grant; Redacted aggregate, metric definitions/counts/unknown, no row export. |
| GET | /orgs/{orgId}/audit-events | listAuditEvents | P0A | Auditor read grant; Redacted read-only; query cursor scoped, not raw analytics export. |
| GET | /orgs/{orgId}/mutation-receipt | getMutationReceipt | P0A | Same actor with current authorized operation/object; Idempotency-Key and X-Operation-Id headers. 404 means no visible confirmation, not proof no commit. |

## Mutations, states and receipts
- For eligible create web, persist New, received_at UTC, source web and stable id; **201 receipt initial_state=new**, regardless of AI. GET detail/event obtains latest state. Schema enum includes more states but never means caller may create them. All status transitions exactly follow doc 04 actor/state table.
- One endpoint decideTicket covers human accept/correct/reject/manual_assign/reassign; in particular reject is reasoned Manual Triage and accept/correct must choose active PIC and valid pair, with same/different approved route according to decision. Old /reviews, /assign and /reassign design starter are historical aliases, not separately routed P0.
- Non-create mutation carries expected_version or expected_generation/config_version where applicable. Match current authority, state/guide/role/category/queue/PIC before domain commit. Server stores event/audit/receipt with same effect; AI recommendation does not have authority. Evidence notes are bounded text only; no fetch/attachments. Membership PATCH requires at least one allowed change, not arbitrary field elevation.
- Idempotency scope actor + org or verified invite scope + operation + key. Canonical input hash; same key/different payload → 409, same authorized request returns durable permitted receipt. OAS defines an operation name, does not override role server policy. Receipt lookup uses same actor/current scope with Idempotency-Key + X-Operation-Id and returns committed reference if visible. 404 / missing / timeout means **not verified**, not proof no commit; no automatic new key or unsafe replay after approved window. Bound fences/retention and safe reconciliation in doc 09; rollout held until policy accepted, including stale/expired intent after retention with no duplicate silent create.
- Error result: JSON error.code/message/request_id. 400 shape, 401 session, 403 unauthorized operation or CSRF without object disclosure, 404 absent/outside scope/missing receipt, 409 race/conflict, 410 visible expired invite/retired intent only with approved policy, 422 validation, 429 bounds, 503 dependency/unconfirmed outcome. Restricted schema/projection; list cursor server authorization filter-bound; no unauthenticated private HTML persisted as success.
- Core events: ticket_created, triage_eligibility, cohort_registered, recommendation_outcome, manual_reason, human_decision, assigned/reassigned, state_changed, resolved/closed/reopened, comment_added, audit/security, usage_cost. Actor/UTC/source, permission/model/guide revision where relevant, reason/event IDs and metric dimensions; raw prompts/payload excluded. Received, first assignment, resolve and close distinct, event-time immutable.

**Integration P1:** no Telegram ingress/outbound endpoints in P0 appendix. Future scope only with switch-by-owner/consent-specific channel and isolated approved sandbox fixture; verified channel and purpose before accept, durable ACK eligible commits, minimize source and context, dedup/revoke/health/reconciliation and web fallback specified before enabling. Never simulate a live integration.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
