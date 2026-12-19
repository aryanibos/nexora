# TL-S1-03 | Lembar pengumpulan bukti kontrol P0A

**Template saja · Tertahan · Semua hasil belum dijalankan.** Jangan isi hasil sebelum build demo `TL-S1-02` tersedia dan dependensi `FE-S1-09` sampai `FE-S1-13` selesai. Terapkan hanya pada lingkungan sintetis yang diotorisasi. Lihat [rencana kartu](../task-breakdown/tl-s1-03-p0a-control-evidence-plan.md).

## 1. Identitas satu kali per rangkaian

| Input wajib | Nilai |
| --- | --- |
| Rujukan izin eksekusi, review desain, dan build demo | — |
| SHA commit dan digest build, kontrak, migrasi, fixture | — |
| Lingkungan, versi tooling, browser/AT, waktu UTC | — |
| Pemilik tiap kontrol dan peninjau yang berwenang | — |
| Rujukan ambang kapasitas, RTO/RPO dan batas berhenti yang disetujui | — |
| Rujukan kebijakan retensi/reset dan izin pemulihan | — |

Jangan menggabungkan bukti dari versi build berbeda menjadi satu hasil. Ulangi kontrol yang terdampak saat build, kontrak, fixture, atau infrastruktur uji berubah.

## 2. Baris bukti yang harus dapat diperiksa ulang

| Label | Kontrol / QA | Bukti yang dicatat | Pemeriksa | Hasil |
| --- | --- | --- | --- | --- |
| CE-01 | Audit dan isolasi · T-02/T-12 | Hitungan state, event, audit, receipt dan akses yang diizinkan; pembanding sebelum/sesudah serta workspace sintetis A/B. | QA/Security | Belum dijalankan |
| CE-02 | Retensi dan reset · T-19 | Waktu cutoff; bandingkan jendela intent 24 jam dan batas 7 hari data sintetis. Catat bahwa reset/purge tidak memberi hak atau menghidupkan kembali intent lama. | Privacy/QA/SRE | Belum dijalankan |
| CE-03 | Restore dan rollback · T-16 | Rujukan snapshot; waktu mulai, waktu layanan diverifikasi pulih, transaksi terakhir sebelum insiden, transaksi terakhir yang pulih **secara konsisten**, dan hasil rekonsiliasi ID/jejak sintetis. | SRE/Tech/QA | Belum dijalankan |
| CE-04 | Kapasitas · T-14 | Profil beban dan batas yang disahkan; ukuran fixture, durasi, jumlah request, throughput, p95, error dan saturasi. Catat warm-up terpisah dari jendela ukur. | QA/SRE | Belum dijalankan |
| CE-05 | Aksesibilitas/provenance · T-13/T-20 | Viewport, zoom, keyboard/AT, hasil aktual dan defect; versi/digest artefak, sumber build dan rujukan check. | UX QA/Tech/Security | Belum dijalankan |
| CE-06 | Pause dan restart | Waktu masalah, kontrol yang memicu stop, permukaan yang dihentikan, hasil perbaikan/tes ulang, dan penanggung jawab yang mengizinkan restart. | SRE/Security/Tech | Belum dijalankan |

## 3. Cara menilai pemulihan dan kapasitas

- **Durasi pemulihan aktual:** dari titik mulai insiden uji yang disepakati sampai layanan dinyatakan pulih **setelah** verifikasi integritas dan kontrol. Waktu proses hidup saja tidak cukup.
- **Kehilangan data aktual:** selisih antara titik potong data sebelum insiden dan titik pemulihan konsisten terakhir yang dibuktikan pada sumber primer. Catat juga jumlah transaksi yang tidak kembali. Jika titik potong atau integritas tidak terbukti, hasilnya **Tidak dapat dinilai**, bukan nol.
- **Kapasitas:** laporkan throughput sebagai request selesai per detik pada jendela pengukuran yang ditentukan. Catat penyebut dan aturan untuk error/timeout, serta jumlah sampel p95. Bandingkan hanya dengan profil dan ambang yang sudah disetujui, bukan angka dari laptop atau loopback lain.
- **Keputusan:** pilih `Tertahan` jika izin, dependency, ambang atau bukti kurang; `Perlu revisi` jika kontrol gagal; `Siap ditinjau` jika rujukan dan hasil lengkap. Template tidak memberi status lulus G3. Hentikan uji pada dugaan akses tak sah, integritas rusak, atau jejak audit tidak dapat dipercaya.

**Catatan per hasil:** waktu UTC · build/digest · label CE/AC/T · fixture disamarkan · hasil terukur · ambang dan rujukan · status · bukti yang disaring · defect · pemeriksa. Jangan masukkan kunci, token, data pelanggan, detail akun, isi laporan, atau log mentah.

Pemetaan AC tetap mengikuti [kartu Sprint 1](../task-breakdown/sprint-1.md) dan [RTM](requirements-traceability.md). Label CE bukan AC baru. [Strategi QA](strategy.md) · [Gate rilis](../deployment-plan/02-release-gates-rollback.md)
