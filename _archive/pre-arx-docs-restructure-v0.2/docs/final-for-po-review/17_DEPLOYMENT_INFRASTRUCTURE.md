# 17 · Deployment, Operations and Recovery Design

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

No environment provisioned or accessed, no tenant traffic, IaC or credentials approved. Candidate vendor-neutral managed app+DB, secure edge, gated AI worker, approved IdP/secrets/telemetry. Alternative organization platform if skills/privacy/residency/cost require it. Region, DPA, provisioning approval, budget/on-call and objective numbers remain open. Candidate numbers in older pack were illustrative only and are not adopted.

| Scope | Intended boundary, before use requires approval |
|---|---|
| Dev / CI | Synthetic, ephemeral data, no browser credentials/provider live connections; pinned inputs and exact result capture. |
| Staging | Isolated namespace/identity/datastore/secret scopes and synthetic controls; approved provider sandboxes only when authorized, do not copy production logs/data. |
| Pilot | Named permitted queue/tenant, manually scoped caps, auth and consent gates, recoverable release. No production/integration default. |
| Public / GA | Separate approval & incident/security/terms/support/identity/privacy readiness; cannot be inferred from pilot or docs. |

**Release sequence candidate:** review exact requirements and code after G2 → immutable build/scan/SBOM digest → staging with safe additive schema & rollback window → smoke/negative controls/AT/restore and operator approval → only G5 limited pilot → monitor authorized subset; AI/connector off by default separately enabled with independent scope. Later destructive migration/contract only after approved backup and version compatibility/recovery; no destructive automatic down. Infrastructure code not produced and numbers not signed.

**Reliability:** separate manual workflow readiness from optional provider/connector. Monitor failure/latency/backlog/DB/backup/audit completeness, cost limit and alerts. Set alert routing/on-call, SLO windows, load limits, RPO/RTO from approved trace & profiling not candidate quotes. If AI unavailable/disabled manual remains safe if core identity/data/audit works. DB outage gives no false success; reconcile unknown receipts. If tenant/privacy/assignment/audit fails isolate immediately, feature off, approved owners only, minimal evidence, test and authorize restart. 
   
**Recovery:** isolated restore/forward fix or previous app digest only if compatible; validate tenant grants/RLS, receipt/sequence/event/audit and deletion tombstones, ratified cost/data window and pending generation/revocation. Protect grants and provider/Telegram scopes after restore; no old enabled state reopening independently. Ops record actual elapsed/loss and compare approved RPO/RTO plus readiness checks. No actual test results in spec.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
