# P0A | Rekomendasi untuk persetujuan John

> **Status:** sebagian disetujui oleh John untuk desain satu antrean privat sintetis. Bagian yang disetujui: [Return](2026-12-17-q09-p0a-return.md), [cek receipt sebelum kirim ulang](2026-12-17-q04-p0a-receipt-first.md), serta [teks sintetis dan grant terpisah](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md). Detail lain pada tabel tetap usulan. Persetujuan ini tidak mengizinkan implementasi alur bisnis, penggunaan data nyata atau pilot, dan tidak menutup G1/G2/G3.

**Pembaruan uji lokal:** pilihan PostgreSQL, OIDC, sesi, undangan, jendela receipt dan retensi sintetis tercatat dalam [keputusan 18 Desember 2026](2026-12-18-p0a-local-foundation-decisions.md). Tabel di bawah mempertahankan usulan awal; detail yang belum dipilih masih terbuka.

## Keputusan yang tetap berlaku

- [Q-02](2026-12-17-q02-p0a-source-of-truth.md): NEXORA mencatat status dan penugasan hanya untuk satu antrean uji. ITSM operasional tidak diubah atau disinkronkan.
- [Q-01](2026-12-17-q01-p0a-manual-triage.md) dan [Q-06](2026-12-17-q06-p0a-manual-assignment.md): tiket diterima sebagai `New`, peninjau berwenang memulai triase secara manual, dan penugasan memerlukan izin terpisah. Bila tidak ada PIC yang layak, tiket tetap tanpa PIC untuk tinjauan Team Lead, tanpa akses atau mutasi baru.
- [Q-03](2026-12-17-q03-p0a-team-lead-verification.md): Team Lead yang juga PIC boleh memverifikasi dan menutup hasilnya sendiri bila grant verifikasi pada antrean itu aktif dan bukti/versi sah. PIC-only tetap ditolak, aktor dan dasar izin tetap tercatat. Tidak wajib menambah verifikator kedua atau form alasan baru.

## Usulan awal dan rincian yang masih terbuka

| Butir | Arah yang direkomendasikan dan contoh | Trade-off dan keputusan lanjutan |
| --- | --- | --- |
| **1. Q-09 · Return** | Minta alasan dan periksa kelayakan PIC saat menyimpan. Bila PIC masih sah, pertahankan orang yang sama dan kembalikan tiket ke `In Progress`. Jika grant PIC sudah dicabut, kembali ke `Manual Triage` tanpa penugasan aktif; penugasan baru adalah keputusan terpisah. Pertahankan histori, bukti lama dan waktu pertama. Contoh: permintaan perbaikan bukti kembali ke PIC lama bila ia masih berhak melihat tiket. | Dua cabang perlu diuji; lebih sedikit pengulangan triase dibanding selalu mengosongkan PIC. PO/Ops dan BA mengesahkan perilaku AC-11.02/.03; Tech/QA menyelesaikan guard commit dan pemetaan UI/API. |
| **2. Q-04 · Hasil kirim belum pasti** | Cari receipt dulu dengan identitas dan izin yang masih sah, pada intent yang sama (aktor, tenant, operasi, objek, kunci dan payload). Jika belum ada bukti, jangan tampilkan sukses. Retry harus eksplisit dan identik dalam jendela yang nanti disetujui. Setelah kedaluwarsa, tahan intent untuk rekonsiliasi berizin; jangan buat kunci baru otomatis. Contoh: koneksi putus setelah menetapkan PIC; receipt lama membuktikan commit tanpa membuat assignment kedua. `404` saja tidak membuktikan bahwa commit tidak terjadi. | Ada pekerjaan manual saat status lama tidak dapat dipastikan; jendela terlalu pendek menambah beban, terlalu panjang menambah retensi. Tech/Ops/Privacy/BA menetapkan jendela, retensi, kode hasil dan pemilik rekonsiliasi; tidak menetapkan angka dari contoh. Acuan AC-03.07, AC-20.01–.07. |
| **3. Q-05 · Data dan bukti minimum** | Gunakan judul dan deskripsi teks; prioritas opsional sesuai BA. Bukti pekerjaan berupa ringkasan teks yang diizinkan. Tanpa lampiran, secret, atau fetch tautan. Contoh: catat “perubahan diverifikasi pada fixture A” tanpa menyimpan berkas asli. | Bukti visual/berkas belum bisa dinilai di P0A. PO/Ops/Privacy dan BA menentukan batas panjang, enum prioritas, kelas data, retensi, penghapusan dan pesan validasi. Acuan AC-03.02/.03/.08, AC-10.05/.06/.08, SEC-06/09. |
| **4. Sisa Q-06 dan Q-08 · Akses dan kontrak** | Mulai dari tidak ada akses, grant eksplisit per tindakan pada tenant/tiket/antrean yang sah, revalidasi saat commit. Uji kontrol A/B hanya dengan fixture. FE/BE menyepakati kontrak bertipe untuk status, izin, versi, error dan bukti transaksi; tutup kontradiksi sebelum wiring. Contoh: peninjau dapat mulai triase tetapi belum bisa menetapkan PIC; UI tidak menawarkan aksi, backend tetap menolak. | Provisioning menambah pekerjaan operasional; tenant dan actor leakage lebih berisiko daripada meminta grant eksplisit. PO/Ops/Security menentukan matriks, undangan, MFA, revoke dan provider. Tech/QA/Privacy menentukan isolasi penyimpanan, uji kontrak, migrasi dan pemulihan; jangan pilih vendor atau menyatakan OpenAPI saat ini sudah disetujui. |

## Urutan pembuktian

1. Review arah di atas dan catat pilihan; perbarui spesifikasi, draft skenario QA, dan kontrak hanya sesuai keputusan yang disetujui.
2. Pisahkan [G1/G2/G3](../deployment-plan/02-release-gates-rollback.md): PO/BA menyepakati lingkup dan oracle alur; Tech/Security/QA menyepakati data, identitas, kontrak, rollback dan bukti; baru kemudian demo sintetis untuk memeriksa alur dan penolakan. Persetujuan arah ini bukan pengganti persetujuan formal atau hasil UAT.
3. Di luar tahap ini: AI/P0B, evaluasi/pilot P0V, Telegram dan marketing, transfer lintas tim, akses HOD, data pelanggan dan deployment. Metrik/policy angka, target performa/retensi, RTO/RPO serta akses vendor tidak ditutup oleh usulan ini.

[Grooming](2026-12-17-grooming-p0a.md) · [PRD](../business/prd.md) · [Kontrak tiket](../api-specs/04-tickets.md) · [Rencana Sprint 01](../task-breakdown/sprint-1.md).
