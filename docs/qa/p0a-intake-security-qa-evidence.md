# P0A | Rencana bukti Security dan QA untuk intake

**19 Desember 2026 · Usulan untuk G2, belum diuji.** Hanya satu antrean sintetis di workspace A; workspace B untuk kontrol negatif. Handoff ini menutup penyusunan skenario, bukan persetujuan Security/QA, hasil runtime, perubahan workbook, atau izin merge.

## Cara membedakan hasil transaksi

| Kesimpulan | Bukti minimum yang diusulkan | Tindakan User |
| --- | --- | --- |
| **Tiket terbentuk** | Receipt dari sumber primer yang mengikat transaksi, aktor, workspace, operasi dan intent yang sama; ID tiket dan waktu penerimaan asli konsisten dengan jejak commit. Tampilkan ke User hanya dengan izin terkini. | Tampilkan bukti asli, tanpa POST pengganti. |
| **Terbukti tidak terbentuk dan tidak bisa commit belakangan** | Catatan otoritatif dari sisi server menunjukkan intent berhenti tanpa commit, tidak ada efek bisnis terkait, dan masih ada jaminan bahwa eksekusi yang tertunda tidak bisa commit. Bukti harus berlaku bagi intent yang sama. Validasi lewat jalur Team Lead yang sudah berizin; jangan menambah hak atau endpoint dari dokumen ini. | Setelah jendela habis, User boleh memutuskan membuat laporan baru secara manual. |
| **Belum terkonfirmasi** | Timeout, 404, audit tidak lengkap, read yang belum sinkron, atau jejak sudah terhapus. Ketiadaan baris saja tidak membuktikan permintaan lama tidak akan commit. | Tetap belum terkonfirmasi. Jangan kirim ulang atau membuat pengganti otomatis; bila tidak ada bukti cukup, jangan rekomendasikan pengganti manual. |

Jangan memperpanjang retensi 7 hari demi memastikan semua kasus dapat diselesaikan. Jika mekanisme yang disetujui tidak bisa membuktikan hasil secara aman, status memang tetap belum pasti. Persetujuan status expiry `410` atau kode aplikasi baru tidak diasumsikan.

## Matriks pengujian kandidat

Jalankan pada satu build yang sama dengan aktor sintetis terisolasi dan waktu basis data uji yang dikendalikan. ID `SQ-*` di sini hanyalah label skenario QA, bukan AC/ID workbook baru.

| ID | Penahan | Skenario | Hasil yang harus dibuktikan |
| --- | --- | --- | --- |
| SQ-01 | W-01 | Intent tercatat sebelum transaksi tiket selesai | Awal jendela dicatat tepat saat registrasi durabel pertama; waktu penerimaan dan commit punya arti terpisah. Belum ada bukti sukses sebelum commit. |
| SQ-02 | W-01 | Cek/replay sah pada T+24 jam−1 ms, T+24 jam, dan sesudahnya | Sebelum batas dapat membaca receipt sesuai izin; pada dan setelah batas jendela tidak berlaku. Cek atau retry tidak menggeser timestamp. Titik batas persis ini kandidat teknis untuk konfirmasi. |
| SQ-03 | W-02 | Respons hilang setelah commit | Satu cek otomatis yang diizinkan menemukan receipt asli, ID/waktu tetap, tidak ada POST otomatis. Satu tiket dan satu bundel efek bisnis. |
| SQ-04 | W-02 | Hasil 404 generik; eksekusi lama belum berakhir | Status tetap tidak pasti; tidak ada izin pengiriman pengganti. |
| SQ-05 | W-02 | Intent lama terbukti berakhir tanpa commit, termasuk tidak bisa menyelesaikan belakangan | Tidak ada efek bisnis dari intent lama. Hanya User yang eksplisit memilih dapat memulai laporan baru setelah verifikasi Team Lead berizin. |
| SQ-06 | W-02 | Jejak yang diperlukan sudah terhapus sesuai retensi | Tidak menganggap purge sebagai bukti tidak commit; tidak membuka pengganti dan tidak memulihkan hak atau data. |
| SQ-07 | W-03 | User yang sah di A vs akun lain di A dan akun B; periksa setelah hak dicabut | Hanya akses yang masih sah dan terikat intent memberikan bukti; hasil untuk syarat tidak terlihat tetap generik tanpa detail tiket/receipt. Tidak ada mutasi akibat cek. |
| SQ-08 | W-03 | Login ulang ke akun/workspace asal vs akun/workspace berbeda | Korelasi intent hanya pulih pada konteks asal bila izin masih berlaku; state privat tidak tampak di konteks baru dan tidak ada POST otomatis. |
| SQ-09 | W-03 | Simpan pertama, replay identik dan replay dengan isi berbeda | Awal dan replay sah mengembalikan 201 dengan receipt yang sama; cek sah 200; konflik isi 409 tanpa efek kedua. |
| SQ-10 | W-03 | Respons hasil commit tidak pasti, format respons rusak atau receipt tidak cocok | Jangan tampilkan sukses. Pertahankan kunci lama; jika masih berizin dan dalam jendela, lakukan satu cek otomatis tanpa pengiriman ulang. |
| SQ-11 | W-03 | Validasi judul/deskripsi pada 120/121 dan 2.000/2.001, spasi saja, bentuk rusak, dan prioritas di luar enum | FE/BE konsisten dengan aturan karakter yang disepakati. Kesalahan per kolom hanya mengirim kode aman; format rusak umum dan 422 di luar pengecualian tetap. |
| SQ-12 | W-01/W-03 | Transaksi sengaja gagal pada fixture audit atau receipt | Tidak ada sukses palsu, state parsial atau efek ganda. Buktikan dengan sumber primer dan hasil publik, bukan log saja. |

## Bukti dan keputusan review

- **Jejak ke BA:** gunakan [matriks P0A](p0a-traceability.md) untuk `AC-03.07` dan keluarga `AC-20.01`–`AC-20.07` pada `BE-S1-03/04` dan `FE-S1-03` sesuai scope. Bukti receipt assignment `AC-20.06` tetap menunggu jalur assignment; tidak boleh diluluskan oleh intake.
- **Bukti per skenario:** commit/build, ID fixture tersamarkan, peran/izin, timestamp dan urutan uji, respons yang disaring, serta jumlah perubahan tiket/event/audit/receipt yang relevan. Jangan simpan kunci idempotensi mentah, isi laporan, cookie, atau token. Hasil teknis tidak mengubah status UAT tanpa eksekusi yang sah.
- **Syarat G2:** FE/BE mengunci semantik waktu, respons dan otorisasi; Security/Data meninjau hasil ambigu, privasi, retensi dan bukti non-commit; QA menyetujui matriks dan pemetaan AC. G2 mengesahkan *rencana dan desain yang bisa diuji*, bukan menyatakan tes runtime lulus. Bukti runtime menyusul saat build sintetis yang sah tersedia.
- **Hard stop:** hentikan jalur terdampak jika bukti lintas workspace tampil, hak yang dicabut masih berlaku, hasil dilabeli sukses tanpa commit yang terkonfirmasi, atau mutasi kedua terjadi untuk intent lama. Pertahankan hasil sebagai terblokir sampai diperbaiki dan diuji ulang.

[Review FE/BE](../task-breakdown/tl-s1-01-intake-fe-be-review.md) · [Keputusan intake](../decisions/2026-12-19-p0a-intake-replay-and-recovery.md) · [Security](../technical-specs/07-security.md) · [G2/G3](../deployment-plan/02-release-gates-rollback.md)
