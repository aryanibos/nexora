# Development Guide | Satu kartu, satu PR

| Langkah | Bukti sebelum lanjut |
| --- | --- |
| Ambil kartu | ID kartu, scope, prasyarat dan AC cocok dengan [tracker](../task-breakdown/_index.md). Bila kontrak masih usulan, batasi kerja pada review atau kandidat terisolasi. |
| Implementasi | Branch berasal dari `dev`. Perubahan punya pemilik jelas dan hanya mencakup kartu yang diambil. |
| Verifikasi lokal | Jalankan `bun run check` dan tes khusus kartu. Untuk perubahan UI, periksa keyboard, error, dan viewport; lampirkan bukti sintetis. |
| Review dan perbaikan | Reviewer independen memeriksa commit yang sama. Selesaikan temuan dan ulangi tes yang terpengaruh. |
| Push dan PR | Isi [template PR](../../.github/pull_request_template.md). Targetkan `dev`; gunakan draft bila pemeriksaan, approval, atau prasyarat masih terbuka. |
| Merge dan tutup | Pastikan CI yang berlaku, persetujuan kartu dan review untuk commit yang akan di-merge tersedia. Verifikasi commit merge di `dev`, lalu hapus branch kartu yang sudah merge. Perbarui status kartu hanya jika syarat done-nya terpenuhi. `main` dikhususkan untuk rilis Tech Lead. |

**Pisahkan bukti:** tes lokal bukan CI; tes kandidat bukan bukti runtime; smoke health bukan UAT. Tidak ada merge, pilot, atau deploy hanya karena dokumen dirapikan.

[Standar kode](../coding-standard/_index.md) · [Checklist review](../code-review-checklist/_index.md) · [Gate rilis](../deployment-plan/_index.md)
