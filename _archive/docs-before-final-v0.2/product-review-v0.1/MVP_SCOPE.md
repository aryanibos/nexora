# NEXORA · MVP Scope

**Status:** usulan yang perlu keputusan PO. S = `NEXORA_Product_Documentation_v0.1.docx`. Definisi P0/P1/P2 pada S §04 hlm.5 belum final, dan review mengubah batas **Telegram** serta **website marketing**. Prioritas bukan persetujuan atau tanggal delivery.

## P0: Buktikan satu alur intake sampai keputusan yang terukur

**Hipotesis MVP:** pada satu queue yang siap, menampilkan saran assignment yang dapat ditelusuri mempercepat penugasan pertama dengan kualitas, biaya dan kontrol yang memenuhi batas yang ditentukan dari baseline. MVP bukan general-purpose platform. Pilot selalu memiliki manual path yang dapat dipakai penuh.

| Slice | Kemampuan minimum | Dependensi / hasil keluar |
|---|---|---|
| Foundation privat | Identitas dan membership terverifikasi, scope satu organisasi untuk pengguna pilot; dua tenant sintetis pada uji, role minimal dan audit. | D04/D06/D08/D12; FR-01, FR-08, SEC-01–03. Akses tanpa izin ditolak di seluruh jalur yang aktif; sign-in internal disahkan. |
| E2E manual | Inbox via input web, ringkasan/bukti minim, dedup retry, panduan routing, reviewer memilih tujuan, PIC mengerjakan/wait/resolve, verifikator close/reopen. | D02/D06; FR-02–04, FR-06. Status dan alasan dapat diaudit; operasi tanpa AI juga memenuhi alur. |
| Saran yang tidak berwenang | Validasi keluaran dan alasan/rule version, manual fallback/abstain, human accept/correct/reject, rate/cost cap, riwayat dan kill switch. | D07/D09/D11/D12; FR-05/06, AI-01–04. Offline/terisolasi lebih dulu; model tidak mengeksekusi atau menugaskan. |
| Pilot dan safety | Agregat minimal, audit, data lifecycle, backup/recovery, monitoring, aksesibilitas flow, laporan tentang waktu, kualitas, cost dan keterbatasan. | D03/D04/D08/D09/D12; FR-07/08, NFR-01–04, PIL-01/02. Baseline sebanding, threshold disepakati, role penanggung jawab dan aturan stop. |

**Minimum journey:** login/undangan → intake web privat → Inbox New → review panduan dan saran (atau manual) → reviewer mengonfirmasi queue/PIC → PIC update status/wait/resolve → lead menutup atau reopen → hitung event dibanding baseline. Manual control memakai aturan manusia dan flow yang sama tanpa melihat saran AI. Use case advisory dapat berupa data sintetis untuk pembelajaran; tidak menjadi eksekusi mitigasi.

**MVP sempit secara operasional:** satu queue tim produk/Infra yang dipilih setelah observasi, daftar kategori/queue dan SLA pilot eksplisit (atau N/A), SOP tidak berubah tanpa keputusan, tidak ada “full admin suite”. Tentukan metode identitas yang memenuhi kebijakan, review jalur data, tooling dan kapasitas sebelum data riil. Jangan menjadikan generalisasi lintas tenant/departemen sebagai klaim pilot.

## P1: Ajukan hanya jika ada alasan

- **FR-09:** situs marketing dan CTA Sign In; perlu positioning dan batas publik/privat yang disetujui. Portal Sign In privat P0 tetap terpisah.
- **FR-10:** Telegram intake setelah manfaat channel dan representativitas terbukti, izin organisasi, aturan data, hak bot, retry/dedup dan revokasi diuji. Jika intake web membuat pilot tidak valid, bandingkan cohort lain atau bawa revisi P0 kembali ke PO; tidak otomatis mengaktifkan bot.
- Setelah bukti pilot: eksplorasi SOP recommendation, deteksi pola sederhana, inventaris aset dan validasi advisory/CVE sebagai fitur baca/penilaian yang terpisah, bukan aksi production. Masing-masing perlu discovery dan kontrol privacy baru sebelum menjadi requirement.

## P2 dan non-goals

**P2 kandidat:** visual workflow builder, process mining lanjutan, SSO enterprise luas, billing, mobile, marketplace, dan onboarding tenant umum. Jika kebijakan identitas pilot mewajibkan IdP tertentu, requirement keamanan tidak boleh ditunda: PO dan Security memutuskan revisi scope atau cohort berbeda.

**Di luar:** auto-routing final, penugasan/remediasi otomatis, perubahan infrastruktur/production, ingestion publik atau massal IDE/Telegram, import riwayat sensitif, lampiran mentah, dashboard lintas tenant, inventory/knowledge/policy platform lengkap, pengganti ITSM wajib, klaim atau tracking ROI tanpa bukti, serta komitmen stack/timeline/harga. Integrasi produksi bukan bagian dari persetujuan dokumen.

**Kontrol scope:** perubahan yang menggeser data, tenant, otorisasi, potensi blast radius, biaya atau populasi pilot membutuhkan keputusan PO dan kontrol terkait, versi PRD/matriks baru, uji kembali guardrail dan revisi protokol sebelum melihat hasil. Lihat [keputusan](OPEN_QUESTIONS_FOR_PRODUCT_OWNER.md), [pilot](PILOT_AND_SUCCESS_METRICS.md) dan [PRD](MASTER_PRD_v0.1.md).
