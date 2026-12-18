# ADR-0001 | Stack pondasi lokal NEXORA

**Status:** Diterima terbatas untuk scaffold sintetis lokal.  
**Tanggal keputusan:** 2026-12-17.  
**Pengambil keputusan:** owner NEXORA.  
**Cakupan:** Sprint 0; tidak mengotorisasi implementasi fitur P0A atau mengubah status G2/G3.  

## Konteks

[Arsitektur 08](../technical-specs/02-architecture.md) mengusulkan aplikasi web/API modular dan kandidat PostgreSQL; framework dan runtime dibiarkan terbuka. [Persiapan Sprint 0](../technical-specs/_index.md) adalah snapshot sebelum pilihan. Owner kemudian memilih opsi “Pakai React/Vite + Fastify”, dengan TypeScript dan Node LTS untuk pondasi lokal.

## Keputusan

- Frontend React/Vite/TypeScript dan backend Fastify REST/TypeScript, dipisah sebagai dua npm workspace di satu direktori proyek. Struktur workspace lokal bisa dipindah tanpa mengubah spesifikasi produk. Tidak ada perubahan atau inisialisasi Git.
- Pengujian menggunakan Node 24 LTS yang sudah terpasang di runtime lokal, npm dan lockfile; dependency dipasang dari registry npm resmi, install lifecycle scripts dinonaktifkan.
- Satu route liveness `GET /health` dengan JSON tetap yang dihasilkan proses nyata, bertanda `scope: local-foundation` dan tanpa cache. Frontend mengonsumsi liveness melalui proxy dev same-origin yang hanya meneruskan `/api/health`. Bind keduanya ke IPv4 loopback. Tidak memakai atau menggantikan kontrak usulan `/api/v1`.
- Uji smoke hanya pada browser dan proses yang dimiliki runner, data kosong/sintetis. Tidak ada komunikasi eksternal dari smoke.

## Alasan dan konsekuensi

Kebutuhan pertama adalah web privat; aplikasi tidak membawa dependensi halaman publik atau SSR sekarang. React/Vite dan Fastify membuat batas antarmuka/layanan eksplisit dan memungkinkan kerja FE/BE terpisah. Opsi Next.js akan mengurangi integrasi awal, tetapi menyatukan framework rendering dengan boundary server. Konsekuensi pilihan ini: tata cara sesi/cookie, kontrak DTO, kewenangan dan cara membangun artefak tetap perlu dibahas sebelum masuk alur bisnis.

## Tetap terbuka

Keputusan F-02 s.d. F-07 yang berlaku pada [daftar keputusan](sprint-0-open-gates.md): source of truth dan arsitektur aplikasi, datastore, identitas, tenant dan transaksi, teknologi deploy, strategi data/pemulihan, dan gate persetujuan PO/BA/Security/QA. Status BA tetap Draft dan workbook UAT tetap belum diuji. Tidak ada endpoint auth, reset, tiket, AI atau queue, provisioning, maupun sistem/hook yang diaktifkan.

## Alternatif dan pertimbangan

Owner ditawari React/Vite + Fastify atau Next.js, dengan opsi stack sendiri. Next.js dapat menyederhanakan pengemasan tetapi mengikat rendering dan boundary server lebih erat. Opsi terpilih menjaga pemisahan FE/BE dengan konsekuensi sesi dan wiring tetap perlu kontrak eksplisit. Pilihan itu tidak mencakup auth, database atau deploy.
