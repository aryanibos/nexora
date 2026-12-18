# P0A | Matriks respons intake dan review OpenAPI

| Catatan | Nilai |
| --- | --- |
| Tanggal | 18 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Aktif untuk pilihan desain respons uji lokal sintetis; Sebagian: skema final dan OpenAPI belum disahkan |
| Cakupan | `createTicket` dan `getMutationReceipt`; perbandingan dengan OpenAPI usulan |
| Alasan | Satu respons cek dengan bukti intake yang sama (tanpa panggilan kedua), validasi per kolom agar fokus ke kolom salah pertama, penolakan seragam agar tidak mengungkap keberadaan objek/receipt di luar scope, dan 409 tanpa efek untuk kunci sama/isi berbeda |
| Alternatif ditolak | Membaca detail tiket sebagai panggilan kedua untuk receipt; menyamakan `committed_at` dengan waktu penerimaan atau memakai status live sebagai status awal; 422 umum tanpa detail kolom untuk penolakan judul/deskripsi; respons berbeda yang membuka keberadaan receipt lintas scope |
| Sumber | Tanya jawab John, 18 Desember 2026, 15.01–15.11 WIB; ringkasan review 15.20–15.21 WIB |

Pilihan desain respons disepakati untuk uji lokal sintetis. Perbandingan dokumen ini bukan persetujuan kontrak atau bukti runtime; OpenAPI tetap usulan.

**Pembaruan 19 Desember:** [empat pilihan replay, waktu, expiry, dan 503](2026-12-19-p0a-intake-replay-and-recovery.md) melengkapi keputusan awal di bawah.

**Cakupan:** `createTicket` (`POST /orgs/{orgId}/tickets`) dan `getMutationReceipt` (`GET /orgs/{orgId}/mutation-receipt`). [OpenAPI P0](../api-specs/openapi-p0.yaml) memakai prefix `/api/v1`. [Draft perilaku intake](2026-12-18-p0a-intake-behavior-draft.md) tetap acuan perilaku layar.

| Kasus | Pilihan desain | Temuan di OpenAPI saat dicek |
| --- | --- | --- |
| Tiket baru commit | **201** dengan bukti penerimaan: nomor tiket, waktu diterima, status awal `New`. Tampilkan setelah commit. | **Selaras untuk create.** `TicketCreateReceipt` mensyaratkan `ticket_id`, `received_at`, dan `initial_state: new`, selain metadata receipt. |
| Cek bukti menemukan tiket | **200** dengan bukti ringkas yang sama bagi User; cek tidak membuat tiket baru. | **Bentuk berbeda.** GET memakai `MutationReceipt`: `resource_id` opsional, ada `committed_at`, tidak menjamin `ticket_id`, `received_at` atau `initial_state`. Jangan menganggap `committed_at` dan waktu penerimaan selalu sama tanpa keputusan kontrak. |
| Judul/deskripsi tidak valid | **400** dengan detail per kolom, tanpa mengulang isi laporan. Form mempertahankan isian dan fokus ke kolom salah pertama. | **Beda semantik dan schema.** `Error400` kini berarti malformed request, `Error422` meliputi batas kolom/domain. Keduanya memakai `Error` tertutup yang hanya menyediakan `code`, `message`, `request_id`; belum ada struktur kesalahan per kolom. |
| Sesi tidak sah | **401**: login ulang. Setelah identitas, workspace, dan izin cocok, tawarkan **Cek bukti** bila masih dalam jendela. Jangan kirim ulang otomatis. | **Kode selaras.** `Error401` berarti no valid session. Langkah sesudah login berasal dari draft perilaku, bukan schema respons. |
| Sesi sah, aksi tidak diizinkan | **403** umum untuk izin aksi di workspace yang sah, tanpa mengarahkan ke login berulang atau membuka keberadaan bukti. | **Kode selaras.** `Error403` juga mencakup CSRF; pembedaan perilaku dan prioritas 403/404 harus eksplisit. |
| Bukti tidak ditemukan atau tak boleh terlihat | **404** umum. Bukan bukti tidak commit; selama masih dalam jendela, tampilkan status belum pasti dan **Cek lagi**. | **Kode dan arti selaras.** Deskripsi operasi menyebut 404 tidak membuktikan tidak commit, dan `Error404` menggabungkan tidak terlihat, tidak ditemukan, atau belum terkonfirmasi. Keseragaman respons lintas scope masih perlu spesifikasi dan bukti. |
| Kunci sama, isi berbeda | **409**, tanpa mengubah tiket lama atau membuat yang baru. Arahkan ke **Cek bukti**. Jika replay sah dengan isi sama dan sudah commit, tampilkan bukti yang sama. | **Kode 409 tersedia.** `Error409` juga meliputi konflik state/versi/generation; kode aplikasi khusus perlu disepakati. `createTicket` belum mendeklarasikan varian replay eksplisit selain 201 untuk sukses; status replay belum diputuskan dalam putaran ini. |

