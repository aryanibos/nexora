# NEXORA

Untuk produk, BA, QA, dan keputusan: **[Buka indeks dokumentasi](docs/README.md)**.

README ini untuk menjalankan **pondasi Sprint 0 lokal**. React/Vite menunjukkan status koneksi ke Fastify. Belum ada login, tiket, database, integrasi, atau data pengguna.

## Jalankan di Windows

Gunakan **Bun 1.4.3** untuk instalasi dan skrip, serta **Node 24 LTS** untuk runtime Fastify/Vite dan pengujian yang sudah ada. Dari direktori NEXORA:

```powershell
bun --version
node --version
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Buka **http://127.0.0.1:4173** dari komputer ini. Fastify mengikat hanya **http://127.0.0.1:4174/health**. Vite hanya meneruskan path `/api/health` ke Fastify; endpoint bisnis tidak terpasang. Gunakan **Cek kembali** untuk memeriksa ulang proses API. Hentikan kedua proses milik launcher dengan **Ctrl+C**. Jika port bentrok, pilih dua port yang berbeda lewat `NEXORA_WEB_PORT` dan `NEXORA_API_PORT` pada sesi ini. Nilai `0` meminta port kosong dari OS; lihat alamat yang dicetak di terminal.

## Verifikasi

```powershell
bun run check
bun run test:e2e
```

- `check`: typecheck, lint, unit test konfigurasi port, tes liveness Fastify, tes kontrak, format check dan build dua workspace.
- `test:contracts`: cek offline dokumen rancangan, 27 sidik jari sumber, kontrak dan integritas lockfile. Ia tidak menjalankan route produk atau mengganti UAT.
- `test:e2e`: memakai Edge/Chrome yang sudah terpasang, tanpa unduh browser. Smoke membuka UI pada loopback, mengecek keyboard dan tampilan ponsel, menghentikan dan memulihkan API proses uji, menguji respons yang salah/redirect dengan fixture di browser, lalu menutup sumber daya miliknya. Jika browser berada di lokasi lain, set `NEXORA_BROWSER_EXECUTABLE` pada sesi ini.
- Status “terhubung” mengukur liveness proses, bukan readiness database, otorisasi atau kelulusan UAT. Tidak ada token, profil browser utama atau layanan eksternal yang dibutuhkan.

## Struktur kode

| Lokasi | Tanggung jawab |
| --- | --- |
| `apps/web/` | Frontend: tampilan placeholder dan status koneksi. |
| `apps/api/` | Backend: Fastify dan kontrak liveness lokal. |
| `tooling/` | Runner development, pemeriksaan kontrak dan browser smoke terisolasi. |

[Technical Specs](docs/technical-specs/_index.md) · [Standar kerja lokal](docs/coding-standard/02-local-foundation.md) · [ADR-0001](docs/decisions/2026-12-17-adr-0001-local-foundation-stack.md).

[Batas selesai Sprint 0 dan bukti verifikasi](docs/task-breakdown/status.md). Hasil ini tidak berarti Sprint 1 atau gate produk sudah selesai.

Scaffold ini tidak menyiapkan CI atau deployment.
