# NEXORA · Cross-Document Consistency

**Status:** review independen; seluruh requirement/keputusan yang dirujuk masih usulan. “Kandidat” berarti untuk ditimbang, bukan disetujui atau sudah diuji. ID F-xx menaut ke [register temuan](CRITICAL_FINDINGS.md). `Pxx` = dokumen bernomor dalam ZIP asli v0.1, `L` = PRD lokal tak bernomor rev 0.2, `A-RTM/A-RISK/A-OAS` = tiga appendix ZIP. Lokasi/revisi/hash ada pada [inventaris bukti](DEVELOPMENT_READINESS_REPORT.md). Bagian “§” dan nomor baris mengacu ke artefak sumber, bukan salinan aktif baru.

## Kaidah otoritas

1. **P01** adalah konsep awal yang tidak boleh diubah; referensi historis, bukan keputusan yang berlaku. **README pack** menunjuk P04 sebagai *proposed* normative baseline dalam ZIP. P03–P18 dan appendix harus menjelaskan usulan P04, bukan mengesahkannya.
2. **L** (docs/MASTER_PRD.md rev 0.2) adalah sintesis lokal final untuk review, **belum disetujui**. Gunakan perbaikan sebagai change proposal; tidak menimpa P04, tidak menggabungkan IDs keduanya tanpa namespace. Rujukan menggunakan P04:FR-02, P12:SEC-01 atau L:SEC-01.
3. **Kontrak executable** belum ada. A-OAS menamai dirinya partial starter. Temuan ini menilai dokumen, bukan perilaku runtime.

| Temuan | Pasangan bukti | Jenis perbedaan | Resolusi usulan — perlu keputusan |
|---|---|---|---|
| F-07 | P03 BR-07; P04 FR-02/09; P05 US-04/15; P15 S1/S3/S6; P16 NX-006/012/019/022; P18 beta; vs L §3 l.34–36 dan L:FR-02/09/10 | **Konflik scope/release.** Telegram dan marketing P0 pack; P1 bersyarat di L. | Web privat manual P0; sign-in berbeda dari landing; keluarkan gating Telegram/marketing bila bukan syarat representativitas. Mutakhirkan BR, US, T, NX, gate, endpoint & scope QA bersama. |
| F-05 | P12 SEC-01/02/03 vs L SEC-01/02/03 (§7 l.208–237) | **Benturan ID.** P12 SEC-01 auth, SEC-02 tenant, SEC-03 least privilege; L SEC-01 isolation, SEC-02 retention/privacy, SEC-03 encryption/secrets. | Simpan IDs sumber; buat mapping, jangan rename silang tanpa keputusan. QA melapor memakai pairing versi. |
| F-05/F-12 | P04 NFR-01–06 l.35–42 vs L NFR-01–04/AI/SEC l.207–318 | **Benturan arti dan split.** P04 NFR-01 security vs L NFR-01 reliability; P04 NFR-02 menggabungkan idempotency/recovery/fallback, L NFR-02 DR; P04 NFR-05/06 melebar ke domain lain di L. | Crosswalk di bawah. Candidate thresholds P04/P17 tetap kandidat, bukan dilenyapkan tanpa keputusan; L menahan numerical target sebagai TBD. |
| F-03/F-08 | P04 l.32–33 Closed→In Progress, P05 US-11/P06 flow Resolved→In Progress; L §4 l.60–62 Closed→Manual Triage | **Konflik state dari Closed** P04/L; P05/P06 omission, bukan bukti alur alternatif. P04 membatasi Cancelled pada allowlist; L “status belum Closed” terlalu luas. | Putuskan re-review ketika route tidak lagi valid, simpan first assignment & SLA history; eksplisit allowed transitions/actors/event per state, Cancelled terminal, no reopen/assign implicit. Perbarui US-11, UI/wire API, T-05. |
| F-08 | P05 US-03 create menghasilkan New dan P04 lifecycle dimulai New; P10 l.16 201 New atau Manual Triage; A-OAS l.35–41/l.370–398 Ticket enum | **Kontrak receipt/state ambigu.** 201 dapat mewakili state awal atau conditional manual path. | Pilih contract. Usulan: create receipt konsisten menyimpan New/event waktu, manual state diamati via GET/event; jika ingin sync manual transition, intent/test eksplisit. Jangan infer enum sebagai lifecycle. |
| F-03/F-09 | P04 reviewer/PIC/lead l.13–17, l.33; P05 US-12 lead, P10 l.18–22 reviewer/lead reassign; P12 l.25 granted queue/triage & assigned mutations | **Perbedaan jangkauan role**, bisa disengaja tapi belum dicatat. | Role×action×scope menjelaskan siapa reassign; negative tests T-05/T-09/T-10; auditor agregat bukan tiket mentah atau aksi. |
| F-10 | P03 l.22 SLA kalender termasuk Waiting tanpa pause; P04 l.51–52 first Resolved hingga due; L §6 + pilot lokal M07 confirmed Close | **Konflik outcome resolusi**, ditambah kebijakan SLA incumbent belum dikonfirmasi. | Dua event bila perlu: first Resolved untuk SLA jika policy sah, confirmed Close untuk outcome bisnis; define reopen/overdue open/follow-up, jangan menyetarakan status dengan effort. |
| F-10/F-14 | P04 l.46–54 conditional routing accuracy/coverage; P11 l.26–32 conditional dan all eligible; P14 l.29–30 baseline before AI; L §6 pembanding cohort | **Ketajaman metodologis berbeda**, bukan konflik keras. | Denominator eksplisit; abaikan acceptance sebagai ground truth. Pre-register manual matched/randomized, low-volume, censoring dan blind adjudication. |
| F-02 | P08 l.38 finalize by lease/ticket/guide; P11 l.8,22,32–34 default disabled, stop, provider approval; P12 SEC-07/09 | **Kontrol belum terhubung ke commit/job policy.** | Prasyarat provider/model/tenant consent/enable saat dispatch dan finalize; in-flight revocation, minimal audit, bukti sintetis. |
| F-01/F-04 | P08 l.25,38 trust boundaries/job; P09 l.46–52 isolation/migration; P12 SEC-02/08/09; P17 l.20,24 recovery | **Dependensi lintas domain tidak lengkap.** RLS/audit/restore saling melengkapi tetapi role recovery dan job acquisition sempit belum menjadi AC. | Cross-plane matrix, audit consistency dan restore isolation; akses dibuka kembali hanya dengan evidence. |
| F-08/F-16 | P10 l.9–33/48–50 katalog & 24h candidate; A-OAS hanya 4 operations; P05 US-03/16; P14 T-03/10 | **Skema parsial secara eksplisit**, bukan versi penuh yang bertentangan. | Lengkapi contract slice in-scope, version, receipt/expiry/replay. Tidak perlu GA API untuk diskusi, tapi build perlu contract P0. |
| F-11/F-18 | A-RTM l.15/19; P14 T-13 & P15 S1/S5; P16 NX-006/018/017 | **Gate mismatch.** T-13 mencakup core flows+AT/mobile tetapi dipanggil saat baru shell S1; P07 lebih luas dari US-15. | Pecah shell checks vs E2E A11y/UX; core P0 sebelum trial, bukan klaim early. |
| F-07/F-11 | P16 NX-012→NX-019→NX-020→NX-022, NX-017 menunggu NX-016; P15 S5/S6; P03 l.34 | **Dependensi mengubah opsi menjadi blocker dan memundurkan instrumen.** | QA P0 tidak menunggu Telegram bila opsional; ukur minimum events sejak manual; baseline discovery terpisah dari instrumentasi trial. |
| F-12/F-15 | P04 NFR-03, P14 T-14, P17 §Operational objectives, P18 §Pilot entry, L §6 | **Candidate vs gate**. Angka contoh bukan hasil. | Lock profil/batas/targets melalui persetujuan, bukan meminjam angka ilustrasi; bukti per gate. |

