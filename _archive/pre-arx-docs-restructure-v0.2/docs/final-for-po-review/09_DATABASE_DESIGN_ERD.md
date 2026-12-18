# 09 · Database Design, ERD & Transaction Invariants

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

Candidate relational model. No DB instantiated, executable migrations or data access. Tenant rows org_id non-null and references join compound org_id + opaque id; global IdP user identity and organization/control metadata documented exceptions. All event times UTC server; optimistic version and authoritative DB-time validity at mutation. RLS plus app permission; no runtime table owner or bypass, separate trusted ops/recovery credentials and actor scopes.

| Entity | Relation & minimum invariants |
|---|---|
| Organization, identity, member, grant, invite | Issuer+subject verified link. Member unique per org/user, version/revoke epoch, org/status. Invite hashed, purpose/email, expires & single use atomically; tenant/queue/role trusted. |
| Team/queue/category & guide | Same-tenant composite FKs. Active catalogue and immutable guide version, pair allowlist, publisher and versioned admin settings, eligible PIC from allowed grant. P0 queue config minimum via approved setup; no general admin suite. |
| Ticket and intake source | Exactly one source: web P0, Telegram P1 only if approved separately. unique org/ticket number, received/first_assign/first_resolve/close metadata, lifecycle/status/history. First-assignment and first-SLA snapshot immutable through reassign/reopen. |
| Decision/event/comment | Foreign references same tenant/ticket; decision actor role/current grant, version, prior and final route for domain mutation. Event sequence/order, reason code, redacted evidence text. Cancelled terminal. UI can append authorized notes, not overwrite audit. |
| Receipt & approved idempotency fence | Org-or-verified-invite-scope + actor + operation + intent unique; canonical body hash, outcome, durable transaction and minimal recoverable reference. Retain approved tombstone/fence for replay bounds; receipt read reauth current scope. Unknown cannot be automatically new. Bound retention verified before pilot. |
| AI state/jobs/suggestions (P0B) | Tenant-owned monotonic enable/approval generation; lease token/time/attempt & next try scoped, ticket/guide/model/prompt revisions; contract stores redacted reason/safe references. Generation/final state checked transactionally; no assignment privilege. |
| Audit & pseudonymous metrics | Atomic durable record for material grants, state, decisions etc. Separate event/log semantics, actor/time/entity/outcome/request refs no raw secrets. Scoped aggregates & query controls. Retention/hold/purge per purpose; link audit receipts without copying sensitive payload. |
| Backups / restore / operator | Private, encrypted, exact metadata/minimum deletion reconciliation; isolate before replay, validate role/tenant/audit, current consent generations, no reopened deleted/consent-revoked data. |

## Data and race controls
1. Role/membership/current object and target route verified on lookup and under mutation relevant version/authority guard. Locks and composite constraints keep one event/decision/receipt for a legitimate action, reject invalid scope/pair/state.
2. Dedupe client intent and provider/integration message IDs separately. Replay same payload with current permissions sees permitted original receipt, not raw outcome if grant revoked. A lost response is not absence. Worker admission uses metadata-only path, then tenant-scoped fetch, recertify at finalize with DB time; stale job no late write.
3. DB roles/TY connections: transaction-local tenant context, drop/reset on exit/error, no mixed pooled requests. Derived/cache/search/exposure admission on same policy (search/export not in P0). Restore checks use two synthetic tenants, explicit key/safety rehearsal; no approval currently.
4. Migration order proposed: identity/tenant/RLS → catalogue & drafts → ticket/source/audit/receipt → manual flow events → optional AI job/generation → metrics indexes/retention. Safe compatible expand/contract and recovery rehearsal. No hidden state mutations at deploy.

**Open blocking:** IdP issuer/source policy, approved retention/backups/hold scope and purge obligations, restore targets & operational roles, SoR, OAS schema and accepted contract (docs 04/10/12). Verify schema constraints and race contract in synthetic DB only after authorization.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
