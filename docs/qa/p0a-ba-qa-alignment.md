# P0A | Handoff penyelarasan AC untuk BA dan QA

**19 Desember 2026 (WIB) · John menyetujui skenario berikut sebagai usulan review.** Belum menjadi AC BA resmi, belum mendapat review QA, dan belum diuji. Jangan beri nomor AC baru atau menambah baris workbook resmi dari dokumen ini.

| Usulan yang sudah ada | Kartu terkait | Skenario dan hasil yang harus terlihat |
| --- | --- | --- |
| [Q-01 · Triase manual](../business/proposed-acceptance-criteria/p0a-manual-triage.md) | `BE-S1-05`, `FE-S1-04`, wiring `FE-S1-05` | User dengan izin triase di antrean memilih **Mulai triase** untuk tiket `New` versi terkini: menjadi `Manual Triage`, PIC tetap kosong, receipt intake awal tidak berubah. Tanpa izin yang sah, tidak ada perubahan bisnis. AC triase AI di P0B tidak ditimpa. |
| [Q-06 · Penugasan PIC](../business/proposed-acceptance-criteria/p0a-assign-eligible-pic.md) | `BE-S1-06`, `FE-S1-04`, wiring `FE-S1-05` | (1) User dengan izin penugasan menetapkan PIC aktif yang layak di antrean tiket. (2) Izin triase saja, grant penugasan yang telah dicabut, atau PIC di luar antrean: ditolak tanpa perubahan. (3) Jika daftar PIC layak kosong, tetap `Manual Triage` tanpa PIC; UI mengarahkan tinjauan Team Lead tanpa penugasan, perubahan tiket atau notifikasi otomatis. |
| [Q-03 · Verifikasi Team Lead](../business/proposed-acceptance-criteria/p0a-team-lead-verification.md) | `BE-S1-08`, `FE-S1-07`, wiring `FE-S1-08` | Tiket `Resolved` dengan versi dan bukti sah boleh ditutup oleh Team Lead dengan izin verifikasi aktif pada antrean itu, termasuk saat juga menjadi PIC. PIC tanpa izin verifikasi ditolak; status tidak berubah. |
| [Q-09 · Return](../business/proposed-acceptance-criteria/p0a-return-receipt-data.md#q-09-return) | `BE-S1-08`, `FE-S1-07`, wiring `FE-S1-08` | Return oleh Team Lead berizin mensyaratkan alasan: kembali ke `In Progress` dengan PIC lama yang masih layak, atau `Manual Triage` tanpa PIC jika tidak layak. Simpan alasan, aktor dan jejak; jangan hapus riwayat atau tulis ulang receipt awal. |

## Yang perlu ditinjau sebelum mengubah BA/UAT

1. **BA:** cocokkan skenario dengan [AC asli](../business/acceptance-criteria.md), terutama Q-01 yang belum punya skenario positif manual eksplisit pada P0A. Putuskan mana yang menjadi AC baru dan mana yang cukup diperjelas pada skenario yang sudah ada. Pertahankan referensi serta cakupan P0B.
2. **QA dan Security:** sepakati fixture User triase saja, User dengan izin penugasan, PIC aktif/tidak layak, Team Lead dan Team Lead/PIC, serta workspace B untuk kontrol negatif. Nilai hasil dari versi build yang sama. Untuk penolakan, buktikan tidak ada efek bisnis; untuk aksi sah, periksa state, PIC dan jejak yang diperlukan.
3. **FE/BE:** petakan kriteria terhadap bentuk API dan state yang akhirnya disepakati. Jangan menganggap preview kontrak menjadi normatif karena usulan ini dicatat.

[Persetujuan batas demo dan input](../decisions/2026-12-19-p0a-demo-scope-and-input.md) · [Traceability P0A](p0a-traceability.md) · [Paket TL-S1-01](../task-breakdown/tl-s1-01-p0a-review.md) · [Workbook asli](../uat/README.md)

**Batas perubahan:** 89 kasus P0A yang ada tetap **Belum diuji**; total tetap 125 kasus lintas fase. Tidak mengubah OpenAPI, BA/UAT, aplikasi, status G2, atau menutup TL-S1-01. PR #1 tetap ditahan.
