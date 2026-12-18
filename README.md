# NEXORA

Untuk produk, BA, QA, dan keputusan: **[Buka indeks dokumentasi](docs/README.md)**.

README ini untuk menjalankan **pondasi Sprint 0 lokal**. React/Vite menunjukkan status koneksi ke Fastify. Belum ada login, tiket, database, integrasi, atau data pengguna.

## Jalankan di Windows

Dari direktori NEXORA, gunakan **Node 24 LTS**. Toolchain yang diuji di TeamOs-PC: **Node 24.22.3 (Krypton)**, **npm 11.12.1**. Jika `node --version` sudah menunjukkan Node 24, langsung jalankan:

```powershell
npm.cmd ci --ignore-scripts --no-audit
npm.cmd run dev
```

Di TeamOs-PC, Node yang dipasang secara sistem bisa berbeda. Untuk menjalankan versi LTS lokal yang sudah ada tanpa mengubah pengaturan sistem, gunakan blok ini dalam satu sesi PowerShell:

```powershell
$runtime = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin'
$npmCli = Join-Path $env:ProgramFiles 'nodejs\node_modules\npm\bin\npm-cli.js'
$previousPath = $env:Path
try {
  $env:Path = "$runtime;$previousPath"
  $node = Join-Path $runtime 'node.exe'
  & $node --version
  & $node $npmCli ci --ignore-scripts --no-audit
  if ($LASTEXITCODE -ne 0) { throw 'npm ci gagal' }
  & $node $npmCli run dev
} finally {
  $env:Path = $previousPath
}
```

Buka **http://127.0.0.1:4173** dari komputer ini. Fastify mengikat hanya **http://127.0.0.1:4174/health**. Vite hanya meneruskan path `/api/health` ke Fastify; endpoint bisnis tidak terpasang. Gunakan **Cek kembali** untuk memeriksa ulang proses API. Hentikan kedua proses milik launcher dengan **Ctrl+C**. Jika port bentrok, pilih dua port yang berbeda lewat `NEXORA_WEB_PORT` dan `NEXORA_API_PORT` pada sesi ini. Nilai `0` meminta port kosong dari OS; lihat alamat yang dicetak di terminal.

## Verifikasi

```powershell
npm.cmd run check
npm.cmd run test:e2e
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

Tidak ada repo Git, branch, CI, atau deploy yang dibuat oleh scaffold ini.
