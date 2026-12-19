# Dokumentasi NEXORA

Pilih jalur sesuai pekerjaanmu. Gunakan [README proyek](../README.md) untuk menjalankan fondasi, dan [status kartu](task-breakdown/status.md) untuk melihat bukti terbaru serta penahannya.

## Mulai dari sini

| Kamu | Baca berurutan |
| --- | --- |
| Kontributor baru | [Onboarding](onboarding/_index.md) → [Glosarium](GLOSSARY.md) → [Batas sistem](technical-specs/01-overview.md) |
| PO / BA | [Master PRD](business/prd.md) → [User Story & AC](business/_index.md) → [Keputusan terbuka](decisions/open-questions.md) |
| Frontend / UX | [Desain P0A](design/_index.md) → [Alur pengguna](business/user-flows.md) → [Kontrak tiket](api-specs/04-tickets.md) |
| Backend | [Arsitektur](technical-specs/02-architecture.md) → [Identitas dan akses](technical-specs/09-authentication-and-authorization.md) → [API Specs](api-specs/_index.md) |
| QA | [Strategi QA](qa/strategy.md) → [Matriks P0A](qa/p0a-traceability.md) → [Workbook UAT](uat/README.md) |
| Tech Lead / Reviewer | [Task Breakdown](task-breakdown/_index.md) → [Alur kerja](development-guide/_index.md) → [Checklist review](code-review-checklist/_index.md) |

## Peta dokumen

| Kelompok | Sumber |
| --- | --- |
| Produk dan desain | [Business](business/_index.md), [Desain](design/_index.md), [Grooming P0A](grooming/NEXORA_P0A_SPRINT_01_GROOMING.md) |
| Arsitektur dan kontrak | [Technical Specs](technical-specs/_index.md), [OpenAPI usulan](api-specs/openapi-p0.yaml), [Kandidat kontrak intake](api-specs/review/tl-s1-01/README.md) |
| Keputusan dan delivery | [Decisions](decisions/_index.md), [Roadmap dan kartu](task-breakdown/_index.md), [Coding Standard](coding-standard/_index.md) |
| Bukti dan rilis | [QA](qa/_index.md), [UAT](uat/README.md), [Deployment Plan](deployment-plan/_index.md), [Review independen](../review/EXECUTIVE_REVIEW.md) |

## Status dan sumber otoritatif

- **Aktual:** fondasi lokal 5/5. `TL-S1-01` masih dalam review. `TL-S1-02` dan `TL-S1-03` masih tertahan. Lihat [rekap bukti](task-breakdown/status.md).
- **Produk:** PRD disiapkan untuk review PO dan BA masih Draft. OpenAPI dasar memuat 19 operasi usulan; preview intake bukan pengganti kontrak tersebut.
- **Uji dan rilis:** 125 kasus UAT (89 P0A, 32 P0B, 4 P0V) masih **Belum diuji**. Tidak ada approval gate, deploy, atau pilot baru.
- **Riwayat:** [arsip dan peta pemindahan](../_archive/pre-arx-docs-restructure-v0.2/README.md) menyimpan paket asli. File kompatibilitas hanya tautan, bukan sumber kedua.

Kalau dokumen berbeda, cocokkan ID kartu/AC dengan [traceability](qa/requirements-traceability.md) dan [keputusan bertanggal](decisions/_index.md). Jangan menganggap catatan review sebagai keputusan yang sudah disahkan.
