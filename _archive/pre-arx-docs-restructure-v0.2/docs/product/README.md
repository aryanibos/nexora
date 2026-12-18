# Produk dan desain NEXORA

**Baseline untuk dibaca:** [Master PRD 04, revisi 0.2](../final-for-po-review/04_MASTER_PRD.md). Seluruh paket 01–18 berada di `final-for-po-review/`, masih **usulan**. Tidak ada rilis, software produksi, atau persetujuan produk yang tersirat dari versi dokumen.

## Review cepat untuk PO/Ops

1. **Mulai dari masalahnya:** [Konsep 01](../final-for-po-review/01_PRODUCT_CONCEPT.md) dan [BRD 03](../final-for-po-review/03_BUSINESS_REQUIREMENTS.md). Cocokkan masalah, satu antrean, dan manfaat yang ingin diuji.
2. **Lihat apa yang masuk lingkup:** [Master PRD 04](../final-for-po-review/04_MASTER_PRD.md), terutama scope, perjalanan kasus, dan status tiket.
3. **Bawa keputusan, bukan daftar fitur:** [Grooming P0A](../grooming/README.md) menunjukkan pertanyaan operasional yang masih terbuka. [Strategi rilis 18](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md) menjelaskan bukti dan persetujuan yang diperlukan sebelum melangkah.

P0A adalah alur manual privat. P0B merencanakan bantuan AI setelah kontrol manual terbukti. P0V membahas pengukuran dan keputusan pilot terbatas. Marketing publik dan Telegram adalah P1 bersyarat, bukan penghalang P0A. Ini urutan rancangan, bukan jadwal yang sudah disepakati.

## Katalog menurut kebutuhan

| Kebutuhan | Dokumen paket |
| --- | --- |
| Masalah, posisi produk, dan requirement | [01 Konsep](../final-for-po-review/01_PRODUCT_CONCEPT.md) · [02 Pasar dan pembanding](../final-for-po-review/02_MARKET_COMPETITOR_ANALYSIS.md) · [03 BRD](../final-for-po-review/03_BUSINESS_REQUIREMENTS.md) · [04 PRD](../final-for-po-review/04_MASTER_PRD.md) |
| Alur pengguna dan antarmuka | [05 Cerita dan acceptance criteria](../final-for-po-review/05_USER_STORIES_ACCEPTANCE.md) · [06 Alur dan informasi](../final-for-po-review/06_USER_FLOW_INFORMATION_ARCHITECTURE.md) · [07 Spesifikasi UI/UX](../final-for-po-review/07_UI_UX_DESIGN_SPEC.md) |
| Desain engineering | [08 Arsitektur](../final-for-po-review/08_SYSTEM_ARCHITECTURE.md) · [09 Data dan transaksi](../final-for-po-review/09_DATABASE_DESIGN_ERD.md) · [10 Kontrak API](../final-for-po-review/10_API_SPECIFICATION.md) · [11 Tata kelola AI](../final-for-po-review/11_AI_ARCHITECTURE_GOVERNANCE.md) · [12 Security dan privasi](../final-for-po-review/12_SECURITY_REQUIREMENTS.md) · [13 Standar engineering usulan](../final-for-po-review/13_CODING_STANDARDS.md) |
| Uji, urutan kerja dan rilis | [14 Strategi QA](../final-for-po-review/14_TESTING_QA_STRATEGY.md) · [15 Roadmap](../final-for-po-review/15_DEVELOPMENT_ROADMAP_SPRINTS.md) · [16 Backlog induk](../final-for-po-review/16_TASK_BREAKDOWN_BACKLOG.md) · [17 Operasi dan pemulihan](../final-for-po-review/17_DEPLOYMENT_INFRASTRUCTURE.md) · [18 Strategi rilis](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md) |
| Lampiran dan perubahan versi | [Indeks asli paket](../final-for-po-review/README.md) · [Peta revisi](../final-for-po-review/REVISION_MAP.md) · [RTM](../final-for-po-review/appendices/REQUIREMENTS_TRACEABILITY.md) · [Risk register](../final-for-po-review/appendices/RISK_REGISTER.md) · [OpenAPI usulan](../final-for-po-review/appendices/openapi-p0.yaml) |

Jika satu keputusan sudah dicatat untuk **pondasi lokal**, lihat [ADR](../adr/README.md) untuk batasnya. Jangan memakai kode scaffold, dokumen arsip, atau workbook UAT sebagai pengganti approval requirement.

[Kembali ke indeks dokumentasi](../README.md)
