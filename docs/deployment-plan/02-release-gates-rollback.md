# 02 | Gate rilis dan pemulihan

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

Rilis mengikuti bukti dan izin khusus, bukan jumlah fitur atau tanggal. Rev 0.2 adalah dokumentasi. [Pondasi lokal](../task-breakdown/status.md) sudah diuji dan [pilihan desain sintetis](../decisions/2026-12-17-p0a-recommendations-for-review.md) sudah dicatat, tetapi keduanya tidak memenuhi gate produk. G1/G2/G3 dan izin deployment, model, data riil atau layanan eksternal belum diberikan.

| Gate | Maksud | Bukti yang membuka | 
|---|---|---|
| G0 | Review PO | Paket usulan dapat dibahas; tidak mengizinkan discovery data, build atau tindakan eksternal. |
| G1 | Mandat discovery terbatas | Sponsor/queue, tujuan pengamatan dan izin pemilik data terpisah; petakan as-is, alternatif, baseline awal dan hak otorisasi. |
| G2 | Scope & desain siap diputuskan | PO sahkan prioritas dan SoR; Tech/Security/QA menyetujui role/state/data/contracts/ADR, evidence plan dan unresolved requirements yang memblokir. Baru rencanakan implementasi sintetis yang diotorisasi. |
| G3 | Manual synthetic/staging verified | P0A dengan teks sintetis di satu antrean serta tenant kontrol negatif: pemisahan grant, close akun rangkap berizin, dua hasil Return, receipt-first tanpa efek ganda, audit, aksesibilitas, restore dan kapasitas yang disetujui. Tidak mengizinkan data riil sendiri. |
| G4 | Bantuan AI offline/shadow verified | P0B no authority, holdout/blind labels, data/model approval sesuai tujuan, kill switch/policy versions, biaya dan fallback terbukti. Shadow data riil hanya dengan izin khusus. |
| G5 | Otorisasi pilot terbatas | G1–G4 yang berlaku lulus; cohort, SOP, comparators, thresholds, budget, owners, on-call, recovery, consent dan tool/version diluluskan tertulis. Tidak otomatis mengizinkan public. |
| G6 | Keputusan setelah pilot | Go terbatas jika evidence bisnis, kualitas, biaya, keamanan/ops lulus. Revise untuk hasil lemah/inconclusive yang bisa ditangani; No-Go untuk hard guardrail failure/izin tidak ada/nilai tidak layak. GA/marketing/connector perlu keputusan terpisah. |

## Execution permissions & release gates
- Scope/doc approval, data observation, tech controls, provider processing, actual pilot, external/public release and GA approvals remain separate. Roles: PO/sponsor product gate; Tech/QA exact change/evidence; Security/Privacy legal data & safety veto; Ops reviewer/PIC/guide, SRE incident restoration. Approver names/date and confirmations not assumed. Model and any connector off by default under least privilege.
- Sign-off records version and exact server/artefact digest when later available, API/schema/approval compatibility, safety/privacy docs, support/training/on-call, test/recovery & fallback results, legitimate source of user consent and rollback owner. Release notes include limitations/version without details that expose customers or controls. 
- If unauthorized assignment/action, possible data exposure, material audit or unsafe fallback occurs, pause affected surfaces, document approved evidence, preserve safe manual only when security remains true, re-test and get restart approval. Provider disable does not recall in-flight payload; it prevents new authorized dispatch/results use as specified. Restore previous app only when schema and data compatible.
- **Go** only approved target/business outcome and cost complete with sufficient data, controls pass and explicit next scope. **Revise** for uncertain or remediable results without hard failure; collect new authorized cohort under protocol, no silent threshold changes. **No-Go** due guardrail/permission failure, unworkable process, adequate evidence of no benefit or unacceptable cost. No automatic activation, publish or GA from limited Go. No externally shared claims of market/ROI or compliance without evidence.