## Ringkasan untuk review FE/BE | 15.20–15.21 WIB

**Dua keputusan desain terakhir John (uji lokal sintetis):**

1. **Satu cek, bukti intake yang sama.** Untuk kiriman laporan, respons sukses dari endpoint cek yang sudah ada harus menyediakan nomor tiket, waktu penerimaan asli, dan status awal `New` dalam satu respons. FE tidak perlu membaca detail tiket sebagai panggilan kedua atau memakai status terkininya sebagai status awal. Bentuk receipt untuk operasi lain tetap.
2. **400 per kolom khusus intake.** Judul dan deskripsi yang ditolak saat membuat laporan mengembalikan `400` dengan detail kolom yang aman, tanpa mengulang nilai yang dikirim. Permintaan yang formatnya rusak tetap mendapat `400` umum. Kontrak `422` untuk kasus lain tidak diubah.

**Fokus review:** BE mengusulkan bentuk respons khusus intake yang menjaga kompatibilitas operasi lain; FE memeriksa pemetaan receipt dan kesalahan per kolom, serta tidak membuat pengiriman ulang otomatis. Buktikan nanti bahwa hasil cek masih menampilkan `New` setelah tiket ditriase, dan bahwa masukan judul/deskripsi invalid tidak membuat tiket. Kasus format rusak dan receipt operasi lain harus tetap sesuai kontraknya.

Tanya jawab desain intake selesai. Perbandingan OpenAPI dan rincian teknis di bawah masih bahan review, bukan persetujuan untuk mengubah schema, mulai coding, atau menutup `TL-S1-01`.

## Yang perlu disepakati sebelum FE/BE mengunci kontrak

1. Bagaimana GET untuk operasi create menjamin bukti dengan tiga informasi yang sama, tanpa mengubah kontrak receipt operasi lain secara tidak sengaja.
2. Skema detail validasi per kolom pada 400 khusus intake dan batas penggunaan 422 yang sekarang dideklarasikan. `TicketCreate` saat ini hanya punya `minLength: 1`; batas lokal 120/2.000 dan cara menghitungnya belum masuk schema.
3. Prioritas pemetaan 401/403/404 dan bentuk 404 yang konsisten. Pertahankan akses berdasarkan aktor, workspace, operasi dan izin saat ini; jangan bocorkan data di luar scope.
4. Pemetaan teknis keputusan replay/24 jam/503 pada pembaruan 19 Desember; kode aplikasi untuk konflik payload, perilaku 410/429 dan bentuk respons setelah kedaluwarsa. Timeout/hasil belum pasti tidak memicu kirim ulang otomatis.

[Acuan operasi tiket](../api-specs/04-tickets.md) · [Q-04](2026-12-17-q04-p0a-receipt-first.md) · [Status pondasi dan Sprint 1](../task-breakdown/status.md). BA, OpenAPI, kode, dan status UAT tidak berubah; `TL-S1-01` dalam review ([paket review](../task-breakdown/tl-s1-01-p0a-review.md)).
