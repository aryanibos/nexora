# NEXORA | Status Tech Lead Sprint 0 dan gate P0A

**Status:** Rekap bukti lokal. Bukan backlog resmi dan bukan persetujuan G2/G3.  

## Sprint 0: paket pondasi lokal

ID berikut berasal dari [rencana Sprint 0](SPRINT_00_DECISIONS.md); FE/BE tetap mempunyai pemilik fungsi terpisah. “Terverifikasi lokal” tidak mengubah status rilis, card P0A, atau BA.

| ID | Status | Bukti atau penahan |
| --- | --- | --- |
| S0-FDN-01 | **Sebagian: keputusan stack lokal terdokumentasi** | [ADR-0001](../adr/0001-local-foundation-stack.md) mencatat TypeScript, React/Vite, Fastify dan Node LTS. Architecture/SoR produk, data/isolasi, identity, dan approval lintas fungsi belum dikunci; TSD produk dan G2 masih terbuka. |
| S0-FDN-02 | **Terverifikasi lokal** | Fastify hanya loopback; health 200, no-store, bentuk response tetap, tidak ada route bisnis/auth/reset. 2 tes API. |
| S0-FDN-03 | **Terverifikasi lokal** | React/Vite workspace placeholder; halaman dan status nyata dapat dibuka; tidak menawarkan login atau menyimpan data pengguna. Build UI dan browser smoke lokal. |
| S0-FDN-04 | **Terverifikasi lokal** | Terminal `npm run dev`: UI `127.0.0.1:4173/`, proxy `4173/api/health`, backend `4174/health` = 200; kedua listener hanya IPv4 loopback. Ctrl+C menghentikan sesi (exit 1 karena interupsi) dan pemeriksaan terpisah memastikan kedua port bebas. Browser smoke menutup dan memulihkan API miliknya, lalu membersihkan proses. |
| S0-FDN-05 | **Pagar lokal tersedia; hook/CI di luar scope** | [Standar kerja](LOCAL_ENGINEERING_BASELINE.md), contoh env tanpa secret, 4 tes kontrak/pin/lockfile, 2 tes API, typecheck/lint/format/build dan browser smoke. Git, hook, CI dan remote tidak diinisialisasi. |

## Kartu TL P0A: belum dapat ditutup

| ID sesuai [grooming P0A](../grooming/NEXORA_P0A_SPRINT_01_GROOMING.md) | Status | Prasyarat nyata yang masih kurang |
| --- | --- | --- |
| TL-S1-01 · Sahkan batas irisan dan kontrak kerja | **Terbuka** | PO/Ops menetapkan satu antrean dan sumber status (Q-02), BA menentukan pintu masuk `New → Manual Triage` tanpa AI (Q-01), matriks peran (Q-06/Q-08) ditinjau, termasuk aturan lead/PIC (Q-03) dan receipt belum pasti (Q-04). Kaitan Roadmap `NX-001/002/003`; tidak ada persetujuan tersirat dari setup. |
| TL-S1-02 · Verifikasi demo P0A dengan bukti outcome dan denial | **Tertahan** | Menunggu `FE-S1-08` dan build alur bisnis sebenarnya. Smoke foundation bukan bukti `AC-14.03`, dua tenant produk, race, revoke, atau rollback bisnis. |
| TL-S1-03 · Siapkan dan tinjau bukti kontrol, pemulihan dan kapasitas | **Tertahan** | Menunggu `TL-S1-02` dan `FE-S1-09` hingga `FE-S1-13`. Security/Privacy/SRE perlu menyetujui batas load, retensi, RTO/RPO dan rencana restore; `AC-13.06`, `AC-14.06`–`AC-14.09`, `AC-18.05` dan `AC-18.06` belum diuji. |

**Keputusan berikut:** konfirmasi apakah NEXORA menjadi sumber status tunggal untuk satu antrean uji sintetis atau mengikuti ITSM yang sudah ada. Opsi pertama menekan risiko dua sumber status; opsi kedua membutuhkan kontrak integrasi dan peninjauan scope sebelum build. Lalu selesaikan mekanisme triase manual dan kebijakan role bersama PO/BA. PostgreSQL, IdP, hosting Git dan deployment tetap keputusan terpisah.

Acuan: [Roadmap 15](../final-for-po-review/15_DEVELOPMENT_ROADMAP_SPRINTS.md), [Backlog 16](../final-for-po-review/16_TASK_BREAKDOWN_BACKLOG.md), [Release 18](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md). BA tetap Draft dan 89 UAT P0A tetap **Belum diuji**.

## Hasil eksekusi

- [Log npm run check](../../outputs/sprint0-tl-verification/check.log): exit 0, 4 tes statis dan 2 tes API lulus; typecheck, lint, format, dan build FE/BE lulus.
- [Log npm run test:e2e](../../outputs/sprint0-tl-verification/e2e.log): exit 0, Edge 159.0.4402.55, viewport 390×844 tanpa overflow horizontal, keyboard retry dan UI offline/pulih terbukti, tanpa uncaught page error. Penolakan koneksi yang tercatat adalah bagian dari uji saat API milik test dihentikan.
- Node 24.22.3 (Krypton). Tidak ada pemasangan ulang dependency, perubahan sistem, atau pengujian produk.
