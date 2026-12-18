# P0A | Skenario draft Return, receipt dan data/grant

> **Status:** usulan skenario pendamping untuk review BA/QA, belum diuji. Bukan penambahan atau perubahan ID BA/UAT. Gunakan fixture teks sintetis pada satu antrean P0A; objek di luar scope hanya kontrol negatif.

## Q-09 Return

| Kasus calon | Langkah ringkas | Expected dan bukti |
| --- | --- | --- |
| PIC masih sah | Siapkan tiket `Resolved` dengan bukti, PIC dan versi terkini. Verifikator berizin memilih Return, mengisi alasan dan konfirmasi. | `In Progress`, PIC sama, alasan dan aktor tercatat; event/audit/receipt konsisten. Bukti sebelumnya, waktu pertama, SLA awal dan receipt intake tetap. |
| PIC tidak lagi sah | Gunakan tiket `Resolved` serupa; cabut kelayakan PIC sebelum commit. Verifikator masih berizin melakukan Return. | `Manual Triage`, PIC aktif kosong, penugasan lama tidak dilanjutkan. Histori utuh, tidak ada assignment baru atau transfer. |
| Ditolak | Ulangi dengan alasan kosong, verifikator tidak berizin, atau versi usang pada fixture terpisah. | Tidak ada perubahan status, penugasan atau receipt sukses; akses di luar scope tidak mengungkap data. |

Rujukan: [Q-09](../../decisions/2026-12-17-q09-p0a-return.md), AC-11.02/.03 dan AC-18.03. FE-S1-07/08, BE-S1-08 dan TL-S1-02.

## Q-04 Receipt

| Kasus calon | Langkah ringkas | Expected dan bukti |
| --- | --- | --- |
| Timeout sesudah commit | Simulasikan hilangnya respons intake/assignment setelah satu commit. Cek receipt dengan intent asli sebelum menawarkan replay. | Receipt mengonfirmasi satu efek dan status yang tersimpan. Tidak ada request mutasi baru, receipt kedua atau kunci hasil otomatis. |
| Belum ada bukti atau izin hilang | Siapkan lookup yang belum menemukan receipt, atau akun yang aksesnya dicabut. Periksa kembali lookup dari scope yang benar. | Tidak mengklaim sukses atau membuktikan belum commit dari `404`. Tidak ada kunci baru atau replay otomatis. Jika policy kelak membolehkan replay, hanya intent/kunci/payload identik yang digunakan. |

Rujukan: [Q-04](../../decisions/2026-12-17-q04-p0a-receipt-first.md), AC-03.07, AC-20.01–.07. BE-S1-04, FE-S1-02/03/05 dan TL-S1-02.

## Q-05 dan Q-06 Data dan grant

- Isi laporan/bukti dengan teks sintetis sesuai field yang tersedia. Attachment tidak ditawarkan atau disimpan. Jangan baca isi URL, menyimpan secret, atau memakai data nyata; bukti uji hanya mencatat aturan yang berlaku, bukan isi sensitif.
- Uji pengguna dengan izin triase saja, penugasan saja, verifikasi saja, dan akun rangkap Team Lead/PIC dengan grant terpisah. Hak satu tindakan tidak memberi hak tindakan lain. Pakai [usulan penugasan Q-06](p0a-assign-eligible-pic.md) dan [usulan penutupan Q-03](p0a-team-lead-verification.md) sebagai oracle tambahan, tanpa mengubah kasus BA/UAT.

Rujukan: [Q-05/Q-06](../../decisions/2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md), AC-03.02/.03/.08, AC-09.05, AC-11.07/.10, AC-18.03. BE-S1-01/03/05/06/08, FE-S1-02/04/05/07 dan TL-S1-02.
