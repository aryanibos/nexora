# NEXORA | Dokumentasi

Mulai dari sini untuk meninjau produk, merencanakan pekerjaan, atau memeriksa hasil uji. Panduan menjalankan aplikasi ada di [README proyek](../README.md).

## Mulai sesuai peran

| Kalau Anda… | Urutan baca |
| --- | --- |
| **Product Owner atau Ops** | [Master PRD §2–3](final-for-po-review/04_MASTER_PRD.md) → [pertanyaan untuk PO/BA](grooming/README.md) → [gate persetujuan](final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md). |
| **BA atau Tech Lead** | [Sumber BA dan alur refinement](grooming/README.md) → [backlog Sprint 01](grooming/NEXORA_P0A_SPRINT_01_GROOMING.md) → [status kartu dan keputusan terbuka](foundation/TECH_LEAD_CARD_STATUS.md). |
| **Frontend atau Backend** | [Keputusan teknis](adr/README.md) → [standar kerja lokal](foundation/LOCAL_ENGINEERING_BASELINE.md) → [kontrak API produk](final-for-po-review/10_API_SPECIFICATION.md) bila sedang meninjau rancangan. |
| **QA atau penguji bisnis** | [Workbook dan petunjuk UAT](uat/README.md) → [strategi QA](final-for-po-review/14_TESTING_QA_STRATEGY.md) → [RTM](final-for-po-review/appendices/REQUIREMENTS_TRACEABILITY.md). |

## Cari berdasarkan topik

- **[Produk dan desain](product/README.md):** katalog 18 dokumen, dari konsep hingga rencana rilis, dikelompokkan menurut kebutuhan baca.
- **[BA dan grooming](grooming/README.md):** workbook BA v0.2, irisan Sprint 01, prioritas, dependensi, dan keputusan yang perlu dibawa ke rapat.
- **[QA dan UAT](uat/README.md):** tiga workbook berbeda untuk P0A, P0B, dan P0V. Workbook adalah rencana tes, bukan bukti lulus.
- **[Engineering](foundation/README.md):** pondasi yang berjalan di Windows, perintah, checklist review, dan bukti pengujian lokal.
- **[ADR](adr/README.md):** keputusan arsitektur yang tercatat, berikut batas izinnya.

## Baca status dengan tepat

| Label | Artinya |
| --- | --- |
| **Baseline usulan rev 0.2** | [Master PRD 04](final-for-po-review/04_MASTER_PRD.md) satu rujukan rancangan produk. [MASTER_PRD_FINAL.md](MASTER_PRD_FINAL.md) hanya pintasan byte-identik untuk tautan lama. Kata *final* tidak berarti disetujui. |
| **Draft** | Workbook BA dan grooming masih untuk review; pertanyaan terbuka tidak mengubah requirement atau perilaku sistem. |
| **Terverifikasi lokal** | Hanya pondasi Sprint 0: shell React/Vite, health Fastify, pemeriksaan kode, dan browser smoke. Ini bukan implementasi P0A, kesiapan pilot, atau persetujuan G2/G3. |
| **Belum diuji** | Tidak ada hasil aktual pada ketiga workbook UAT. Jejak dan langkah skenario sudah tersedia; belum ada klaim lulus. |
| **Historis** | [Audit independen awal](../review/) dan [arsip sebelum revisi](../_archive/) disimpan untuk jejak keputusan. Jangan menggunakannya untuk menggantikan baseline aktif. |

**Bedakan ID:** `US-*` adalah cerita, `AC-*` adalah skenario BA, `NXAC-*` adalah kriteria di PRD, dan `UAT-P0*-*` adalah kasus uji. `NX-*` milik backlog induk; `FE-*`, `BE-*`, dan `TL-*` memisahkan jalur kerja. Lihat [peta revisi](final-for-po-review/REVISION_MAP.md) jika bertemu ID lama.
