# Business Requirements Document

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

## Masalah dan hasil
Pilih satu queue ketika sponsor/ownerditetapkan, akses data sah, volume cukup dan proses bisa diukur. Sebelum investasi, petakan sumber laporan, status resmi, alasan salah rute, beban reviewer, transisi release/closure dan kasus yang membantah hipotesis. Tidak ada tautan eksternal yang digunakan sebagai bukti customer.

| ID | Kebutuhan bisnis | Indikator kandidat | Calon pemilik |
|---|---|---|---|
| BR-01 | Laporan eligible tercatat satu kali dan traceable | Source coverage, dupe rate, missing intake relief | Ops lead |
| BR-02 | Triage lebih cepat dengan kualitas routing terjaga | M01 primary versus control, M02/M03/M05/M13 quality | PO/Ops/QA |
| BR-03 | Manusia memutuskan; manual tetap beroperasi tanpa model | M10 authorized effects, M11 safe fallback/recovery | Ops/Security |
| BR-04 | Tiket memiliki owner/status dan hasil proses yang terukur | M03/M06/M07 dan event completeness | Ops/Data |
| BR-05 | Data, akses, keputusan dan pemulihan dapat diaudit | M10/M11 dengan bukti kontrol; no unapproved data | Security/Privacy |
| BR-06 | Bandingkan hasil, usaha manusia dan biaya penuh secara adil | M08/M09/M12 dan trial protocol terkunci | PO/Data/Finance |
| BR-07 | Masuk workflow secara aman tanpa memerlukan publikasi | Private Sign In P0; usability, future marketing conditional | PO/UX/Security |

## SOP target / sumber kebenaran
Untuk P0A: laporan teks sintetis masuk sebagai `New` → peninjau berwenang memulai triase tanpa menetapkan PIC → User dengan izin penugasan terpisah memilih PIC layak dari antrean yang sama → PIC bekerja dan menyerahkan bukti → Team Lead berizin memverifikasi, menutup atau meminta perbaikan. Hasil Return mengikuti kelayakan PIC, dan hasil pengiriman yang belum pasti diperiksa lewat receipt sebelum replay. `Pending Review` dan saran AI hanya cabang P0B.

[Q-02](../decisions/2026-12-17-q02-p0a-source-of-truth.md) menetapkan NEXORA sebagai pencatat status dan penugasan untuk satu antrean sintetis. ITSM tetap sumber operasi nyata, tanpa integrasi atau penulisan ganda. Mandat operasional, izin produksi dan akses laporan tetap perlu persetujuan. Telegram dan marketing tetap opsi P1; akses privat ada di BR-07 P0A.

## Definisi bisnis dan keputusan
Triage elapsed dari received_at UTC hingga first human assignment, effort active via time study terpisah. Waiting vs In Progress adalah durasi state, bukan jam orang. First Resolved dan confirmed Close berbeda; SLA hanya jika kebijakan disahkan (maka dokumentasikan priority/due, waiting rule, open/reopen, clock). Kondisi default N/A. Eligibility, label blind, cohort yang sebanding, denominator/censored, biaya (provider/infra/review/PIC/rework/support) dan safety diwajibkan; M01–M13 terkunci sebelum outcome trial. Tidak ada target numerik atau durasi 2–4 minggu yang disepakati.

| Keputusan | Accountable usulan | Bukti yang diperlukan |
|---|---|---|
| Queue dan SoR | PO + Ops | As-is map, sampling sah, pilihan no build/manual/ITSM/NEXORA dan sponsor resmi. |
| SOP, Guide, reviewer/PIC/lead & SLA | Ops lead, dengan PO | Approved access matrix, state, categories/reassign and recording rules. |
| Consent/residency/retention | Pemilik data + Security/Privacy/Legal | Purpose-based approvals (discovery vs model vs pilot) dan data lifecycle. |
| Baseline/threshold/COGS | PO/Ops/Data/QA + Finance | Eligibility/effort/time and error/coverage/cost method, pre-register margin, monitoring/stop. |
| Rilis/recovery | Tech/SRE + Security/QA + PO per scope | Approvals and evidence at G2–G6, no public or GA without separate authorization. |

**Go:** data memadai, outcome dan guardrail memenuhi target terkunci, izin/biaya sesuai. **Revise:** kebutuhan mungkin ada tetapi data/hasil/fit belum cukup; ajukan perubahan scoped. **No-Go:** guardrail/data illegal atau evidence memadai menolak manfaat yang layak. Tidak ada sign-off tercatat saat revisi.
