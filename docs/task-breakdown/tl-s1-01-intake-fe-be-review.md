# TL-S1-01 | Review FE/BE kontrak intake

**Pembaruan TL-S1-01:** [kontrak intake terbaru](../api-specs/intake-p0a.md) menetapkan pilihan teknis W-01–03 pada OpenAPI aktif. Catatan review di bawah bersifat historis. Bukti adapter/runtime dan keputusan G2 tetap terpisah.

**19 Desember 2026 · Ditelaah pada `6609eb3`.** Rekomendasi teknis, bukan tanda tangan tim. **GO untuk review bentuk respons; NO-GO untuk wiring, merge, atau penutupan G2.** Tidak ada kode atau schema yang diubah. [Keputusan produk](../decisions/2026-12-19-p0a-intake-replay-and-recovery.md) dan [batas input](../decisions/2026-12-19-p0a-demo-scope-and-input.md) tidak dibuka ulang.

## Rekomendasi bentuk respons

| Alur | Kesepakatan teknis yang diusulkan |
| --- | --- |
| POST 201 simpan / replay sah | Gunakan `TicketCreateReceipt` yang sama untuk simpan pertama dan replay identik berizin. `ticket_id`, `receipt_id`, `received_at`, versi awal dan `initial_state: new` tidak berubah. FE tidak membaca status live untuk menyusun receipt. |
| GET 200 cek receipt | Pertahankan varian kandidat `operation_id: createTicket` dengan `intake_receipt`; validasi korelasi antara receipt luar dan dalam di BE (termasuk resource bila ada). Operasi lain tetap memakai representasi generik. FE menampilkan bukti yang sama dalam satu respons. |
| POST 400 / 422 | `INTAKE_FIELDS_INVALID` untuk judul/deskripsi dengan `error.field_errors` tertutup dan kode `required`, `invalid_type`, `too_long`; jangan echo isian. Format rusak tetap 400 umum. Referensi awal: preview memakai Unicode code point dan enum prioritas lama; FE/BE/BA perlu memastikan cara hitung emoji dan kombinasi karakter sama, serta perilaku 422 untuk prioritas invalid. |
| 401 / 403 / 404 | Sesi tak sah → 401; aksi POST tanpa izin di workspace sah → 403; receipt hilang, tak terlihat atau tak boleh diakses → 404 umum. Otorisasi scope mendahului informasi konflik maupun expiry. Setelah login, cek hanya pada akun dan workspace asal bila hak masih berlaku. Detail CSRF, format rusak dan prioritas multi-error perlu dipastikan Security. |
| 409 / expiry | Pertahankan 409 untuk kunci yang sama dengan isi berbeda, tanpa mutasi. Setelah jendela lewat, FE tidak mengizinkan ulang otomatis dan 404 tidak pernah dianggap bukti gagal commit. Status expiry POST dan aturan penggunaan 410 belum diputuskan; jangan samakan expiry dengan konflik isi. |
| POST 503 atau respons terputus | Untuk hasil commit yang belum pasti, usulkan kode `OUTCOME_UNKNOWN` di dalam envelope error umum. FE mempertahankan kunci lama dan melakukan satu cek otomatis bila berizin dan masih dalam jendela, tanpa POST otomatis. Bedakan kode ini dari 503 generik (mis. dependensi gagal) dan kegagalan jaringan yang tidak membawa respons. Tidak ada pesan sukses tanpa receipt sah. |

## Penahan sebelum wiring

| ID | Temuan dari review statis | Siapa dan bukti untuk menutup |
| --- | --- | --- |
| W-01 | **Jam dan lifecycle belum terwakili.** Domain kandidat memakai `acceptedAt` saat membangun commit dan menjadikannya `committed_at` di lookup. Port hanya punya absent/retired/committed, belum membedakan intent yang tercatat sebelum hasil commit diketahui. Itu belum membuktikan awal 24 jam sesuai keputusan. | BE + QA: definisikan kapan intent pertama durabel; pisahkan arti waktu penerimaan dan commit; buktikan request tertunda, tepat di batas 24 jam, serta retry yang tidak memperpanjang waktu. |
| W-02 | **Expiry dan bukti tidak commit belum punya aturan final.** POST kandidat memberi 409 untuk intent retired, sementara kedua dokumen API sudah menyediakan 410 generik. GET 404 dapat berarti tidak terlihat, bukan bukti tidak commit. | BE + Security/Data + QA: tentukan pemetaan status/kode tanpa mengungkap keberadaan objek; tentukan bukti sah untuk Team Lead dan perilaku setelah purge tanpa naikkan retensi 7 hari. Jika bukti tidak cukup, status tetap belum terkonfirmasi dan tidak membuka pengiriman pengganti. |
| W-03 | **Kandidat domain bukan payload HTTP.** Domain mengembalikan notice internal; preview membutuhkan `error.code/message/request_id` dan respons bertipe. Belum ada adapter/wiring yang membuktikan bentuk atau izin. | FE/BE + Security/QA: contoh request/response dan tes adapter untuk 201/200, 400 per kolom, sesi habis, hak dicabut, 404 seragam, 409, expiry, 503, dan respons hilang setelah commit. Uji respons rusak, receipt tidak cocok, akun berbeda, dan tidak ada POST ulang. |

## Handoff bukti Security/QA

[Matriks 12 skenario usulan](../qa/p0a-intake-security-qa-evidence.md) memetakan W-01–W-03 ke bukti transaksi, scope, retensi, dan kriteria penghentian. Belum ditandatangani atau dijalankan.

## Pemeriksaan yang benar-benar dijalankan

9 pemeriksaan statis pada [OpenAPI dasar](../api-specs/openapi-p0.yaml), [preview](../api-specs/review/tl-s1-01/intake-preview.openapi.json), dan [domain kandidat](../../apps/api/src/intake-candidate.ts): jumlah operasi 19/2; set status kedua endpoint; bentuk receipt create; schema bersama Error dan MutationReceipt; eksklusivitas dua varian lookup dan 400; batas input preview; serta konfirmasi sumber gap status expiry dan jam/registrasi. Pemeriksaan ini bukan eksekusi runtime, CI, atau UAT.

[Delta intake](tl-s1-01-p0a-intake-contract-delta.md) · [Skenario BA/QA](../qa/p0a-ba-qa-alignment.md) · [G2](../deployment-plan/02-release-gates-rollback.md)
