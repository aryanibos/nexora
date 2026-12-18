# 18 · Product Release and Pilot Decision Strategy

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

Release follows evidence and specific authorization, not mere feature count or a date. Draft rev 0.2 is documentation, not software version/GA. Current state: ready for G0 discussion; every approval/bukti beyond is not confirmed. Revision does not enable new task, Telegram, public environment, model or data access.

| Gate | Maksud | Bukti yang membuka | 
|---|---|---|
| G0 | Review PO | Paket usulan dapat dibahas; tidak mengizinkan discovery data, build atau tindakan eksternal. |
| G1 | Mandat discovery terbatas | Sponsor/queue, tujuan pengamatan dan izin pemilik data terpisah; petakan as-is, alternatif, baseline awal dan hak otorisasi. |
| G2 | Scope & desain siap diputuskan | PO sahkan prioritas dan SoR; Tech/Security/QA menyetujui role/state/data/contracts/ADR, evidence plan dan unresolved requirements yang memblokir. Baru rencanakan implementasi sintetis yang diotorisasi. |
| G3 | Manual synthetic/staging verified | P0A end-to-end dan dua tenant sintetis, privacy/role, reliable write/receipt, audit, access UX, restore serta kapasitas dasar terbukti; tidak mengizinkan data riil sendiri. |
| G4 | Bantuan AI offline/shadow verified | P0B no authority, holdout/blind labels, data/model approval sesuai tujuan, kill switch/policy versions, biaya dan fallback terbukti. Shadow data riil hanya dengan izin khusus. |
| G5 | Otorisasi pilot terbatas | G1–G4 yang berlaku lulus; cohort, SOP, comparators, thresholds, budget, owners, on-call, recovery, consent dan tool/version diluluskan tertulis. Tidak otomatis mengizinkan public. |
| G6 | Keputusan setelah pilot | Go terbatas jika evidence bisnis, kualitas, biaya, keamanan/ops lulus. Revise untuk hasil lemah/inconclusive yang bisa ditangani; No-Go untuk hard guardrail failure/izin tidak ada/nilai tidak layak. GA/marketing/connector perlu keputusan terpisah. |

## Execution permissions & release gates
- Scope/doc approval, data observation, tech controls, provider processing, actual pilot, external/public release and GA approvals remain separate. Roles: PO/sponsor product gate; Tech/QA exact change/evidence; Security/Privacy legal data & safety veto; Ops reviewer/PIC/guide, SRE incident restoration. Approver names/date and confirmations not assumed. Model and any connector off by default under least privilege.
- Sign-off records version and exact server/artefact digest when later available, API/schema/approval compatibility, safety/privacy docs, support/training/on-call, test/recovery & fallback results, legitimate source of user consent and rollback owner. Release notes include limitations/version without details that expose customers or controls. 
- If unauthorized assignment/action, possible data exposure, material audit or unsafe fallback occurs, pause affected surfaces, document approved evidence, preserve safe manual only when security remains true, re-test and get restart approval. Provider disable does not recall in-flight payload; it prevents new authorized dispatch/results use as specified. Restore previous app only when schema and data compatible.
- **Go** only approved target/business outcome and cost complete with sufficient data, controls pass and explicit next scope. **Revise** for uncertain or remediable results without hard failure; collect new authorized cohort under protocol, no silent threshold changes. **No-Go** due guardrail/permission failure, unworkable process, adequate evidence of no benefit or unacceptable cost. No automatic activation, publish or GA from limited Go. No externally shared claims of market/ROI or compliance without evidence.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
