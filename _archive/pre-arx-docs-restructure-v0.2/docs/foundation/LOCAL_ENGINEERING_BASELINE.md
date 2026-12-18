# Standar kerja engineering lokal

**Berlaku untuk:** pondasi Sprint 0 di TeamOs-PC. Standar produk P0A belum disahkan. Lihat [ADR-0001](../adr/0001-local-foundation-stack.md) untuk keputusan yang sudah diambil.

## Pembagian tanggung jawab

| Jalur | Tanggung jawab | Batas |
| --- | --- | --- |
| **FE · `apps/web`** | Antarmuka, keyboard, status koneksi dan pesan gagal yang bisa dipahami. | Tidak menetapkan izin, memvalidasi business rule, atau mengubah status tiket. |
| **BE · `apps/api`** | Proses Fastify dan kontrak liveness lokal. | Tidak membuat tampilan, auth, persistence, data tenant, atau route produk. |
| **Tech Lead/QA · `tooling/`** | Launcher, pemeriksaan kontrak dan browser smoke. | Menyiapkan bukti perubahan lokal; tidak mengesahkan requirement atau rilis. |

**Sambungan:** UI mengecek `/api/health`; Vite meneruskan ke `/health` di Fastify. Keduanya hanya bind ke `127.0.0.1`. Health tidak membuktikan kesiapan DB/auth. Saat API gagal, tampilkan gagal, bukan status sehat yang tersimpan.

**Toolchain dan lingkungan:** gunakan Node 24 LTS, npm 11, dan lockfile. Lifecycle scripts instalasi nonaktif; dependency berasal dari registry npm resmi. [Contoh env](../../.env.example) tidak dimuat otomatis. Pilih port dari sesi PowerShell bila perlu; jangan menyimpan secret, memasang dependency baru, atau mengubah pengaturan global tanpa review.

## Verifikasi sebelum handoff

| Perintah | Bukti |
| --- | --- |
| `npm run check:fast` | Typecheck FE/BE, lint, tes desain/lockfile dan tes health. |
| `npm run check` | Pemeriksaan cepat, format check dan build dua workspace. Ini tidak memublikasikan aplikasi. |
| `npm run test:e2e` | Browser terisolasi: UI normal/offline/pulih, keyboard dan semua proses milik pengujian ditutup. |
| `npm run dev` | Launcher standar, URI UI/proxy/API dapat diakses, lalu Ctrl+C dan pengecekan port yang dilepas. |

Catat perintah, versi, exit code, bukti yang ditinjau dan keterbatasannya. [Status kartu TL](TECH_LEAD_CARD_STATUS.md) memuat hasil aktual yang sudah ada.

## Checklist review perubahan

- [ ] Perubahan terikat scope, jalur FE/BE yang jelas, dan pemeriksaan yang bisa dijalankan ulang.
- [ ] Lockfile konsisten; tidak ada secret, credential, data pengguna, atau route bisnis tambahan.
- [ ] Runtime hanya loopback; profil browser dan proses uji terisolasi. Cleanup tidak menyentuh server lain.
- [ ] Matriks kontrak, 27 sumber yang dipin, dan status persetujuan tidak berubah. Jika sumber disepakati berubah, review baseline secara eksplisit; jangan mengganti hash agar tes hijau.
- [ ] Hasil bukan klaim lulus UAT, otorisasi produksi, atau sign-off G2/G3.

[Standar produk usulan](../final-for-po-review/13_CODING_STANDARDS.md) dan [grooming P0A](../grooming/README.md) bukan pengganti hasil smoke. Hook, Git, CI, vendor, identitas, database, dan deployment tetap di luar scope lokal.

[Engineering](README.md) · [Indeks dokumentasi](../README.md)
