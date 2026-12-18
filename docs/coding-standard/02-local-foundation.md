# 02 | Standar kerja pondasi lokal

**Berlaku untuk:** pondasi Sprint 0 di TeamOs-PC. Standar produk P0A belum disahkan. Lihat [ADR-0001](../decisions/2026-12-17-adr-0001-local-foundation-stack.md) untuk keputusan yang sudah diambil.

## Pembagian tanggung jawab

| Jalur | Tanggung jawab | Batas |
| --- | --- | --- |
| **FE · `apps/web`** | Antarmuka, keyboard, status koneksi dan pesan gagal yang bisa dipahami. | Tidak menetapkan izin, memvalidasi business rule, atau mengubah status tiket. |
| **BE · `apps/api`** | Proses Fastify dan kontrak liveness lokal. | Tidak membuat tampilan, auth, persistence, data tenant, atau route produk. |
| **Tech Lead/QA · `tooling/`** | Launcher, pemeriksaan kontrak dan browser smoke. | Menyiapkan bukti perubahan lokal; tidak mengesahkan requirement atau rilis. |

**Sambungan:** UI mengecek `/api/health`; Vite meneruskan ke `/health` di Fastify. Keduanya hanya bind ke `127.0.0.1`. Health tidak membuktikan kesiapan DB/auth. Adapter FE membedakan API tak bisa dicapai dan respons yang melanggar bentuk liveness; ia tidak mengikuti redirect. UI hanya melaporkan terhubung setelah menerima respons 200 JSON yang sesuai.

**Toolchain dan lingkungan:** gunakan Node 24 LTS dan Bun 1.4.3 dengan `bun.lock`. Lifecycle scripts instalasi nonaktif; dependency berasal dari registry npm resmi. [Contoh env](../../.env.example) tidak dimuat otomatis. Pilih port dari sesi PowerShell bila perlu; jangan menyimpan secret, memasang dependency baru, atau mengubah pengaturan global tanpa review.

## Verifikasi sebelum handoff

| Perintah | Bukti |
| --- | --- |
| `bun run check:fast` | Typecheck FE/BE, lint, tes desain/lockfile, tes port yang dipakai launcher/BE dan tes health. |
| `bun run check` | Pemeriksaan cepat, format check dan build dua workspace. Ini tidak memublikasikan aplikasi. |
| `bun run test:e2e` | Browser terisolasi: UI normal/offline/pulih, respons invalid/redirect tidak dianggap sehat, keyboard dan semua proses milik pengujian ditutup. |
| `bun run dev` | Launcher standar, URI UI/proxy/API dapat diakses, lalu Ctrl+C dan pengecekan port yang dilepas. |

Catat perintah, versi, exit code, bukti yang ditinjau dan keterbatasannya. [Status kartu TL](../task-breakdown/status.md) memuat hasil aktual yang sudah ada.



[Checklist review](../code-review-checklist/_index.md) · [Status bukti](../task-breakdown/status.md).
