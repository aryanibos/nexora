# P0A | Register bukti kandidat penutupan TL

**Cakupan:** FE/BE prasyarat P0A, satu antrean sintetis A, workspace B kontrol negatif, lokal. Tidak ada data nyata, sinkronisasi ITSM, AI, deployment, demo resmi atau UAT. [Review desain TL-S1-01](../task-breakdown/tl-s1-01-p0a-implementation-review.md) memuat temuan yang harus diperiksa terhadap perubahan.

## Baseline yang diperiksa

Pada `c4f3954`, jalankan dari root checkout. Ini mengukur baseline sebelum integrasi, bukan head PR.

| Perintah | Hasil aktual | Yang **tidak** dibuktikan |
| --- | --- | --- |
| `python3 docs/api-specs/review/tl-s1-01/verify-active.py` | Exit 0; 35/35 fixture schema, 6/6 contoh korelasi receipt offline. | HTTP sebenarnya, commit atau cakupan akses. |
| `node --test tooling/p0a-demo-preflight.test.mjs` | Exit 0; 5/5 tes preflight. | Persetujuan reviewer atau demo. |
| `node tooling/p0a-demo-preflight.mjs docs/qa/fixtures/tl-s1-02-blocked.json` | Exit 1, **BLOCKED** sesuai fixture: digest build/kontrak/migrasi/fixture serta rujukan G2, izin demo dan FE-S1-08 tidak ada. | Kegagalan kesehatan aplikasi; fixture ini memang sengaja tertahan. |

## Pemeriksaan kandidat selama review

| Perintah | Hasil aktual | Batas |
| --- | --- | --- |
| `node --test apps/web/p0a-intake.test.mjs` | Exit 0; 8/8 pengujian helper frontend pada working tree selama review. | Termasuk tipe receipt, format respons, batas teks, dan journal sintetis. Tidak memakai browser/API/DB. Ulang pada tree final. |
| `bun run test:p0a:pg` | Bukti PostgreSQL lokal: isolasi A/B, receipt dan replay, dua cabang Return, pencabutan izin, race versi, dan rollback saat audit gagal. | Menjalankan adapter HTTP dengan persona fixture, bukan bukti OIDC browser atau izin demo. |
| `bun run test:p0a:web` | 2 alur Chromium dengan respons fixture: ketidakpastian intake dan assignment, reload, dan rekonsiliasi bukti tanpa kirim ulang. | Tidak memakai API/DB nyata pada tes ini. |
| `bun run test:p0a:oidc` | Alur Chromium → IdP OIDC lokal → API → PostgreSQL untuk create, triase, assignment, penyelesaian PIC, penutupan Lead dan kontrol workspace B. | IdP berisi persona sintetis. Tidak membuktikan undangan privat satu kali, pengelolaan akun atau kesesuaian kontrak seluruh P0A. |
| `bun run test:p0a:restore` | 1 uji pemulihan dari stream arsip ke cluster sintetis kedua, dengan receipt asli, satu audit/event, dan isolasi A/B setelah restore. | Bukan RTO/RPO, skenario bencana, retensi, rotasi, atau kontrol produksi. |

## Pisahkan jenis bukti

