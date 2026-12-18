# P0A | Batas produk, demo pertama, dan aturan input

**19 Desember 2026 (WIB) · Pemutus: John.** Keputusan produk untuk uji P0A sintetis. Keputusan ini tidak menutup G2, tidak mengesahkan perubahan AC atau OpenAPI, dan tidak membuka merge PR #1.

| Keputusan | Yang disetujui |
| --- | --- |
| Q-02 · Pencatat resmi | NEXORA menjadi pencatat resmi hanya untuk **satu antrean uji sintetis P0A**. Workspace kedua hanya kontrol negatif untuk penolakan lintas workspace. ITSM tetap pencatat tiket nyata, tanpa sinkronisasi atau penulisan ganda. |
| Q-11 · Katalog rute | Demo pertama memakai katalog rute sintetis berversi yang disiapkan. Uji pemilihan antrean dan PIC yang layak tetap berlaku. Editor panduan, publikasi versi, dan riwayat perubahan tidak menahan demo pertama. |
| Q-07/Q-12 · Demo dan bukti minimum | Satu build yang sama memperlihatkan laporan masuk, triase, pengerjaan PIC, dan verifikasi. Buktikan dua cabang Return, penolakan lintas workspace, serta cek receipt setelah respons hilang tanpa tiket ganda. Reassign, reopen/cancel, dan tampilan laporan/audit lengkap menyusul. Jejak audit dari perubahan tetap wajib sejak awal. Ini batas demo, bukan penghapusan kriteria teknis atau rilis. |
| Q-05 · Input intake | Judul maks. **120** karakter, deskripsi maks. **2.000** karakter, dan teks yang hanya berisi spasi ditolak. Spasi yang ikut terkirim tetap dihitung. Prioritas opsional, tanpa lampiran. Detail penghitungan Unicode, pilihan nilai prioritas, dan batas bukti teks PIC masih bahan review BA/QA dan FE/BE. |

**Masih terbuka:** penyelarasan AC BA untuk triase manual, penugasan, verifikasi dan Return; bentuk akhir kontrak, validasi dan hasil tak pasti oleh FE/BE; grant, retensi, dan isolasi oleh Security/Data; oracle dan bukti aktual oleh QA; serta review/pengesahan G2 lintas fungsi. Bukti minimum yang disetujui belum dijalankan sebagai demo. Tidak ada perubahan runtime, OpenAPI, workbook BA/UAT, status kartu, atau deployment.

[Keputusan SoR sebelumnya](2026-12-17-q02-p0a-source-of-truth.md) · [Keputusan intake](2026-12-19-p0a-intake-replay-and-recovery.md) · [Register Q](open-questions.md) · [Sprint 1](../task-breakdown/sprint-1.md) · [G2](../deployment-plan/02-release-gates-rollback.md)
