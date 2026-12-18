# NEXORA | Keputusan dan Checklist Sprint 0

**Versi:** 0.1  
**Status:** Usulan yang belum disetujui. Tidak ada default yang dianggap terpilih.  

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
| F-02 | Di mana batas FE, BE, data dan source of truth? | Ikuti [AD-01](../final-for-po-review/08_SYSTEM_ARCHITECTURE.md): satu aplikasi web/API modular, satu sumber status, tidak ada worker di P0A. FE membaca kontrak terverifikasi, router BE tidak menjalankan aturan atau mengakses penyimpanan langsung. Jika ITSM harus menjadi sumber status, selaraskan G1/G2 dulu; jangan buat dual-write. | PO/Ops + Tech |
| F-03 | Datastore apa yang dapat membuktikan tenant isolation dan commit atomik? | PostgreSQL adalah kandidat AD-02, dengan constraint antar-tenant yang tepat, transaksi untuk data bisnis/event/audit/receipt, dan lapisan kontrol data yang diuji. Pilihan lain perlu bukti setara; simpan pendekatan migrasi, seed/reset dev terisolasi dan rollback kompatibel. Tidak menyediakan atau menyalakan DB sekarang. | Tech/Data, Security, SRE |
| F-04 | Bagaimana identitas privat dan authority bertindak? | Kandidat AD-03: OIDC terverifikasi jika tersedia dan diizinkan, tanpa provider spesifik sekarang. Scope diputus server, hak dicek ulang saat commit, role inti terpisah. Tanpa OIDC/dev IdP yang sah, hanya smoke terisolasi tanpa log-in sungguhan; jangan menganggap fixture sukses sebagai izin akses. | Security/Privacy, PO/Ops |
| F-05 | Bagaimana test harness, formatter/linter, paket dan hook diaktifkan? | Setelah stack disahkan, pin runtime/lockfile dan definisikan typecheck, lint, format check, unit/integration, build, e2e ringan terpisah; tinjau toolchain sesuai standar aktual. Hooks baru setelah repo/owner/izin jelas. Jangan mengerjakan CI/proteksi GitHub sebagai efek samping setup. | Tech FE, Tech BE, QA |
| F-06 | Endpoint apa yang boleh dijadikan placeholder? | Usulkan hanya readiness dasar lokal dengan bentuk yang disepakati atau fixture kontrak tanpa server. Jangan mount API bisnis, login atau endpoint reset data; draft API 10 belum mendeklarasikan health/reset. Jika health dipilih, buktikan hanya liveness scope lokal, tidak mengumumkan rahasia atau mengklaim DB/auth hidup. | Tech/SRE + QA/Security |
| F-07 | Kapan layak build dan apa batas runtime? | Pakai [Roadmap 15](../final-for-po-review/15_DEVELOPMENT_ROADMAP_SPRINTS.md) dan [Release 18](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md). G2 memerlukan approval scope, role/state/API/event/tenant, keputusan ADR dan evidence plan. G3 untuk bukti hasil aktual sintetis; bukan izin data nyata atau deploy. | PO, Tech, Security/Privacy, QA/Ops |

**Tertahan untuk aturan bisnis:** Q-01 transisi `New → Manual Triage` tanpa AI, Q-03 pemisahan lead/PIC, Q-04 kebijakan receipt/replay, Q-06 hak tenant dan Q-08 kontrak dari [grooming](../grooming/NEXORA_P0A_SPRINT_01_GROOMING.md) tetap terbuka. Tidak ada contoh scaffold yang mengunci pilihan ini.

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

## 4. Rencana scaffold setelah persetujuan

| Kartu contoh | Pendahulu | Hasil dan uji yang diharapkan |
| --- | --- | --- |
| S0-FDN-01 Finalkan keputusan dan dokumen teknis | F-01 sampai F-07 yang berlaku dan G2 | Versi, pilihan yang ditolak, owner dan batas lingkungan tercatat. TSD bernomor + indeks mencakup repo layout, stack, modul, data/security/identity, NFR, env dan integrasi. Sinkronkan US/AC/API seperlunya setelah BA/PO menyetujui; tidak menyatakan AC semula lulus. |
| S0-FDN-02 Shell BE lokal | S0-FDN-01 | Modul minimal sesuai scope smoke, default loopback, tanpa auth/data nyata; response fixture terpisah dari server produk. Kontrak liveness hanya dibuat jika disetujui. Uji bahwa build terbukti, respons cocok kontrak dan permintaan yang tidak dikenal tidak mendapat informasi privat. |
| S0-FDN-03 Shell FE lokal | S0-FDN-01 | Halaman berlabel “sintetis”, tanpa login, isi tiket nyata atau fitur workflow. Uji akses dasar dari entry point lokal. FE dan BE mengerjakan lane terpisah. |
| S0-FDN-04 Wiring smoke lokal | S0-FDN-02, S0-FDN-03 | Browser → shell → fixture BE, status sukses dan kegagalan basic yang teramati; tidak ada token, koneksi eksternal, atau write bisnis. Pemilik wiring adalah fungsi yang membuka seam terakhir; QA merekam bukti. |
| S0-FDN-05 Pagar engineering | S0-FDN-02, S0-FDN-03 | Skrip typecheck/lint/format/unit/integration/build dan e2e terisolasi, catat versi dan exit code dari mesin. Pisahkan `check:fast` dan e2e lokal/full bila tim sepakat. Hook hanya setelah repo dan permission jelas; CI/deploy proyek lain, bukan pekerjaan ini. |

**Bukti yang diminta sesudah eksekusi, belum tersedia:**

- [ ] Manifest/lockfile dipin; dependency ditinjau; format, lint, typecheck, unit/integration, dan build lulus dengan command dan exit code.
- [ ] Browser membuka entry point proyek di loopback, probe yang disetujui menampilkan fixture kontrak, route tak dikenal tidak membuka data. Tidak ada assurance produksi.
- [ ] Fixture lokal deterministik tanpa data nyata; jika ada test DB, ephemeral, schema dan credentials hanya untuk scope uji; teardown mematikan hanya proses yang dijalankan oleh harness.
- [ ] Catat batas versi, fixture, bukti QA dan rollback. Simpan standar/review checklist setelah struktur yang benar telah dibuat. Tidak menyentuh Seedbed atau ORBIT.

**Uji ulang persiapan saat sumber berubah:** parse manifest dan OpenAPI lokal; cek relative server, kecocokan operationId/method/path/fase terhadap tabel API 10, resolusi semua `$ref`, deklarasi header mutasi, serta sidik jari sumber dari akar proyek. [Manifest](FOUNDATION_MANIFEST.json) menyimpan hasil dan daftar sumber; validasi ini tidak menggantikan linter OpenAPI penuh, contract test runtime atau UAT. Tidak ada perintah build proyek sebelum runtimenya diputuskan.
