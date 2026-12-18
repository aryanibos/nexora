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
2. Cek ID `US-*` / `AC-*` di [BA](../business/_index.md), lalu `NXAC-*` di [RTM](../qa/requirements-traceability.md). Jangan menukar kasus lintas fase hanya karena cerita sama.
3. Setelah scope, build dan lingkungan sintetis diizinkan, buat **salinan pelaksanaan** untuk mengisi tab `Hasil Uji`. Pertahankan workbook sumber, terutama P0A yang menjadi input pemeriksaan kontrak.
4. Untuk P0A, gunakan teks sintetis saja dan akun fixture dengan grant terpisah untuk triase, penugasan dan verifikasi. Jalankan skenario resmi sesuai BA; [tambahan desain](../business/proposed-acceptance-criteria/p0a-return-receipt-data.md) hanya panduan review, bukan kasus workbook baru. Periksa dua cabang Return, receipt-first dan penolakan hak yang tidak cukup.
5. Isi status, hasil aktual, bukti/referensi, defect jika ada, penguji dan tanggal pada salinan pelaksanaan. Bukti lokal tanpa data pelanggan, token, lampiran atau isi URL. Gunakan `Terblokir` bila prasyarat belum ada; jangan tandai lulus untuk tes yang belum dijalankan.

**Acuan:** [Strategi QA 14](../qa/strategy.md) · [Release 18](../deployment-plan/02-release-gates-rollback.md) · [Indeks dokumentasi](../README.md)
