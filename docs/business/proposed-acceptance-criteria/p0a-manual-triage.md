# PROPOSED-AC-P0A-Q01 | Petugas memulai triase tanpa PIC

**Status:** usulan untuk review BA/PO, belum bernomor AC resmi, belum diuji. Satu skenario baru yang diusulkan, sebelumnya dirujuk sebagai calon P-01 dalam grooming. Dasar: [keputusan Q-01](../../decisions/2026-12-17-q01-p0a-manual-triage.md).

```gherkin
Given laporan web telah disimpan sebagai satu tiket New, tanpa PIC, dengan receipt awal New
  And petugas berwenang memulai triase di workspace dan antrean sintetis P0A
When petugas memilih "Mulai triase" pada versi tiket terkini
Then tiket menjadi Manual Triage dengan PIC tetap kosong
  And receipt penerimaan awal tetap menunjukkan New
  And perubahan tercatat dengan pelaku dan waktu pada event/audit
  And tindakan itu tidak membuat penugasan atau menjalankan AI
```

**Verifikasi penolakan yang diusulkan:** jika hak petugas tidak sah atau berubah, versi tiket stale, ataupun sistem inti gagal sebelum commit, jangan tulis status atau PIC baru maupun event/audit sukses, dan jangan tampilkan bukti keberhasilan. Penugasan tetap tindakan terpisah. Rincian actor/grant, pesan error, dan kontrak final menunggu Q-06/Q-08.

**Jejak:** `AC-03.01` (receipt awal), `AC-03.04` (bukti awal vs status aktual), `AC-07.04/.05/.06` (gagal/a11y), dan `AC-09.02` (penugasan setelah triase). `AC-07.01/.03` tetap P0B. Kartu calon `FE-S1-04`, `BE-S1-05`, `FE-S1-05`. Tidak menggantikan satu pun dari [136 AC BA asli](../acceptance-criteria.md) atau [89 kasus UAT P0A](../../uat/README.md).
