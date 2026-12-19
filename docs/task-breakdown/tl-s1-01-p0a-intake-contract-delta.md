# TL-S1-01 | Delta kontrak intake yang diusulkan

**Status: kandidat teknis untuk review FE/BE, bukan schema resmi.** [Paket review](tl-s1-01-p0a-review.md) memisahkan keputusan John, usulan implementasi dan persetujuan G2. [Matriks respons](../decisions/2026-12-18-p0a-intake-response-matrix.md) tetap sumber keputusan perilaku. [OpenAPI yang dibandingkan](../api-specs/openapi-p0.yaml) tidak diubah.

| Area | Kandidat untuk review | Batas keputusan |
| --- | --- | --- |
| Receipt `201` / `200` | Pertahankan `TicketCreateReceipt` untuk POST. Untuk GET, pertimbangkan varian khusus operasi create yang menyertakan bukti awal bertipe, tetap menyimpan metadata lookup, memakai pembeda operasi yang jelas, dan tidak mengubah representasi operasi lain. Jangan menambah field ke schema dasar yang sudah tertutup. | Bentuk JSON final dan cara pembedaan varian belum disahkan. Layar tidak menebak `received_at` dari `committed_at` atau `New` dari status live. |
| Nomor vs ID tiket | OpenAPI hanya punya `ticket_id` (UUID), bukan `ticket_number`. Rekomendasi untuk irisan lokal: tampilkan **ID tiket** yang sama pada kedua alur dan jangan menambah nomor bisnis tanpa kebutuhan BA. Jika BA memang memerlukan nomor mudah dibaca, sepakati field stabil yang eksplisit dan kembalikan pada keduanya. | Butuh konfirmasi BA/PO pada makna label, bukan persetujuan penambahan kolom. |
| `400` khusus POST intake | Varian error khusus judul/deskripsi, mempertahankan `code`, `message`, `request_id` dan daftar field/kode kesalahan yang diizinkan. Jangan echo nilai masukan. FE memetakan field ke pesan dan fokus. Error format rusak tetap generik; operasi lain dan semantik `422` di luar pengecualian intake tidak berubah. | Nama field/type error, trim dan aturan hitung karakter perlu disepakati. Uji 120/121 dan 2.000/2.001 termasuk karakter multibyte sesuai aturan yang disetujui. |
| Izin dan status error | Bedakan sesi tidak sah (`401`), aksi tidak berizin dalam workspace yang sah (`403`), dan receipt yang tidak boleh diketahui atau belum terlihat (`404` umum). Jangan gunakan konflik payload atau informasi kedaluwarsa untuk mengungkap receipt di luar scope. `409` kunci sama/isi berbeda tidak mengubah data. | Setujui prioritas guard ketika beberapa penolakan berlaku dan kode aplikasi yang stabil. GET hanya membaca, berikat aktor/workspace/operasi/kunci serta izin terkini. |
| Jendela dan replay | Gunakan waktu server yang tepercaya, bukan jam browser, untuk batas 24 jam. Definisikan timestamp awal, batas tepatnya, perilaku ketika POST pertama tidak pernah diterima, dan cara mencegah request lama memulai efek baru setelah metadata historis tidak ada. Receipt dan efek awal tidak berubah saat replay sah; tidak ada replay otomatis. | [Pilihan perilaku 19 Des](../decisions/2026-12-19-p0a-intake-replay-and-recovery.md) mengunci awal 24 jam, replay 201 dan langkah 503. Detail `410/429`, kode aplikasi 503, korelasi re-login dan retensi penanda masih terbuka. Jangan memperpanjang retensi data sintetis 7 hari tanpa persetujuan. |

## Hasil review independen Astra | 18 Desember 2026

Review read-only selesai melalui Codex native dengan **GPT-6.3 Astra, Ultra**, exit 0. Hasilnya rekomendasi teknis, bukan persetujuan FE/BE, BA/PO, Security atau QA.

- **Receipt:** usulkan `oneOf` khusus pada respons GET: varian intake dibedakan dengan `operation_id: const createTicket`, lengkap dengan bukti awal dan metadata lookup. Varian generik pada GET perlu mengecualikan operasi create agar keduanya tidak tumpang tindih; schema bersama dan operasi lain tetap.
- **Error:** usulkan bentuk generik dan bentuk `field_errors` yang dapat dibedakan pada POST intake. Untuk lingkup ini batasi field pada judul/deskripsi dan alasan pada kode aman yang disepakati, misalnya `required` atau `too_long`. Jangan kirim nilai yang ditolak.
- **Replay dan waktu:** Astra memilih kembalikan `201` asli untuk replay POST identik yang masih berizin, tanpa efek kedua; pilihan alternatif `200` baru memerlukan respons tersendiri dalam kontrak. GET lookup tetap `200` sesuai keputusan John. Astra merekomendasikan jendela mulai dari registrasi intent pertama yang durabel, tidak diperbarui oleh retry, dan penolakan intent kedaluwarsa tetap efektif setelah receipt dihapus. Desain registrasi dan mekanisme penolakan harus diuji tanpa memperpanjang retensi diam-diam.
- **Dua temuan tambahan:** deskripsi POST lama masih menyebut status AI meski P0A manual-only. Schema `Ticket.required` juga belum mewajibkan `description` walau alur yang disepakati menampilkan deskripsi di detail berizin. Selaraskan lingkup deskripsi API dan tetapkan jaminan field rincian yang benar-benar dibutuhkan FE sebelum kontrak dikunci.

**Keputusan John, 18 Desember 2026 (16.42 WIB):** bukti penerimaan uji P0A menampilkan label **ID tiket** menggunakan `ticket_id` yang sudah ada (UUID), identik saat dibuat dan dicek. Tidak ada `ticket_number`, kolom, atau format nomor bisnis baru; keputusan kontrak lainnya dan G2 tetap terbuka.

**Preview cloud untuk review FE/BE:** [kontrak dua operasi dan verifikasinya](../api-specs/review/tl-s1-01/README.md) memperlihatkan kandidat receipt GET dan 400 khusus intake tanpa mengubah OpenAPI dasar. Penyelarasan schema dengan keputusan baru, bukti runtime, dan persetujuan G2 tetap terbuka.

## Handoff FE/BE

[Review bentuk respons dan tiga penahan sebelum wiring](tl-s1-01-intake-fe-be-review.md) menerjemahkan keputusan produk tanpa mengubah OpenAPI dasar maupun preview.

## Checklist review kontrak

- [ ] FE/BE membandingkan contoh sukses, validasi, sesi habis, scope berubah, 404 belum terkonfirmasi, dan konflik kunci.
- [ ] BE/QA membuktikan secara desain bahwa varian create tidak ambigu dengan varian lama dan skema error lain tetap sama. Tes fitur baru dijalankan saat tersedia pada lingkungan sintetis.
- [ ] Security/QA menyetujui penolakan yang tidak mengungkap keberadaan objek, batas waktu, pemulihan sesi, dan perlindungan scope.
- [ ] BA/PO memastikan label ID/nomor dan arti batas karakter. Jangan mengubah BA/OpenAPI atau membuka implementasi dari catatan ini.
