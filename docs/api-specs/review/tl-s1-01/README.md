# TL-S1-01 · Preview kontrak intake P0A

**Arsip preview awal, bukan sumber terbaru.** Untuk desain teknis saat ini gunakan [kontrak intake](../../intake-p0a.md) dan [OpenAPI aktif](../../openapi-p0.yaml). Bagian di bawah ini mendeskripsikan snapshot historis. Disusun dari `dev` pada `833d13cd46d938c36d048b70bd839e322e43cf7a`. Dokumen ini tidak memasang endpoint, mengubah schema yang sedang direview, atau membuka G2.

[Acuan TL-S1-01](../../../task-breakdown/tl-s1-01-p0a-review.md) · [Temuan Astra](../../../task-breakdown/tl-s1-01-p0a-intake-contract-delta.md) · [OpenAPI dasar](../../openapi-p0.yaml) · [Preview dua operasi](intake-preview.openapi.json)

## Yang bisa diperiksa FE dan BE sekarang

| Permukaan | Kandidat | Yang dipertahankan |
| --- | --- | --- |
| `POST /api/v1/orgs/{orgId}/tickets` | Request judul/deskripsi wajib; batas 120/2.000. `400` khusus kedua kolom memiliki `field_errors` yang hanya mengirim kode tetap. Format rusak memakai `400` umum. | Receipt `201` asli, nama/letak parameter, kebutuhan sesi dan CSRF, respons lain, dan `422` di luar pengecualian ini. |
| `GET /api/v1/orgs/{orgId}/mutation-receipt` | `200` untuk create mengandung `intake_receipt` yang berisi bukti original dalam satu request. FE mengambil `ticket_id`, `received_at` dan `initial_state` dari objek itu; jangan memakai versi terkini sebagai receipt. | Bentuk receipt untuk operasi selain create, `404` umum ketika bukti belum tampak atau tidak boleh diketahui, serta persyaratan scope. |

Pilihan ID tiket sudah dikonfirmasi John: gunakan `ticket_id` yang sama pada hasil simpan dan cek, tanpa nomor bisnis. Nama `intake_receipt`, kode aplikasi, dan penghitungan panjang string Unicode adalah **usulan review**, bukan keputusan BA/Security. JSON Schema tidak membuktikan korelasi: pada implementasi BE wajib memastikan ID receipt luar dan dalam, identitas operasi serta objek yang dikembalikan merujuk transaksi yang sama. Jangan gunakan waktu commit lookup sebagai pengganti waktu penerimaan asli.

Pola key kandidat dibatasi 1–128 karakter ASCII alfanumerik, underscore, atau tanda hubung. Validasi GET tersebut hanya berlaku untuk intake; header shared tidak diubah. Judul/deskripsi menolak teks yang hanya whitespace, tanpa mengubah nilai input lainnya.

Tidak ada otomatisasi POST. [Pilihan replay 201, awal jendela 24 jam, penanganan kedaluwarsa dan 503](../../../decisions/2026-12-19-p0a-intake-replay-and-recovery.md) sudah dicatat untuk desain. Pemetaan teknis, penanda expiry setelah purge, pemulihan re-login dan detail `410/429/503` tetap dalam review. Retensi 7 hari tidak dinaikkan. Review detail tiket (`description` yang belum dijamin) dicatat terpisah dan tidak dimasukkan diam-diam ke preview ini.

## Verifikasi statis

Dari root checkout, dengan Python dan modul `jsonschema` tersedia:

```sh
python docs/api-specs/review/tl-s1-01/verify.py
bun run check
```

Cek schema mencakup 24 fixture: varian receipt harus eksklusif, field wajib tidak boleh hilang, field yang tidak diizinkan harus ditolak, batas karakter, serta error yang tidak mengirim nilai input. Script juga memeriksa pin berkas OpenAPI, referensi lokal, dan kompatibilitas schema/parameter bersama. Ini bukan bukti transaksi, isolasi, sesi, replay, atau UAT.

**Urutan penutupan:** FE/BE sepakati wire shape dan sisa kebijakan; BA/PO, Security/Data, serta QA/TL tinjau batas dan bukti sesuai [gate G2](../../../deployment-plan/02-release-gates-rollback.md). `TL-S1-02` tertahan sampai build jalur tiket tersedia; `TL-S1-03` menunggu hasil demo dan prasyarat kontrol. Jangan mengubah status UAT dari preview.

## Logika domain lokal

Kandidat TypeScript di `apps/api/src/intake-candidate.ts` hanya dipanggil oleh unit test. Belum dihubungkan ke Fastify, sesi, PostgreSQL, atau UI. Port penyimpanan mendokumentasikan recheck grant dan transaksi atomik yang wajib dibuktikan oleh adapter nantinya; fixture sendiri **tidak** membuktikan transaksi PostgreSQL, perlombaan antarproses, isolasi tenant produksi, atau purge yang durabel.

Fixture mencoba bukti awal yang tetap, scope aktor/workspace, replay identik tanpa efek kedua, konflik payload, batas 24 jam yang tidak diperpanjang, intent retired, validasi tanpa echo, serta kehilangan respons setelah commit. Ia memakai satu jam sintetis untuk penerimaan dan commit. Sebelum wiring, review harus mengunci jam penerimaan/commit, penyimpanan penanda kedaluwarsa, definisi key dan canonicalization, status retired, dan pemetaan error HTTP penuh. Hasil dari fixture bukan persetujuan kontrak atau hasil UAT.
