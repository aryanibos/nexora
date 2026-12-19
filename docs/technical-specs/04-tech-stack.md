# 04 | Stack dan tooling

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

**Dipilih lokal:** TypeScript, React/Vite, Fastify REST, Node 24 LTS sebagai runtime, dan Bun 1.4.3 sebagai pengelola paket dan skrip. [ADR-0001](../decisions/2026-12-17-adr-0001-local-foundation-stack.md) dan [standar lokal](../coding-standard/02-local-foundation.md) menjelaskan batas.

**Belum dipilih untuk produk:** datastore (PostgreSQL masih kandidat), vendor/IdP, rancangan CI dan hosting produksi, deployment dan target layanan. Pilihan framework lokal tidak menutup keputusan tersebut.

**Pembaruan uji lokal (18 Desember 2026):** untuk uji P0A lokal sintetis owner memilih PostgreSQL lokal, OIDC lokal, sesi di server (cookie `HttpOnly`) dan undangan privat sekali pakai. Belum diimplementasikan; pilihan produk/IdP/hosting/deployment tetap terbuka. Lihat [keputusan pondasi uji lokal](../decisions/2026-12-18-p0a-local-foundation-decisions.md).
