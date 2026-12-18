# 12 | Endpoint operasional

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

[GET /health](../api-specs/07-system.md) terverifikasi sebagai liveness lokal, bukan readiness DB atau auth. Vite hanya meneruskan /api/health untuk shell.

Tidak ada reset-state, probe produksi, job, endpoint bisnis atau integrasi yang dipasang. Rancangan produk memerlukan keputusan terpisah.
