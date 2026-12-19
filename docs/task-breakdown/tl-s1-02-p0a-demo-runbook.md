# TL-S1-02 | Runbook verifikasi demo P0A

**Status: siap direview sebagai rencana; eksekusi tertahan.** Tidak ada build fitur yang diuji. Ini bukti kandidat untuk AC-14.03, bukan pengganti UAT atau persetujuan G3. [Kartu Sprint 1](sprint-1.md) · [Matriks BA/UAT](../qa/p0a-traceability.md) · [Strategi QA](../qa/strategy.md).

## Sebelum dijalankan

- Catat kewenangan G2 dan izin menjalankan demo sintetis. Pastikan `FE-S1-08` selesai, dengan jalur FE/BE upstream yang dibutuhkan tersedia pada **build yang sama** dan kontrak sudah direview.
- Kunci identitas build/aplikasi, digest kontrak dan skema migrasi, fixture berversi, browser/viewport/AT bila dipakai, lingkungan lokal, dan reviewer. Tidak memakai akun kantor, data riil, layanan eksternal, atau catatan autentikasi mentah.
- Gunakan satu antrean sintetis A. Workspace B hanya kontrol negatif. Siapkan Pelapor-A, peninjau triase-A, User penugasan-A, PIC-A, Team Lead-A, akun rangkap PIC/Lead-A dengan grant sah, dan peninjau-B. Pakai data fixture terpisah agar kasus fail tidak mencemari jalur positif.

## Preflight sebelum menjadwalkan demo

```sh
node tooling/p0a-demo-preflight.mjs docs/qa/fixtures/tl-s1-02-blocked.json
node --test tooling/p0a-demo-preflight.test.mjs
```

Fixture di atas sengaja **BLOCKED** (exit 1). Untuk handoff aktual, gunakan salinan manifest dengan empat digest SHA-256 huruf kecil: build, kontrak, migrasi, dan fixture. Ketiga catatan prasyarat berisi `reference` nonrahasia, `state` dan `sha256`: G2 berstatus `approved` untuk digest kontrak, izin demo berstatus `approved` untuk digest build, dan FE-S1-08 berstatus `done` untuk build yang sama. Jangan masukkan nama pengguna, token, payload laporan, atau URL privat. Jika tidak ada migrasi karena build fitur belum ada, catat sebagai tertahan, bukan digest pengganti.

`REFERENCES_PRESENT_REQUIRES_MANUAL_VERIFICATION` (exit 0) berarti rujukan lengkap secara struktur, bukan tanda tangan autentik, verifikasi artefak, atau persetujuan untuk menjalankan demo. QA/TL tetap mencocokkan setiap referensi ke sumber yang sah dan mengecek lingkungan serta kesiapan build. **Jangan jalankan demo dari hasil alat ini saja.** Lihat [rencana bukti Security/QA](../qa/p0a-intake-security-qa-evidence.md).

## Jalur uji yang harus dibuktikan

| Urutan | Jalankan pada build yang diotorisasi | Hasil yang harus diamati | Acuan |
| --- | --- | --- | --- |
| 1 | Pelapor masuk privat, kirim laporan sintetis. Simpan receipt; mulai triase sebagai peninjau berizin, lalu cek receipt lagi. | Satu tiket, state awal `New`, PIC kosong dan UTC. Aksi triase terpisah, state live berubah, dua pembacaan receipt awal sama. | T-01/T-03/T-05, AC-03.01/AC-03.04 |
| 2 | Peninjau tanpa hak penugasan mencoba assign. User berizin menugaskan PIC sah; ulangi untuk fixture tanpa kandidat. | Aksi tak berizin tidak menulis. PIC sah menjadi assignee; tanpa kandidat tetap Manual Triage tanpa mutasi penugasan. Tidak ada pemberitahuan/transfer otomatis. | T-05/T-09, AC-09.02/AC-09.03 |
| 3 | PIC mulai pengerjaan dan kirim bukti teks. Uji Close oleh PIC-only, lalu oleh akun rangkap dengan grant verifikasi aktif. | PIC-only ditolak tanpa efek; akun rangkap yang sah menutup dengan audit aktor dan dasar izin. | T-05/T-12, usulan Q-03 |
| 4 | Team Lead mengembalikan dua tiket Resolved dengan alasan: PIC masih layak vs sudah tidak layak. | Cabang In Progress dengan PIC yang sama vs Manual Triage tanpa PIC aktif. Histori/bukti sebelumnya tetap ada. | T-05, usulan Q-09 |
| 5 | Gunakan dua keputusan serentak dengan versi yang sama; dalam fixture terpisah, cabut izin sebelum commit. Peninjau B mencoba membaca/menulis objek A. | Paling banyak satu efek dan audit untuk race; pencabutan yang mendahului commit mencegah efek; lintas scope ditolak tanpa bahan privat. | T-02/T-10/T-12 |
| 6 | Putuskan respons setelah commit di lingkungan terisolasi, lalu lakukan alur cek yang disetujui; gunakan fixture terpisah untuk kegagalan audit sebelum commit. | Cek menemukan receipt asal tanpa POST duplikat, atau menampilkan belum terkonfirmasi. Audit gagal tidak menyisakan perubahan parsial atau receipt sukses. | T-03/T-12/T-18, AC-20.01–AC-20.07 sesuai pemetaan |
| 7 | Gunakan keyboard dari login hingga cek receipt; uji validasi per kolom, fokus, layar kecil, dan re-login dengan pergantian scope. | Fokus teramati dan pesan terbaca; tidak ada state/data lama yang terbawa lintas akun/workspace; fixture yang di luar cakupan dilabeli jelas. | T-01/T-13 |

## Lembar bukti per skenario

`Build/digest | versi kontrak/skema | fixture | AC/T | aktor/scope sintetis | langkah dan expected | actual | status | artefak aman | defect | pemeriksa/tanggal`

Semua baris saat ini **Belum dijalankan**. Bila kontrol keras gagal, hentikan jalur terkait dan catat alasan tanpa mengekspos payload, token atau detail akun. Jangan mencatat PASS bila yang ditunjukkan hanya mock UI, liveness, atau tes statis. Setelah build tersedia, QA/TL menyerahkan hasil yang bisa diulang kepada PO/Ops; demo lokal bukan tanda tangan G3.
