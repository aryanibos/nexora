# Status bukti | Sprint 0 dan Tech Lead P0A

**Status:** Rekap bukti lokal. Bukan backlog resmi dan bukan persetujuan G2/G3.  

**Pondasi lokal selesai: 5 dari 5 kriteria dalam scope lokal.** Ini tidak mengesahkan TSD produk atau G1/G2/G3. Sprint 1 dan card bisnis belum diverifikasi.

## Sprint 0: paket pondasi lokal

ID berikut berasal dari [rencana Sprint 0](../decisions/sprint-0-open-gates.md); FE/BE tetap mempunyai pemilik fungsi terpisah. “Terverifikasi lokal” tidak mengubah status rilis, card P0A, atau BA.

| ID | Status | Bukti atau penahan |
| --- | --- | --- |
| S0-FDN-01 | **Lingkup lokal ditutup; keputusan produk terbuka** | [ADR-0001](../decisions/2026-12-17-adr-0001-local-foundation-stack.md), [Technical Specs](../technical-specs/_index.md) dan [README](../../README.md) mendokumentasikan stack, batas dan handoff lokal. Arsitektur/model data produk, identitas, hosting dan G2 tidak ditutup. |
| S0-FDN-02 | **Terverifikasi lokal** | Fastify hanya loopback; health 200, no-store, bentuk response tetap, tidak ada route bisnis/auth/reset. 2 tes API. |
| S0-FDN-03 | **Terverifikasi lokal** | Shell React/Vite memakai adapter health bertipe: hanya 200 JSON dengan bentuk yang tepat dianggap terhubung. Edge menolak empat respons nonkontrak, tidak mengikuti redirect dan kembali terhubung pada respons Fastify asli. Keyboard dan lebar 390 px lulus. Tidak ada login/data pengguna. |
| S0-FDN-04 | **Terverifikasi lokal** | `npm run dev`: UI `127.0.0.1:4173/`, proxy `4173/api/health` dan backend `4174/health` = 200. Keduanya hanya bind IPv4 loopback, dan proses/port dilepas setelah Ctrl+C (shell exit 1 karena interupsi). Smoke browser juga membuktikan API offline lalu pulih, dan teardown miliknya. |
| S0-FDN-05 | **Pagar lokal terverifikasi** | Node 24.22.3/npm 11.12.1; install lockfile offline bersih tanpa lifecycle script (81 paket) dan fresh build lulus. `npm run check` exit 0: typecheck/lint/format/build, 3 tes konfigurasi, 2 tes API dan 4 tes kontrak. Git, hook, CI dan remote tetap di luar scope. |

## Kartu TL P0A: belum dapat ditutup

| ID sesuai [grooming P0A](../decisions/2026-12-17-grooming-p0a.md) | Status | Prasyarat nyata yang masih kurang |
| --- | --- | --- |
| TL-S1-01 · Sahkan batas irisan dan kontrak kerja | **Dalam review** | [Paket review kontrak kerja P0A](tl-s1-01-p0a-review.md) dan [delta kontrak intake usulan](tl-s1-01-p0a-intake-contract-delta.md). Keputusan intake (perilaku, matriks respons, label ID tiket = `ticket_id`) sudah didokumentasikan; menunggu review FE/BE, penyelarasan BA/PO, akses Security, bukti QA dan persetujuan G2. Kaitan `NX-001/002/003`; belum membuka implementasi. |
| TL-S1-02 · Verifikasi demo P0A dengan bukti outcome dan denial | **Tertahan** | Menunggu `FE-S1-08` dan build alur bisnis sebenarnya. Smoke foundation bukan bukti `AC-14.03`, dua tenant produk, race, revoke, atau rollback bisnis. [Runbook demo dan lembar bukti](tl-s1-02-p0a-demo-runbook.md) tersedia; belum dijalankan. |
| TL-S1-03 · Siapkan dan tinjau bukti kontrol, pemulihan dan kapasitas | **Tertahan** | Menunggu `TL-S1-02` dan `FE-S1-09` hingga `FE-S1-13`. Security/Privacy/SRE perlu menyetujui batas load, retensi, RTO/RPO dan rencana restore; `AC-13.06`, `AC-14.06`–`AC-14.09`, `AC-18.05` dan `AC-18.06` belum diuji. [Rencana bukti kontrol](tl-s1-03-p0a-control-evidence-plan.md) tersedia; belum dijalankan. |

**Keputusan desain baru untuk uji lokal:** [rekap 18 Desember 2026](../decisions/2026-12-18-p0a-local-foundation-decisions.md), [perilaku intake dan receipt](../decisions/2026-12-18-p0a-intake-behavior-draft.md), dan [matriks respons intake](../decisions/2026-12-18-p0a-intake-response-matrix.md). PostgreSQL dan OIDC lokal, sesi di server, undangan privat, receipt 24 jam dan retensi sintetis 7 hari dipilih; belum diimplementasikan.

**Yang masih menahan Sprint 1:** review FE/BE atas delta kontrak intake (bentuk JSON final varian receipt GET, `field_errors`, prioritas 401/403/404, semantik replay, awal jendela 24 jam), penyelarasan BA/PO atas label ID tiket dan batas karakter, review Security/Data atas matriks grant dan pemulihan receipt, persetujuan G2, serta pemilihan produk OIDC lokal, umur sesi, skema/migrasi PostgreSQL dan mekanisme retensi 7 hari. Hosting Git, database dan IdP produksi, serta deployment belum disetujui. Rincian: [register pertanyaan terbuka](../decisions/open-questions.md).

Acuan: [Roadmap 15](roadmap.md), [Backlog 16](backlog.md), [Release 18](../deployment-plan/02-release-gates-rollback.md). BA tetap Draft dan 89 UAT P0A tetap **Belum diuji**.

## Hasil eksekusi

**Toolchain Bun pada [PR #1](https://github.com/aryanibos/nexora/pull/1):** Bun 1.4.3 dan Node 24.24.0 di cloud. Frozen install, `bun run check` (19 tes) dan 24 fixture schema lulus. Launcher Bun memberi HTTP 200 pada web, proxy dan health; browser E2E pada build cloud ini belum diverifikasi. Hasil ini tidak mengubah status UAT atau gate.

**Bukti historis di TeamOs-PC (sebelum Bun):** frozen install npm dari cache lokal, fresh build, launcher loopback serta cleanup, dan smoke Edge 159.0.4402.55 di viewport 390×844 dilaporkan lulus. Smoke mencakup retry via keyboard, status API offline/pulih, dan empat respons invalid/redirect. Log asli tidak ikut dalam checkout GitHub ini; ringkasan historis bukan bukti pengujian ulang kandidat saat ini.
