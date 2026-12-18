# Keputusan terbuka | Sprint 0 dan gate produk

**Versi:** 0.1  
**Status:** opsi historis sebelum pilihan stack. ADR-0001 telah memilih stack untuk pondasi lokal saja; keputusan produk tetap terbuka.  

**Pembaruan 18 Desember 2026:** sebagian pertanyaan di bawah sudah dipilih owner untuk **uji P0A lokal dengan data sintetis**, belum diimplementasikan: F-02 satu origin lokal, F-03 PostgreSQL lokal, F-04 OIDC lokal + sesi server + undangan privat sekali pakai, serta jendela receipt 24 jam, retensi 7 hari dan batas teks 120/2.000. Rincian di [keputusan pondasi uji lokal](2026-12-18-p0a-local-foundation-decisions.md); tabel di bawah dipertahankan sebagai catatan opsi historis. Keputusan produk, G1/G2/G3 dan deployment tetap terbuka.

## 1. Keputusan pertama: stack FE dan BE

**Rekomendasi usulan F-01:** FE React + Vite (TypeScript), BE Fastify REST (TypeScript), Node rilis LTS yang didukung dan npm sebagai kandidat tooling. Satu repositori proyek, dengan kepemilikan dan direktori FE/BE terpisah, API sebagai batas. Pertimbangannya: alur pertama web privat dan autentikasi; tidak ada kebutuhan SSR publik di P0A, kontrak REST yang sudah ada bisa dipakai lintas FE/BE, dan aturan tiket tetap terpusat di BE. Ini **pilihan untuk dikonfirmasi**, bukan isi PRD maupun janji library/version. [Vite](https://vite.dev/guide/), [Fastify](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/) dan [siklus Node](https://nodejs.org/en/about/previous-releases) adalah acuan kemampuan, bukan sumber keputusan internal.

| Opsi | Manfaat dan trade-off yang perlu ditimbang |
| --- | --- |
| A. React/Vite + Fastify REST, Node/npm | Pisah kepemilikan FE/BE dan bisa berangkat dari kontrak API. Perlu menyepakati sesi/cookie dan dev origin serta wiring UI↔API; hindari arsitektur dua service deploy sebelum ada alasan. |
| B. Next.js TypeScript dengan server web/API | Satu framework memudahkan batas browser/server dan pengemasan awal. Risiko logika domain masuk route/UI; kontrak REST dan track BE harus tetap mandiri dari rendering. Jangan memilih hanya karena framework sudah familiar dari proyek lain. [Panduan Next.js](https://nextjs.org/docs/app/guides/backend-for-frontend). |
| C. Stack pilihan pengguna | Beri alasan terhadap keterampilan tim dan dukungan di lingkungan yang disetujui. Wajib bisa menunjukkan API contract, auth/tenant, transaksi audit/receipt, testability dan pemulihan yang setara. |

**Tanya berurutan, bukan sekaligus:** pilih A/B/C untuk arah FE/BE. Konfirmasi batas arsitektur dan kepemilikannya; sesudah itu bahas datastore, identity, tooling dan risiko lain. Jangan memakai `Node v25.9.0` sebagai pin hanya karena terpasang. Kunci versi ketika tim dan lingkungan target disepakati.

## 2. Urutan keputusan lanjutan

| ID | Pertanyaan setelah F-01 | Rekomendasi bersyarat dan konsekuensi | Pemilik peninjauan |
| --- | --- | --- | --- |
| F-02 | Di mana batas FE, BE, data dan source of truth? | Ikuti [AD-01](../technical-specs/02-architecture.md): satu aplikasi web/API modular, satu sumber status, tidak ada worker di P0A. FE membaca kontrak terverifikasi, router BE tidak menjalankan aturan atau mengakses penyimpanan langsung. Jika ITSM harus menjadi sumber status, selaraskan G1/G2 dulu; jangan buat dual-write. | PO/Ops + Tech |
| F-03 | Datastore apa yang dapat membuktikan tenant isolation dan commit atomik? | PostgreSQL adalah kandidat AD-02, dengan constraint antar-tenant yang tepat, transaksi untuk data bisnis/event/audit/receipt, dan lapisan kontrol data yang diuji. Pilihan lain perlu bukti setara; simpan pendekatan migrasi, seed/reset dev terisolasi dan rollback kompatibel. Tidak menyediakan atau menyalakan DB sekarang. | Tech/Data, Security, SRE |
| F-04 | Bagaimana identitas privat dan authority bertindak? | Kandidat AD-03: OIDC terverifikasi jika tersedia dan diizinkan, tanpa provider spesifik sekarang. Scope diputus server, hak dicek ulang saat commit, role inti terpisah. Tanpa OIDC/dev IdP yang sah, hanya smoke terisolasi tanpa log-in sungguhan; jangan menganggap fixture sukses sebagai izin akses. | Security/Privacy, PO/Ops |
| F-05 | Bagaimana test harness, formatter/linter, paket dan hook diaktifkan? | Setelah stack disahkan, pin runtime/lockfile dan definisikan typecheck, lint, format check, unit/integration, build, e2e ringan terpisah; tinjau toolchain sesuai standar aktual. Hooks baru setelah repo/owner/izin jelas. Jangan mengerjakan CI/proteksi GitHub sebagai efek samping setup. | Tech FE, Tech BE, QA |
| F-06 | Endpoint apa yang boleh dijadikan placeholder? | Usulkan hanya readiness dasar lokal dengan bentuk yang disepakati atau fixture kontrak tanpa server. Jangan mount API bisnis, login atau endpoint reset data; draft API 10 belum mendeklarasikan health/reset. Jika health dipilih, buktikan hanya liveness scope lokal, tidak mengumumkan rahasia atau mengklaim DB/auth hidup. | Tech/SRE + QA/Security |
| F-07 | Kapan layak build dan apa batas runtime? | Pakai [Roadmap 15](../task-breakdown/roadmap.md) dan [Release 18](../deployment-plan/02-release-gates-rollback.md). G2 memerlukan approval scope, role/state/API/event/tenant, keputusan ADR dan evidence plan. G3 untuk bukti hasil aktual sintetis; bukan izin data nyata atau deploy. | PO, Tech, Security/Privacy, QA/Ops |

**Tertahan untuk aturan bisnis:** jendela receipt Q-04, batas field/retensi Q-05, sisa Q-06 tentang akses tenant dan kontrak Q-08 tetap terbuka. [Paket desain sintetis yang dipilih](2026-12-17-p0a-recommendations-for-review.md) tidak diterapkan oleh scaffold dan tidak mengesahkan gate formal, identitas, data atau deployment.

## 3. Contoh seam untuk diskusi, belum dibuat

Gunakan intake `createTicket` sebagai contoh pembagian, bukan pertama-tama mengimplementasikannya. Nama direktori ini ilustrasi; pilih nama nyata lewat F-02 sebelum membuat file.

```text
frontend/
  features/intake/
    contract-client       (permintaan API dan pemetaan error; tidak punya aturan otorisasi)
    view                  (form/report, receipt, loading dan outcome belum terkonfirmasi)
backend/
  modules/intake/
    transport             (validasi DTO, auth context, response envelope)
    service               (satu entry point aturan intake; tidak tahu framework UI)
    repository            (simpan domain/event/audit/receipt dalam batas transaksi)
    tests                 (skenario fixture sintetis dan hasil penyimpanan teramati)
contracts/
  reference              (rujuk OpenAPI yang disahkan; jangan duplikasi definisi)
```

**Dua opsi interface:** (A) service intake menerima intent dan authority eksplisit, dengan adapter persistence yang memegang commit atomik; ini rekomendasi karena unknown receipt/audit tidak tersebar ke router. (B) router memanggil layanan tiket, event dan receipt secara terpisah; lebih cepat untuk demo sederhana, tetapi tanpa satu transaction owner hasil setengah sukses sulit dibuktikan. Catat keputusan dan review bukti invariant sebelum menggeneralisasi seam. Contoh tidak mengekspos API, sumber kredensial, atau daftar role nyata.



[ADR lokal](2026-12-17-adr-0001-local-foundation-stack.md) · [Kartu Sprint 0](../task-breakdown/sprint-0.md).
