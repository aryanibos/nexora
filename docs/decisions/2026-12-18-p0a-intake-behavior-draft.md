# P0A | Draft perilaku intake dan receipt

| Catatan | Nilai |
| --- | --- |
| Tanggal | 18 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Aktif untuk perilaku layar intake uji lokal sintetis; bukan pengesahan kontrak API atau hasil UAT |
| Cakupan | Satu antrean uji lokal dengan data sintetis; `createTicket` dan `getMutationReceipt` |
| Alasan | Tidak mengklaim sukses saat hasil belum pasti, mencegah kirim ulang/duplikasi otomatis, mempertahankan isian dan fokus saat validasi gagal, serta tidak membawa data lintas akun/workspace |
| Alternatif ditolak | Kirim ulang otomatis setelah koneksi pulih; menampilkan nomor tiket atau tanda berhasil saat validasi gagal; menghapus isian saat validasi gagal; menampilkan isian atau receipt dari sesi/akun/workspace lain |
| Sumber | Tanya jawab John, 18 Desember 2026, 14.40–14.59 WIB |

Pilihan perilaku ini disetujui untuk uji lokal. Ini bukan pengesahan kontrak API atau hasil UAT.

| Situasi | Perilaku yang disepakati |
| --- | --- |
| Laporan berhasil disimpan | Setelah commit terkonfirmasi, tampilkan bukti penerimaan ringkas: nomor tiket, waktu diterima, dan status awal `New`. Judul, deskripsi, serta status terkini ada di detail tiket. Receipt awal tidak berubah ketika tiket beralih status. |
| Koneksi putus dan hasil kirim belum pasti | Setelah koneksi pulih, lakukan **satu** cek receipt otomatis yang hanya membaca, dengan identitas, workspace, izin, dan jendela lookup yang masih sah. Jika bukti ditemukan, tampilkan tiket yang sama. Jika belum, tampilkan “Pengiriman belum bisa dikonfirmasi” dan tombol **Cek lagi**. Tidak ada pengiriman ulang otomatis. |
| Judul atau deskripsi ditolak | Tampilkan pesan di kolom yang salah dan pindahkan fokus ke kolom salah pertama. Pertahankan isian selama User masih di formulir. Keputusan validasi tetap di backend. Jangan tampilkan nomor tiket atau tanda berhasil. |
| Sesi habis saat hasil belum pasti | Minta login lagi. Jika kembali dengan akun dan workspace yang sama dan izin masih sah, tawarkan **Cek bukti** untuk kiriman tadi selama jendela masih berlaku, bukan **Kirim ulang**. Jika akun atau workspace berubah, jangan tampilkan isian atau receipt dari sesi sebelumnya. |

**Batas yang tetap berlaku:** cek/rekonsiliasi menggunakan pengenal kiriman yang sama, bukan membuat intent baru otomatis. Receipt yang belum ditemukan bukan bukti bahwa penyimpanan gagal. Setelah jendela 24 jam berakhir, arahkan User ke daftar laporannya; Team Lead yang sudah berizin dapat membantu penelusuran tanpa mutasi. Ini tidak memperpanjang retensi data sintetis maksimal 7 hari.

**Pemeriksaan yang perlu dibuktikan nanti:** receipt awal tetap `New` sesudah triase; kehilangan respons setelah commit hanya memicu satu cek otomatis tanpa kirim ulang; penolakan validasi mempertahankan isian dan memindahkan fokus; login ulang hanya menawarkan pengecekan ke akun dan workspace asal dengan akses aktif. Skenario ini belum dijalankan.

**Pembaruan 15.11 WIB:** pilihan kode respons dan selisih terhadap OpenAPI tercatat di [matriks respons intake](2026-12-18-p0a-intake-response-matrix.md). Kontrak tetap belum disahkan.

**Pembaruan pilihan ID, 18 Desember 2026:** “nomor tiket” pada draft ini berarti tampilan **ID tiket** yang sudah ada (`ticket_id`) untuk uji P0A, sama pada bukti pembuatan dan pengecekan. Tidak menambah nomor bisnis.

**Pembaruan status:** pilihan kode HTTP dan bentuk respons dicatat di [matriks respons intake](2026-12-18-p0a-intake-response-matrix.md); skema final tetap belum disahkan.

**Belum diputuskan:** bentuk JSON final kontrak, cara browser mengenali koneksi pulih, cara memulihkan pengenal kiriman setelah login ulang tanpa membocorkan data lintas akun/workspace, dan mekanisme penyimpanan browser. BA, OpenAPI, kode, dan status UAT tidak berubah; `TL-S1-01` dalam review ([paket review](../task-breakdown/tl-s1-01-p0a-review.md)).

Acuan: [Keputusan pondasi uji lokal](2026-12-18-p0a-local-foundation-decisions.md), [Q-04](2026-12-17-q04-p0a-receipt-first.md), [kontrak tiket usulan](../api-specs/04-tickets.md), dan [Sprint 1](../task-breakdown/sprint-1.md).
