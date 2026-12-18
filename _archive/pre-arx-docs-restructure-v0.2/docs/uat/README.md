# QA dan workbook UAT

Pilih fase yang sedang diotorisasi untuk diuji. Workbook adalah skenario uji; verifikasi pondasi lokal tidak berarti kasus UAT lulus.

| Fase | Workbook asli v0.2 | Apa yang diuji | Kasus saat audit dokumen |
| --- | --- | --- | --- |
| **P0A** | [NEXORA_UAT_P0A_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_UAT_P0A_v0.2.xlsx) | Satu antrean privat dari laporan masuk sampai verifikasi lead, termasuk kontrol dan variasi manual. | 89: 39 UAT Bisnis, 28 UAT + QA, 22 QA Teknis. |
| **P0B** | [NEXORA_UAT_P0B_v0.2.xlsx](NEXORA_UAT_P0B_v0.2.xlsx) | Bantuan AI, kendali manusia, fallback, dan pembatasan data. | 32: 5 UAT Bisnis, 14 UAT + QA, 13 QA Teknis. |
| **P0V** | [NEXORA_UAT_P0V_v0.2.xlsx](NEXORA_UAT_P0V_v0.2.xlsx) | Empat skenario evaluasi atas cohort, mutu, biaya dan kesiapan penilaian. | 4: 2 UAT Bisnis, 2 UAT + QA. |

**Status yang terbaca:** 125 dari 125 kasus berstatus **Belum diuji**. Tabel ini merangkum isi saat perapian, bukan dashboard untuk pelaksanaan mendatang. P0A memakai file yang sama dengan referensi BA/grooming; tidak dibuat salinan baru di folder ini.

## Cara menyiapkan bukti uji

1. Buka tab `Panduan` dan filter `Test Case P0A`, `Test Case P0B`, atau `Test Case P0V` sesuai pekerjaan.
2. Cek ID `US-*` / `AC-*` di [BA](../grooming/README.md), lalu `NXAC-*` di [RTM](../final-for-po-review/appendices/REQUIREMENTS_TRACEABILITY.md). Jangan menukar kasus lintas fase hanya karena cerita sama.
3. Setelah scope, build dan lingkungan sintetis diizinkan, buat **salinan pelaksanaan** untuk mengisi tab `Hasil Uji`. Pertahankan workbook sumber, terutama P0A yang menjadi input pemeriksaan kontrak.
4. Isi status, hasil aktual, bukti/referensi, defect jika ada, penguji dan tanggal. Bukti lokal tanpa data pelanggan atau token. Gunakan `Terblokir` bila prasyarat belum ada; jangan tandai lulus untuk tes yang belum dijalankan.

**Acuan:** [Strategi QA 14](../final-for-po-review/14_TESTING_QA_STRATEGY.md) · [Release 18](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md) · [Indeks dokumentasi](../README.md)