## Crosswalk awal (bukan approval alih ID)

| Konsep | IDs pack yang harus dilacak | Padanan usulan L | Catatan |
|---|---|---|---|
| RBAC & identity | P04 FR-01, P12 SEC-01/03, P05 US-01/02/18, P14 T-01/02 | L FR-01 + SEC-01 | Auth, objek, dan revocation bukan satu uji; alias SEC-01 berbeda. |
| Intake / Telegram | P04 FR-02, P05 US-03/04, P12 SEC-05, P14 T-03/04 | L FR-02 web, FR-10 Telegram | Retain historis, pecah prioritas dan acceptance hanya setelah keputusan. |
| State/guide/decision | P04 FR-03/04/06, US-05/08–12/16/17, T-05/06/09/10 | L FR-03/04/06 | Reopen, role dan guide version perlu satu makna. |
| AI | P04 FR-05, NFR-06; P12 SEC-07; US-06/07/17; T-07/08/15 | L FR-05, AI-01–04 | Pipeline/eval/budget berbeda; ID tidak menyamakan AC atau bukti. |
| Privacy/recovery/observability | P04 NFR-01/02/05; P12 SEC-04/08–11; P14 T-12/14/16 | L SEC-01–03, NFR-01/02, FR-08 | P04 NFR-01 security bukan L NFR-01 reliability; P12 SEC-02 tenancy bukan L SEC-02 privacy. Trace per sub-control. |
| Product routes & usability | P04 FR-09/NFR-04, P03 BR-07, US-15, T-13, NX-006/018 | L FR-01/09/NFR-04 | Pisah akses privat, marketing P1 dan A11y alur inti. |
| Outcome | BR-02/04/06, FR-07, US-12/13, T-11/17, NX-017/022/023 | L FR-07, PIL-01/02 + M01–M13 | Selaraskan interval/follow-up, eligibility/label dan cost. |

Perubahan normatif menulis alasan, versi/ID, owner/approvers, impacted requirements/story/task/test/security/contract doc, tanggal berlaku dan status bukti. Tidak ada source yang disunting dalam review ini.
