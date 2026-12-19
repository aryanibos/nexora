# 03 | Struktur workspace

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

| Lokasi | Pemilik | Isi aktual |
| --- | --- | --- |
| apps/web/ | FE | Shell UI dan status koneksi. |
| apps/api/ | BE | Fastify dan liveness lokal. |
| tooling/ | Tech Lead/QA | Launcher, kontrak statis, dan smoke test browser. |

Dua workspace dikelola Bun pada revisi dengan `bun.lock`. Repositori memakai `dev` untuk integrasi dan `main` untuk rilis; layout tidak menentukan hosting produk atau deployment. [Modul rancangan](05-module-definitions.md) terpisah dari implementasi lokal.
