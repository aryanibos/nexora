# NEXORA · Paket Dokumentasi Final untuk Review PO

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

**Entry point:** [Master PRD — dokumen 04](04_MASTER_PRD.md). Ini satu baseline usulan paket. Di TEAMOS-PC, docs/MASTER_PRD_FINAL.md adalah mirror byte-identik, bukan baseline kedua; docs/MASTER_PRD.md sebelumnya tetap arsip lokal. Source DOCX dan paket input lama tidak diganti. “Final” berarti paket revisi ini disiapkan untuk pembahasan, bukan requirement approved, implementation allowed, test passed atau siap pilot/deploy.

P0A: satu antrean privat web manual terlebih dahulu. P0B: saran AI setelah bukti kontrol manual. P0V: pengukuran dan keputusan pilot terbatas. P1: marketing/Telegram bersyarat; tidak menghalangi P0. P2: ekspansi vision; tidak ada komitmen.

## Indeks 01–18

| No | Dokumen | Status |
|---|---|---|
| 01 | [NEXORA — Konsep Produk yang Direvisi](01_PRODUCT_CONCEPT.md) | Final untuk review; belum disetujui |
| 02 | [Market & Competitor Analysis](02_MARKET_COMPETITOR_ANALYSIS.md) | Final untuk review; belum disetujui |
| 03 | [Business Requirements Document](03_BUSINESS_REQUIREMENTS.md) | Final untuk review; belum disetujui |
| 04 | [NEXORA Master PRD · Baseline Usulan](04_MASTER_PRD.md) | Final untuk review; belum disetujui |
| 05 | [User Stories and Acceptance Criteria](05_USER_STORIES_ACCEPTANCE.md) | Final untuk review; belum disetujui |
| 06 | [User Flow and Information Architecture](06_USER_FLOW_INFORMATION_ARCHITECTURE.md) | Final untuk review; belum disetujui |
| 07 | [UI/UX Design Specification](07_UI_UX_DESIGN_SPEC.md) | Final untuk review; belum disetujui |
| 08 | [System Architecture and ADRs](08_SYSTEM_ARCHITECTURE.md) | Final untuk review; belum disetujui |
| 09 | [Database Design, ERD & Transaction Invariants](09_DATABASE_DESIGN_ERD.md) | Final untuk review; belum disetujui |
| 10 | [API, State Events and Integration Contract](10_API_SPECIFICATION.md) | Final untuk review; belum disetujui |
| 11 | [AI Architecture, Safety, Evaluation & Governance](11_AI_ARCHITECTURE_GOVERNANCE.md) | Final untuk review; belum disetujui |
| 12 | [Enterprise Security and Privacy Requirements](12_SECURITY_REQUIREMENTS.md) | Final untuk review; belum disetujui |
| 13 | [Engineering Conventions and Review Gates](13_CODING_STANDARDS.md) | Final untuk review; belum disetujui |
| 14 | [Testing, QA, Traceability and Pilot Evidence](14_TESTING_QA_STRATEGY.md) | Final untuk review; belum disetujui |
| 15 | [Roadmap and Sprint Dependencies](15_DEVELOPMENT_ROADMAP_SPRINTS.md) | Final untuk review; belum disetujui |
| 16 | [Task Breakdown & Product Backlog](16_TASK_BREAKDOWN_BACKLOG.md) | Final untuk review; belum disetujui |
| 17 | [Deployment, Operations and Recovery Design](17_DEPLOYMENT_INFRASTRUCTURE.md) | Final untuk review; belum disetujui |
| 18 | [Product Release and Pilot Decision Strategy](18_PRODUCT_RELEASE_STRATEGY.md) | Final untuk review; belum disetujui |

Bukti lintas dokumen: [peta revisi/IDs](REVISION_MAP.md) · [RTM](appendices/REQUIREMENTS_TRACEABILITY.md) · [Risk register](appendices/RISK_REGISTER.md) · [OpenAPI P0](appendices/openapi-p0.yaml). OpenAPI adalah schema proposal dengan representasi JSON (valid sebagai YAML 1.2), 19 operasi scoped, bukan integrasi/model runtime.

## Keputusan yang masih terbuka (semua blocking di gate terkait)

| ID stable pack | Keputusan dan owner yang diusulkan | Sebelum |
|---|---|---|
| DEC-01 | PO/sponsor/Ops: nilai problem, internal atau riset SaaS terpisah, satu antrean dan satu SoR, alternatif existing. | Mandat discovery, pilih scope |
| DEC-02 | PO/Ops/Data/QA: SOP/role/reopen, baseline/eligibility/cohort/label/waktu dan target biaya/kualitas dari evidence; bukan angka ilustratif. | G2, lalu frozen sebelum trial G5 |
| DEC-03 | Security/Privacy/pemilik data: izin per purpose, IdP/provider/region/DPA, retention/legal hold, kill/revoke/stop, Telegram hanya bila P1 disetujui. | Sebelum akses terkait, G3–G5 |
| DEC-04 | Tech/SRE/QA + PO: ADR, architecture/skill/capacity, runtime/host, SLO/RPO/RTO/load/alerts, budget/receipts/retention + named owners. | G2–G5 tergantung scope |
| DEC-05 | PO/Legal/Security: brand/domain/publikasi, commercial case dan GA/support. | Hanya setelah keputusan terpisah |

## Bukti sumber yang dibatasi
Paket input pemilik NEXORA_Documentation_Pack_v0.1(1).zip, SHA-256 `b8d720f9912771e1d31192948bfa1b3cf5145e61f3a6ec5642b6598dae4d5e1f`; original docs/01_PRODUCT_CONCEPT_SOURCE.docx di dalamnya, SHA `0a6a9e5ab8e322882861c340d076a9e959472ebac7c7d0c61cbb6a70521dbd98`. PRD historis lokal SHA `60c046fb224e7bbd2e50d586aa69f3b9960668ff2931bf0a2443f6dfc47f7588`; sembilan review sebelumnya tetap di project review/. Verifikasi sumber/temuan F-01–20 dirujuk di peta revisi, bukan pembukti runtime baru. Tidak memakai percakapan lain sebagai sumber, tidak menyunting dokumen asli, code, Git, infrastruktur atau akses produksi.

**Langkah PO:** setujui atau revisi mandat discovery G1, bukan build. Verifikasi masalah dan queue, setujui sumber status/trade-off, tunjuk pengambil keputusan fungsi sebelum G2. Persetujuan data dan rilis berbeda. Semua design update masih belum approved dan tidak menutup temuan actual/control.
