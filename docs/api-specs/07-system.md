# 07 | Health proses lokal

> **Status:** Terverifikasi lokal; bukan readiness produksi.

- **Request:** GET /health pada Fastify loopback. Vite mem-proxy GET /api/health.
- **Response 200:** `application/json` persis berisi `{"status":"ok","scope":"local-foundation"}`; `Cache-Control: no-store`. Adapter FE tidak mengikuti redirect dan tidak menerima status sukses lain, HTML, JSON rusak, atau field tambahan sebagai bukti sehat.
- **Batas:** tidak menyentuh database atau auth. Tidak ada reset-state atau route bisnis.
- **Bukti:** [status kartu](../task-breakdown/status.md) mencatat health, offline/pulih dan cleanup. Endpoint ini bukan salah satu dari 19 operasi usulan.
