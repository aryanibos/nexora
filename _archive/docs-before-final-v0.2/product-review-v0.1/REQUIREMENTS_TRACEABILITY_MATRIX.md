# NEXORA · Requirements Traceability Matrix

**Draf, belum disetujui atau diuji.** S = `NEXORA_Product_Documentation_v0.1.docx`, B = brief review. PRD adalah sumber definisi [requirement/AC](MASTER_PRD_v0.1.md); lihat [gap](GAP_ANALYSIS.md), [keputusan](OPEN_QUESTIONS_FOR_PRODUCT_OWNER.md), dan [gate pilot](PILOT_AND_SUCCESS_METRICS.md). Owner adalah calon fungsi, bukan penugasan organisasi. Semua baris berstatus **Proposed** dan bukti lulus masih kosong; P1 bukan gate pilot minimum. P2 serta non-goals sengaja bukan requirement build.

| Requirement | Prioritas | Sumber (deskripsi tertelusur, belum approval) | Gap / keputusan | AC diverifikasi | Metode / calon owner | Gate | Bukti aktual |
|---|---|---|---|---|---|---|---|
| FR-01 · Autentikasi dan keanggotaan | P0 | §03 hlm.4; FR-01 hlm.5; §05 hlm.6 | GAP-04; D04 D06 | AC-FR-01-01, AC-FR-01-02 | Uji akun sintetis; QA + Security | G2 | Belum diuji |
| FR-02 · Inbox dan intake web manual | P0 | FR-02 hlm.5 dipersempit; §02 hlm.3 | GAP-02 GAP-05; D02 D05 | AC-FR-02-01, AC-FR-02-02 | Uji penerimaan dan replay; QA + Ops | G2 | Belum diuji |
| FR-03 · Lifecycle tiket dan penyelesaian | P0 | §02 hlm.3; FR-03 hlm.5; §05 hlm.6 | GAP-02 GAP-04; D02 D06 | AC-FR-03-01, AC-FR-03-02 | Uji transisi dan perubahan bersamaan; QA + Ops | G2 | Belum diuji |
| FR-04 · Panduan routing berversi | P0 | §02 hlm.3; FR-04 hlm.5; §05 hlm.6 | GAP-02 GAP-07; D02 D06 | AC-FR-04-01, AC-FR-04-02 | Uji status versi dan isolasi; QA + Ops | G2 | Belum diuji |
| FR-05 · Saran triage terstruktur dan beralasan | P0 | §02 hlm.3; FR-05 hlm.5; §05 hlm.6 | GAP-07 GAP-08; D07 D09 | AC-FR-05-01, AC-FR-05-02 | Kontrak schema dan verifikasi rujukan; QA + AI Lead | G3 | Belum diuji |
| FR-06 · Human gate dan triage manual | P0 | §02 hlm.3; FR-06 hlm.5 | GAP-02 GAP-04 GAP-07; D02 D06 | AC-FR-06-01, AC-FR-06-02 | Uji negative path dan keputusan serentak; QA + Ops | G2 | Belum diuji |
| FR-07 · Event operasional dan tampilan pilot | P0 | FR-07 hlm.5; §06 hlm.7 | GAP-03 GAP-09; D03 D09 | AC-FR-07-01, AC-FR-07-02 | Uji rekonsiliasi event dan perhitungan; QA + Data/Ops | G2 | Belum diuji |
| FR-08 · Jejak audit yang dapat diverifikasi | P0 | FR-08 hlm.5; §05 hlm.6 | GAP-04 GAP-06; D04 D06 D08 D12 | AC-FR-08-01, AC-FR-08-02 | Uji kelengkapan audit dan akses; QA + Security | G2 | Belum diuji |
| FR-09 · Situs publik dan pintu Sign In | P1 | §03 hlm.4; FR-09 hlm.5 ditunda | GAP-01 GAP-10; D01 D10 | AC-FR-09-01, AC-FR-09-02 | Uji batas publik vs privat; UX + Security | Ekspansi | Belum diuji |
| FR-10 · Intake Telegram opsional bergate | P1 | §02 hlm.3; FR-02 hlm.5; §05 hlm.6 | GAP-02 GAP-05; D02 D04 D05 D08 | AC-FR-10-01, AC-FR-10-02 | Uji kontrak integrasi sintetis; QA + Security/Ops | Ekspansi | Belum diuji |
| SEC-01 · Isolasi tenant dan izin objek | P0 | §03 hlm.4; FR-01 hlm.5; §05 hlm.6 | GAP-04; D04 D06 D12 | AC-SEC-01-01, AC-SEC-01-02 | Matriks izin dan isolasi dua tenant sintetis; Security + QA | G2 | Belum diuji |
| SEC-02 · Minimisasi, retensi dan penghapusan | P0 | §05 hlm.6; §07 hlm.8 | GAP-05 GAP-06; D04 D07 D08 | AC-SEC-02-01, AC-SEC-02-02 | Inventaris dan uji lifecycle sintetis; Privacy + QA | G2 | Belum diuji |
| SEC-03 · Enkripsi, secrets dan integrasi | P0 | §05 hlm.6; §07 hlm.8 | GAP-04 GAP-05 GAP-06; D04 D07 D12 | AC-SEC-03-01, AC-SEC-03-02 | Review konfigurasi dan pengujian sintetis; Security + Tech Lead | G2 | Belum diuji |
| AI-01 · Abstention, validasi dan fallback | P0 | §02 hlm.3; FR-05/06 hlm.5; §05 hlm.6 | GAP-07; D07 D09 | AC-AI-01-01, AC-AI-01-02 | Uji kualitas dan jalur kegagalan; AI Lead + QA | G3 | Belum diuji |
| AI-02 · Batas kepercayaan, keluaran dan konteks AI | P0 | §05 hlm.6; brief §4 | GAP-04 GAP-07; D04 D07 D12 | AC-AI-02-01, AC-AI-02-02 | Uji defensif dengan data sintetis; Security + AI Lead | G3 | Belum diuji |
| AI-03 · Evaluasi independen dan regresi versi | P0 | §06 hlm.7; brief §4 | GAP-03 GAP-07 GAP-09; D03 D07 D09 | AC-AI-03-01, AC-AI-03-02 | Audit dataset, label dan rerun evaluasi; AI Lead + QA/Ops | G3 | Belum diuji |
| AI-04 · Batas biaya, kontrol versi, dan kill switch AI | P0 | §05 hlm.6; §06 hlm.7; brief §4 | GAP-07 GAP-08 GAP-09; D07 D09 D11 D12 | AC-AI-04-01, AC-AI-04-02 | Uji budget dan flag operasional; SRE + AI Lead | G3 | Belum diuji |
| NFR-01 · Keandalan, observabilitas dan degradasi | P0 | §05 hlm.6; brief §3 | GAP-08; D09 D12 | AC-NFR-01-01, AC-NFR-01-02 | Drill degradasi terkontrol; SRE + Ops/QA | G2 | Belum diuji |
| NFR-02 · Backup dan pemulihan yang diuji | P0 | §05 hlm.6; §07 hlm.8 | GAP-06 GAP-08; D08 D09 D12 | AC-NFR-02-01, AC-NFR-02-02 | Drill restore pada lingkungan terisolasi; SRE + Security | G2 | Belum diuji |
| NFR-03 · Kinerja dan batas kapasitas pilot | P0 | §05 hlm.6; §06–07 hlm.7–8 | GAP-08 GAP-09; D03 D09 D11 D12 | AC-NFR-03-01, AC-NFR-03-02 | Uji beban sintetis sesuai profil disetujui; SRE + QA | G2 | Belum diuji |
| NFR-04 · Usability dan aksesibilitas alur inti | P0 | §03 hlm.4; brief §3, usulan review | GAP-10; D06 D10 | AC-NFR-04-01, AC-NFR-04-02 | Uji walkthrough dan aksesibilitas inti; UX + QA | G2 | Belum diuji |
| PIL-01 · Protokol baseline dan pilot terkunci | P0 | §06–07 hlm.7–8; brief §5 | GAP-02 GAP-03 GAP-09; D02 D03 D04 D09 | AC-PIL-01-01, AC-PIL-01-02 | Audit protokol dan contoh rekonsiliasi; PO + Ops + Data | G1 | Belum diuji |
| PIL-02 · Keputusan dan rollback pilot | P0 | §06–07 hlm.7–8; brief §5 | GAP-01 GAP-03 GAP-09 GAP-11; D01 D03 D09 D11 D12 | AC-PIL-02-01, AC-PIL-02-02 | Paket keputusan dan probenya; PO + Ops + Security | G5 | Belum diuji |

