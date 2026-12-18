# 16 · Task Breakdown & Product Backlog

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

All entries **proposed / not started**. Historical NX-001–028 kept as IDs. When one historical item covers two phases, A/B lane notes separate prerequisites and evidence; optional portion never blocks P0. Do not allocate team, sprint count, or estimate from this description.

| ID | Phase | Deliverable/scope | Rationale links | Blocking predecessor(s) |
|---|---|---|---|---|
| NX-001 | Discovery | Validate current state, source of truth, comparable queue and no-build alternative | BR-01 BR-02 BR-06 | — |
| NX-002 | Discovery+A+B/P1 separate | Scope & data approval by purpose (discovery, internal trial, provider, Telegram separately) | SEC-09 BR-05 BR-06 | NX-001 |
| NX-003 | Design | Approve canonical version, ADRs, contracts/QA; skeleton only after G2 | SEC-10 BR-05 | NX-001 NX-002 |
| NX-004 | P0A | Tenant schema/role/permissions, narrow worker prepared, task/boundary fixtures | FR-01 SEC-02 SEC-03 | NX-003 |
| NX-005 | P0A | Auth, invite, workspace and revoke | FR-01 SEC-01 | NX-004 |
| NX-006 | P0A + separate P1 | A: private shell/entry only; B: marketing approved P1, not prerequisite of A or active roadmap | FR-01 FR-09 NFR-04 | NX-005 |
| NX-007 | P0A | Approved catalog + immutable guide, minimal setup, optional preconfigured one queue | FR-04 | NX-004 |
| NX-008 | P0A | Web intake + state New, receipt, dedup plus atomic minimum event/audit | FR-02 SEC-08 | NX-005 NX-007 |
| NX-009 | P0A | State and assignment domain + comments/evidence with event/audit as invariant | FR-03 FR-06 FR-08 | NX-008 |
| NX-010 | P0A | Completion/verification full scoped audit/event for existing slice, not delayed audit-permission | FR-08 SEC-08 | NX-004 NX-009 |
| NX-011 | P0A | End-to-end private UI Inbox/manual/assigned work | FR-06 NFR-04 | NX-009 NX-010 |
| NX-012 | P1 | Opt-in Telegram sandbox and controls if independent approval; not P0 dependency | FR-10 SEC-05 | NX-002 NX-008 NX-010 |
| NX-013 | P0A preparation + P0B worker | A: minimal durable operations/monitoring; B after G3: leased jobs, fallback, no provider dispatch until authorized | NFR-02 SEC-11 | NX-008 NX-010 |
| NX-014 | P0B | Provider adapter and approved structured/redaction/no authority; synthetic default | FR-05 SEC-07 | NX-002 NX-007 NX-011 NX-013 |
| NX-015 | P0B | Config/disable generations, stale handling and manual fallback safeguards | FR-05 SEC-07 | NX-013 NX-014 |
| NX-016 | P0B | Reviewer-assisted view and human decision path reuses manual domain policy | FR-06 | NX-011 NX-015 |
| NX-017 | P0A + additive P0B | Minimal aggregation/event reconciliation before AI UI; B comparison/usage extension after assisted scope | FR-07 NFR-05 | NX-009 NX-010 |
| NX-018 | P0A + additive P0B | Role/device/AT A manual first; repeat for assisted UI before trial | NFR-04 | NX-006 NX-011 NX-017 |
| NX-019 | P0A + additive P0B | Manual security/load/observability evidence; B add provider/worker/regression, Telegram never mandatory | NFR-01 NFR-03 NFR-05 SEC-10 | NX-004 NX-011 NX-017 |
| NX-020 | P0A | Synthetic restore/rollback/retention and immutable artefact evidence criteria | NFR-02 NFR-05 SEC-04 SEC-08 SEC-09 SEC-10 SEC-11 | NX-004 NX-019 |
| NX-021 | P0B | Offline label/eval & approval control, version/cost/quality | FR-05 NFR-03 NFR-06 SEC-07 SEC-09 | NX-014 NX-015 NX-016 |
| NX-022 | P0V | Protocol sign-off, baseline already eligible, G3/G4 evidence, trial authorization/training | FR-07 BR-06 | NX-017 NX-018 NX-019 NX-020 NX-021 |
| NX-023 | P0V | Limited pilot report and Go/Revise/No-Go decision (not rollout) | FR-07 BR-06 | NX-022 |
| NX-024 | P1 | Read-only advisory CVE value discovery, no actions | P1 | NX-023 |
| NX-025 | P1 | Limited inventory asset fit/owner discovery; production remediation out | P1 | NX-023 |
| NX-026 | P1 | Authorized SOP/pattern research, no infrastructure rollout | P1 | NX-023 |
| NX-027 | P1 by default / re-scope if prerequisite | ITSM coexistence only if benefit proven; if required for SoR, PO re-scope before C/G2 | P1 | NX-001 NX-023 |
| NX-028 | P2 | Advanced builder/mining/SSO/billing/mobile/commercial research only | P2 | NX-023 |

## Refinement rules
- NX-002 separates data-discovery approval from data-in-app, provider, connector and external exposure; side approval P1/AI not prerequisite of G3 unless chosen at G2.
- NX-003 designs/approves G2 before skeleton; NX-008/NX-009 include all material audit and receipt assertions from first fixture; NX-010 covers completeness/reporting UI. No unaudited releases.
- NX-006 lane A = secure shell; lane B = optional marketing; NX-017 lane A = minimal events/aggregate, not waiting for NX-016; NX-018/019 A = manual controls, B apply regression after assisted. NX-012 not dependency of NX-019 or NX-022. If NX-027 SoR is necessary, PO chooses an approved revised graph before adding dependency, not silent implementation.
- Every task details requirement/stage, protected surfaces, role/data, expected state/unknown, negative scenario/test, evidence/rollback, owner and approval status. RTM maps static refs only; certification/CI/result not inferred from link.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
