# Sprint 0 | Kartu pondasi dan bukti

> **Status:** Rencana awal. Status aktual dicatat terpisah; jangan infer approval dari kartu.

## 4. Rencana scaffold setelah persetujuan

| Kartu contoh | Pendahulu | Hasil dan uji yang diharapkan |
| --- | --- | --- |
| S0-FDN-01 Finalkan keputusan dan dokumen teknis | F-01 sampai F-07 yang berlaku dan G2 | Versi, pilihan yang ditolak, owner dan batas lingkungan tercatat. TSD bernomor + indeks mencakup repo layout, stack, modul, data/security/identity, NFR, env dan integrasi. Sinkronkan US/AC/API seperlunya setelah BA/PO menyetujui; tidak menyatakan AC semula lulus. |
| S0-FDN-02 Shell BE lokal | S0-FDN-01 | Modul minimal sesuai scope smoke, default loopback, tanpa auth/data nyata; response fixture terpisah dari server produk. Kontrak liveness hanya dibuat jika disetujui. Uji bahwa build terbukti, respons cocok kontrak dan permintaan yang tidak dikenal tidak mendapat informasi privat. |
| S0-FDN-03 Shell FE lokal | S0-FDN-01 | Halaman berlabel “sintetis”, tanpa login, isi tiket nyata atau fitur workflow. Uji akses dasar dari entry point lokal. FE dan BE mengerjakan lane terpisah. |
| S0-FDN-04 Wiring smoke lokal | S0-FDN-02, S0-FDN-03 | Browser → shell → fixture BE, status sukses dan kegagalan basic yang teramati; tidak ada token, koneksi eksternal, atau write bisnis. Pemilik wiring adalah fungsi yang membuka seam terakhir; QA merekam bukti. |
| S0-FDN-05 Pagar engineering | S0-FDN-02, S0-FDN-03 | Skrip typecheck/lint/format/unit/integration/build dan e2e terisolasi, catat versi dan exit code dari mesin. Pisahkan `check:fast` dan e2e lokal/full bila tim sepakat. Hook hanya setelah repo dan permission jelas; CI/deploy proyek lain, bukan pekerjaan ini. |

**Kriteria bukti:** gunakan [status dan log pondasi lokal](status.md) untuk hasil aktual. Checklist ini tetap mencakup batas yang perlu dinilai ulang jika scope berubah.

- [ ] Manifest/lockfile dipin; dependency ditinjau; format, lint, typecheck, unit/integration, dan build lulus dengan command dan exit code.
- [ ] Browser membuka entry point proyek di loopback, probe yang disetujui menampilkan fixture kontrak, route tak dikenal tidak membuka data. Tidak ada assurance produksi.
- [ ] Fixture lokal deterministik tanpa data nyata; jika ada test DB, ephemeral, schema dan credentials hanya untuk scope uji; teardown mematikan hanya proses yang dijalankan oleh harness.
- [ ] Catat batas versi, fixture, bukti QA dan rollback. Simpan standar/review checklist setelah struktur yang benar telah dibuat. Tidak menyentuh Seedbed atau ORBIT.

**Uji ulang persiapan saat sumber berubah:** parse manifest dan OpenAPI lokal; cek relative server, kecocokan operationId/method/path/fase terhadap tabel API 10, resolusi semua `$ref`, deklarasi header mutasi, serta sidik jari sumber dari akar proyek. [Manifest](../technical-specs/FOUNDATION_MANIFEST.json) menyimpan hasil dan daftar sumber; validasi ini tidak menggantikan linter OpenAPI penuh, contract test runtime atau UAT. Perintah build yang telah diverifikasi hanya untuk runtime pondasi lokal.


[Status kartu TL](status.md) · [Pilihan yang belum diputus](../decisions/sprint-0-open-gates.md).