## Cakupan silang dan kontrol perubahan

| Jalur | Bukti uji yang harus disimpan sebelum persetujuan gate |
|---|---|
| Manual end-to-end | FR-01–04 dan FR-06–08; SEC-01–03; NFR-01, NFR-04. Script per role, dua tenant sintetis, nilai sebelum/sesudah dan audit; versi SOP/panduan. |
| AI rekomendasi tanpa tindakan | FR-05, FR-06; AI-01–04; SEC-01–03. Report holdout, coverage/accuracy dan abstention/error per jenis tiket, test manual saat gagal, proof of manual acceptance. |
| Keselamatan & operasi | NFR-01–03, SEC-01–03, FR-08, AI-04. Catat error/drill, durasi restore serta kehilangan data, alarm, kill switch dan audit. |
| Efek bisnis | PIL-01–02, FR-07, AI-03, AI-04. Protokol terkunci, hasil kohort, biaya total, perbedaan ukuran sampel/ketidakpastian, sign-off PO dan fungsi yang disyaratkan. |
| Perluasan terpisah | FR-09–10. Izin/validasi bisnis, gate privacy/integrasi, prasyarat dan keputusan scope baru; jangan masuk hitungan MVP. |

Perubahan requirement atau AC diberi versi; ubah PRD dan matriks bersama, nilai dampak pada gap/risk/gate/denominator, minta keputusan PO dan pemilik kontrol sebelum status berubah. Tandai N/A hanya untuk opsi yang benar-benar nonaktif; tidak menggantikan uji kontrol fundamental. Sampel bukti harus disanitasi dan tetap berada dalam audience yang diizinkan.
