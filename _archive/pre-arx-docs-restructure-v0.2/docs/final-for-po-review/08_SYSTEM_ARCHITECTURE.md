# 08 · System Architecture and ADRs

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Alternatives and decisions
1. **AD-01 · SoR/topology:** no-build improvement or native existing ITSM rules is the baseline comparator; NEXORA can be a layer only if status/assignment authority isn't duplicated. Candidate if G2 supports it: one modular web/API with transactional DB and separated worker only for P0B when necessary. Reasons: preserve domain atomicity, reduce moving parts and service ownership in one queue. Split services/broker/analytics store later only with observed need.
2. **AD-02 · Data:** candidate relational PostgreSQL for constraints/transaction plus RLS defense in depth; event/audit in authoritative storage, aggregate derived no cross-tenant indexes. Alternative organization datastore acceptable if proved equivalent controls and recoverability. Existing capacity/skill/config/pricing not known.
3. **AD-03 · IdP/provider:** managed/org OIDC candidate, strict session and per-resource auth; AI adapter with approved bounded context and data transfer; allow deterministic/manual option. No product, model, stack/runtimes/version, region, DPA or commercial commitment accepted.

## Trust partitions and flow
Browser/private web → Edge/session → API/session and object permission → domain state/receipt → DB/audit. Edge and UI never provide legal context by themselves. Scoped admin audit/metrics serve minimal derived output. Control-plane limited metadata. Worker bulk acquisition sees only pending-job metadata it is allowed to pick, then uses trusted job reference and scoped tenant transaction to fetch the minimum authorized context; never accepts arbitrary tenant from job payload. API write and audit are atomic; async operations via durable outbox/event in same transaction where used. Separate service identity from human operator.

**Transactions and failures:** create durable New+event/audit/receipt. Manual takeover never requires worker/provider. Human decision service verifies actor/current membership+queue/guide/PIC in mutation, compares revision, then commits once. Lost HTTP response doesn't replay as new intent. Unknown receipt query bounded by authorization. Commit/failure visible; no success when DB/audit not durable. Metrics uses event IDs; no dual-write status. Role or policy revoked while request in progress re-evaluated at final authority.

**AI/separation:** backend schedules jobs only for eligible tenants and permitted purpose. Consent/enable generation admitted at a serialized dispatch boundary; any work admitted before revoke is treated as in-flight. At finalization check current generation, lease/time and version from DB plus consent/route; reject stale results. Worker cannot assign, expose raw logs or bypass auth. If policy needs stronger egress cutoff than infrastructure can demonstrate, leave provider path disabled; do not assume network recall. Web manual if controls healthy. 
   
## Feasibility exit
G2 needs SoR, ADR alternative trade-off and one dependency graph, role/state/invariants, data/residency/cost and authoritative P0 contracts. G3 verifies rollback/restore, the two tenant synthetic control matrix and workload profile. G4 verifies AI budget/eligibility/version/disable and no authority. Candidate TypeScript framework/containers/packaging are choices after approval and only when existing stack fit evidenced. No provision or tests run.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
