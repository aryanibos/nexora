# 12 · Enterprise Security and Privacy Requirements

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Boundaries
Threat classes: unauthorized guest, compromised member/insider, unsafe integration or user content, third-party provider, operational recovery failures, and analysis/reporting scope creep. Design review only; no existing vulnerabilities or exploits are asserted. The canonical meanings of SEC IDs below follow pack P12, not the competing historical local PRD ID meanings.

| Control | Required invariant | Verification before relevant gate |
|---|---|---|
| SEC-01 Identity | Verified IdP issuer/subject, bound invite, secure session, expiration/revocation, MFA for privileged roles by policy, CSRF and allowed redirect. | Synthetic actor/revoke action at commit, scope switch, browser/cache/no leak. |
| SEC-02 Isolation | Per-object tenant grants and compound FKs plus RLS with restricted runtime roles. Metadata-only worker acquisition, query scoped transaction, no cross-tenant derived path. | Two tenant synthetic role×surface matrix: API, storage, worker, cache, reporting/audit, exports/search if active, restore/model context. |
| SEC-03 Privilege | Default deny, roles scoped to assigned/own/queue and operation; admin config cannot view content by default; explicit and audited emergency grant only if needed. | Matrix negative/positive, time-bound support and separation of duties. |
| SEC-04 Encryption/secrets | Verified TLS/storage/backup, environment isolation, secret refs/rotation plus no raw token/log/prompt disclosures. | Config & rotation/revoke/restore rehearsal; no credentials used in review. |
| SEC-05 Telegram (P1) | Opt-in source allowlist and scope, connector authentication, approval, dedup and safe fallback; no ambient ingestion. | Synthetic/sandbox scoped replay, revoked channel and durable commit behavior after consent approved. |
| SEC-06 Input/web | Safe validated DTO, static renderer, size/rate limits, proper headers, no file/URL fetch in P0. | Defense exercise on safe malformed/untrusted data, browser cache restrictions. |
| SEC-07 AI | Approved payload/transfer, no authority/tools, validate recommendation, generation cutoff & kill switch, safe manual. | Fixtures ensure consent revoke/expiry and stale in-flight not new/surfaced, no secrets and safe fallback. |
| SEC-08 Audit | Material operation+append-only redacted result, no edits for ordinary roles and restricted audit. | Atomicity & replay proof and audit/permission restore reconciliation. |
| SEC-09 Data lifecycle | Intent and data-owner authorization, class rules/field minimization/retention, vendor/DPA/residency, legal hold and approved deletion/backup. | Data map, lifecycle of actual stores, restore/tombstone; no general exports P0. |
| SEC-10 Release integrity | Least-privilege CI, pin dependency/runners/artifacts, scan/SBOM/attestation; no work done until authorized. | Verify immutable digest, provenance and signed risk/evidence gates. |
| SEC-11 Incident & availability | Bounded retries, safe manual path, alerts/readiness, restore plan and stop/restart owner. | Runbook with simulated outages, actual synthetic restore against approved limits before pilot. |

## Data permissions and hard stop
Separate real discovery, trial use, AI provider transfer, Telegram group, public site and release approvals. Cases include authorization loss while request running; abort mutating path when actor/tenant/epoch mismatch. Audit, analytics and provider egress follow purpose-specific minimum/retention. Rate or authentication scope remains unresolved until evidence; no P0 analytics export. Incident stop on possible unauthorized assignment/access, privacy/outside consent, integrity/unsafe fallback failure. Isolate, preserve minimally necessary redacted evidence, contact only approved owner/procedure, verify recovery/retest, sign-off again; manual continues only if security/audit unaffected.

Evidence mapping in doc 14/RTM; unresolved Critical/High design and runtime controls cannot be waived to meet timeline. Secure alignment references in source are not compliance certification. Actual role/policy, tenant/residency, owner and test results remain blocked/TBD.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
