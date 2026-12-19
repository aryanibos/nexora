# NEXORA

NEXORA dirancang untuk menangani laporan internal: User mengirim laporan, peninjau memulai triase, PIC mengerjakan tiket, dan Team Lead memverifikasi hasil. Fokus P0A adalah **satu antrean privat dengan data sintetis**. Sistem ITSM yang sudah ada tetap menjadi sumber kebenaran untuk laporan operasional.

> **Status:** Fondasi lokal dapat dijalankan. Aplikasi saat ini hanya menampilkan status koneksi React/Vite ke Fastify. Login, penyimpanan tiket, database, dan pilot belum berjalan. Kandidat intake untuk `TL-S1-01` diuji terpisah dan belum terhubung ke API.

[Dokumentasi](docs/README.md) · [Status pekerjaan](docs/task-breakdown/status.md) · [Master PRD](docs/business/prd.md)

## Setup development

Prasyarat: Git, **Bun 1.4.3** untuk instalasi dan skrip, serta **Node 24 LTS** untuk runtime dan pengujian.

```sh
git clone https://github.com/aryanibos/nexora.git
cd nexora
git switch dev
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

| Alamat lokal | Fungsi |
| --- | --- |
| [127.0.0.1:4173](http://127.0.0.1:4173/) | Web |
| [127.0.0.1:4173/api/health](http://127.0.0.1:4173/api/health) | Proxy health dari web |
| [127.0.0.1:4174/health](http://127.0.0.1:4174/health) | Fastify liveness |

Tidak perlu database, akun, atau file `.env` untuk menjalankan fondasi. Jika port terpakai, set `NEXORA_WEB_PORT` dan `NEXORA_API_PORT` di sesi shell. Nilai `0` meminta port kosong dari OS; alamat aktual dicetak di terminal. Hentikan launcher dengan **Ctrl+C**. Lihat [konfigurasi lokal](docs/coding-standard/02-local-foundation.md).

## Verifikasi

| Perintah | Cakupan |
| --- | --- |
| `bun run check` | Typecheck, lint, format, tes konfigurasi/health/kontrak dan build FE/BE |
| `bun run test:contracts` | Verifikasi baseline, operasi OpenAPI usulan dan integritas lockfile |
| `bun run test:e2e` | Browser smoke via Edge/Chrome yang sudah tersedia; atur `NEXORA_BROWSER_EXECUTABLE` jika tidak terdeteksi |

Tes fondasi tidak menggantikan [UAT produk](docs/uat/README.md).

## Stack dan struktur

| Lokasi | Teknologi dan isi aktual |
| --- | --- |
| [`apps/web/`](apps/web/) | React + Vite; shell dan indikator koneksi |
| [`apps/api/`](apps/api/) | Fastify + TypeScript; liveness dan kandidat intake terisolasi |
| [`tooling/`](tooling/) | Launcher, pemeriksaan kontrak, dan Playwright smoke |
| [`docs/`](docs/README.md) | PRD, desain, API, backlog, QA, dan release gates |
| [`review/`](review/EXECUTIVE_REVIEW.md) | Review independen; temuan tidak otomatis menjadi keputusan |

PostgreSQL, OIDC, sesi server, dan undangan privat adalah [arah desain uji lokal](docs/decisions/2026-12-18-p0a-local-foundation-decisions.md), bukan komponen yang sudah terpasang.

## Kontribusi

Ambil satu kartu dari [Task Breakdown](docs/task-breakdown/_index.md). Gunakan satu branch dan satu PR ke `dev`; `main` khusus rilis. Ikuti [alur kerja](docs/development-guide/_index.md) dan [template PR](.github/pull_request_template.md). Jangan gunakan data nyata dalam test fixture atau bukti.

## Kandidat P0A sintetis (opsional)

`bun run dev` tetap menjalankan pondasi tanpa API bisnis. Untuk menguji jalur kandidat,
siapkan Node 24, Bun sesuai lockfile, serta PostgreSQL lokal (`initdb` dan `pg_ctl`).
Jika binary bukan di PATH, atur `NEXORA_PG_BIN`; gunakan `NEXORA_PG_SHARE` hanya jika
distribusi PostgreSQL membutuhkan path share eksplisit. Jalankan:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev:p0a
```

Buka `http://127.0.0.1:4173/p0a` dan pilih **Masuk dengan OIDC lokal**. IdP lokal
menyediakan persona sintetis: `reporter`, `dispatcher`, `pic`, `lead`, dan
`outsider` (kontrol workspace B). Persona bukan akun kantor; tidak perlu
password eksternal. Hanya gunakan teks sintetis. Proses membuat cluster PostgreSQL
sementara dengan SCRAM pada loopback, dan menghapusnya saat shutdown normal. Tidak
menerima database bersama atau IdP eksternal. Cluster ini tidak membuktikan kebijakan
retensi atau pemulihan produksi.

Tetapkan `NEXORA_BROWSER_EXECUTABLE` ke Chromium yang dapat diluncurkan dalam sandbox
untuk `bun run test:p0a:oidc` (browser, IdP, API, PostgreSQL) dan
`bun run test:p0a:web` (browser dengan respons fixture). Jalankan
`bun run test:p0a:pg` untuk kontrol transaksi pada PostgreSQL lokal. `bun run test:p0a:restore` membutuhkan
`pg_dump` dan `pg_restore` dari distribusi yang sama dan memakai dua cluster sementara.
Lihat [register bukti dan batas](docs/qa/p0a-closure-evidence.md): ini bukan G2, demo resmi, atau UAT.
