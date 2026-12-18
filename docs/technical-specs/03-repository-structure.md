# 03 | Struktur workspace

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

| Lokasi | Pemilik | Isi aktual |
| --- | --- | --- |
| apps/web/ | FE | Shell UI dan status koneksi. |
| apps/api/ | BE | Fastify dan liveness lokal. |
| tooling/ | Tech Lead/QA | Launcher, kontrak statis, dan smoke test browser. |

Dua npm workspace dalam satu direktori lokal. Tidak ada Git, remote, CI atau deploy yang dipilih oleh layout ini. [Modul rancangan](05-module-definitions.md) terpisah dari implementasi lokal.