| Kartu | Bukti kandidat yang bisa diperiksa | Syarat penutupan yang tidak boleh diasumsikan |
| --- | --- | --- |
| TL-S1-01 | Diff desain, kontrak aktif, hasil review dan temuan terpisah dari status UAT. | Rujukan keputusan G2 dari fungsi berwenang untuk revisi yang dinilai. Persetujuan mengerjakan FE/BE tidak berarti G2 disahkan. |
| TL-S1-02 | Pengujian lokal lintas browser → API → DB pada build yang sama, dengan hasil grant/tiket, dua Return, rollback audit, receipt dan keyboard. Uji HTTP atau unit saja bukan FE-S1-08. | G2 dan izin demo yang merujuk build/kontrak, FE-S1-08 yang terverifikasi, dan hasil aktual skenario [runbook](../task-breakdown/tl-s1-02-p0a-demo-runbook.md) dinilai QA/TL serta PO/Ops. |
| TL-S1-03 | Untuk kontrol yang berjalan, rekam hitungan, durasi, hasil per kontrol dan batas cakupan. Laporkan pengukuran mentah tanpa menyebut lulus jika ambang masih berupa usulan. | TL-S1-02 dan FE-S1-09–13, Security/Privacy/SRE dan target yang disetujui, pemulihan serta pengukuran aktual di [lembar CE-01–06](p0a-control-evidence-worksheet.md). Tidak ada kelulusan G3 atau UAT otomatis. |

## Cara merekam hasil kandidat

1. Rekam commit atau tree yang diuji, digest build, kontrak, migrasi dan fixture **yang digunakan**, serta Node/Bun, PostgreSQL, browser dan waktu UTC. Jangan mengisi digest yang belum ada. Jalankan ulang bukti yang terdampak setelah rebase/perubahan.
2. Satu baris per skenario: `ID runbook atau CE · perintah · fixture · lapis yang diuji · hasil aktual · exit/status · artefak tersaring · peninjau`. Gunakan status `Lulus pada lapis yang diuji`, `Gagal`, `Tertahan`, atau `Belum dijalankan`. Untuk alur dengan fixture pengganti, sebut bagian yang digantikan.
3. Tunjukkan satu hasil positif dan kontrol negatif yang relevan. Tidak ada token, password, cookie, ID pribadi, data pelanggan, log mentah atau payload di PR. Hentikan jalur bila isolasi atau integritas audit tidak terbukti; jangan memperluas akses atau mengubah ambang agar lolos.
4. Hasil kandidat di atas berlaku pada lapisan yang diuji, bukan hasil demo resmi. Undangan privat satu kali, retensi terjadwal, rotasi, dan ambang kapasitas belum dibuktikan. BA dan 89 kasus UAT P0A tidak diubah.

[Acuan gate](../deployment-plan/02-release-gates-rollback.md) · [Status kartu](../task-breakdown/status.md) · [Rencana bukti kontrol](../task-breakdown/tl-s1-03-p0a-control-evidence-plan.md)

### Penyesuaian frontend dari Figma V2

Implementasi kandidat menggunakan frame Akses & laporan (Masuk, Pilih workspace, Buat laporan, Bukti penerimaan, dan intake mobile), Antrean tiket, dan Team Lead / Verifikasi. Palet, kepadatan, navigasi, status dan tata letak panel mengikuti desain. Konten menggunakan respons P0A lokal, bukan isi tiket dari mockup Figma. Enam ikon yang digunakan diekspor dari desain; pemberitahuan lisensi tersedia di `/lucide-license.txt`.

- Antrean menyaring hasil yang sudah dimuat menurut status dan judul/ID. Tidak mengklaim pencarian server, pagination, atau waktu pembaruan. Baris menampilkan waktu penerimaan dari API.
- Detail menampilkan riwayat yang tersedia dan bukti teks hanya dengan izin verifikasi. Aksi tidak ditampilkan ketika ID atau versi dari snapshot izin berbeda dari detail. Mutasi tetap diperiksa oleh server.
- Nama PIC/pelapor, konteks historis rinci saat Return, catatan internal, dan layar di luar alur sintetis tidak ditampilkan sebagai data atau aksi palsu. Undangan sekali pakai, demo resmi, G2, dan UAT tetap belum dinyatakan selesai.
- Bukti Chromium: alur 390 px dan 1216 px, fokus keyboard saat formulir berganti ke bukti dan kembali, pencarian ID, bukti untuk verifier, penolakan snapshot usang tanpa POST, dan alur OIDC–PostgreSQL. Pengujian tidak memakai data nyata atau deployment.
