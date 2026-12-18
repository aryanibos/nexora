# 15 · Roadmap and Sprint Dependencies

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

Sequence is a decision graph, not sprint duration or staffing commitment. Discovery approval before observation, technical/product approval before implementation, no production release from plan. Use one queue to minimize two system flows.

| Stage | Candidate slice | Exit and hold | Tasks |
|---|---|---|---|
| G0 review | Decide agenda, questions and evidence owners. | This pack safe for discussion, no mandate assumed. | NX-001/NX-002 request only |
| G1 discovery | Current state and baseline, SoR, alternatives, permission/sponsor. | Select a testable queue, one source of status and explicit approval for each data purpose. If existing SOP/tool wins, revise or stop. | NX-001/NX-002 |
| G2 design | Approve scope, roles, state/API/event/tenant architecture, release gating, story/AC/RTM and ADR. | G2 sign-off and planned proof, no existing approval. Skeleton only after permitted. | NX-003 |
| G3 P0A | Private sign-in, web intake, transactional events/receipts/audit with manual route/PIC/close and minimal visible aggregate; synthetic restore, UI AT and core isolation. | A/B synthetic permission and safe manual + restore evidence, UI test and load bounds. No dependency on Telegram, marketing, assisted rendering or vendor. | NX-004–011, NX-017–020 A lanes; NX-013 A preparation only |
| G4 P0B | Minimal recommendation adapter, validated outputs, finite jobs/fallback, human review, stop policy and quality/cost holdout. | Offline/no models until provider/data approval, confirmed thresholds and control proof, no assignment by AI. | NX-013–016 B, NX-017–019 B, NX-021 |
| G5 P0V | Proposed limited pilot and training, all approvals and operational owner/cutoffs. | Control evidence known; schedule from sanctioned data/protocol, no generic “2–4 weeks” committed. | NX-022 |
| G6 decision | Compare approved cohorts and report limitations. | Go/Revise/No-Go evidence, no automatic public launch/GA. | NX-023 |
| P1/P2 conditional | Optional connector/marketing and later platform items. | Explicit customer value, data/operational/brand approvals and separate gates. No critical dependency on NX-012 by default. | NX-006 B, NX-012, NX-024–028 |

**Correction to original critical path:** not NX-012→019→020→022. Telegram is a separate branch, stage G3 check does not wait for Telegram/AI review UI. Event/audit invariants exist at first mutation in NX-008/009, with completed audit UI/testing at NX-010. NX-017 knows deterministic baseline events before NX-016 assisted; baseline discovery in G1, instrumented measurements begin in G3. If SoR requires otherwise, return to G2 with revised scope/evidence rather than quietly moving P1. Split large tasks after sizing with named owners; timeline and headcount TBD.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
