# TL-S1-03 | Rencana bukti kontrol, pemulihan, dan kapasitas

**Status: rencana siap direview; pengukuran dan sign-off tertahan.** Pendahulu kartu: `TL-S1-02` dan `FE-S1-09` hingga `FE-S1-13`. `AC-13.06`, `AC-14.06–AC-14.09`, `AC-18.05`, dan `AC-18.06` belum diuji. [Kartu Sprint 1](sprint-1.md) · [Strategi QA](../qa/strategy.md) · [Gerbang/rollback](../deployment-plan/02-release-gates-rollback.md).

| Kontrol | Rencana pembuktian pada lingkungan sintetis yang diotorisasi | Bukti dan fungsi peninjau |
| --- | --- | --- |
| Audit dan isolasi | Cocokkan tiket, event, audit, receipt pada commit; ulangi jalur gagal, penolakan lintas A/B, audit read-only, dan hasil yang sudah direduksi. | Rekonsiliasi jumlah/ID sintetis dan kondisi sebelum/sesudah; tanpa token, secret, payload pribadi atau log mentah. QA/Security. T-02/T-12. |
| Retensi dan reset | Gunakan jam uji/fixture untuk memeriksa jendela receipt 24 jam dan batas terpisah 7 hari untuk tiket/audit sintetis. Verifikasi purge/reset yang disetujui tidak menghidupkan kembali intent lama atau membuka data silang. | Bukti cutoff, fixture yang boleh tersisa, ringkasan tanpa isi laporan. Privacy/QA/SRE. T-19. Kebijakan produksi tidak ditetapkan. |
| Restore dan rollback | Pada salinan DB uji yang dapat dibuang, gunakan snapshot sintetis berversi; pulihkan di lingkungan terpisah. Cocokkan schema/build, state, audit, receipt serta data yang sudah dihapus. Jangan melakukan rollback aplikasi bila schema/data tidak kompatibel. | Catat waktu mulai/pulih, transaksi terakhir yang terpulihkan, perubahan hilang, cek konsistensi, dan pilihan rollback dibanding forward fix. SRE/Tech/QA. T-16. |
| Kapasitas | Setelah profil disetujui, jalankan fase warm-up, beban tetap dan pemulihan; ukur throughput, p95, error, saturasi, dan rekonsiliasi efek dari build yang sama. Bedakan hasil loopback dari kapasitas staging. | Rencana profil dan stop condition ditandatangani lebih dulu; simpan sampel, durasi, ukuran fixture, spesifikasi host dan ringkasan angka. QA/SRE. T-14. |
| Aksesibilitas dan integritas artefak | Rujuk demo untuk keyboard/fokus; tambahkan zoom/AT, tampilan mobile, dan bukti browser target sesuai scope yang disetujui. Kunci digest aplikasi, kontrak, skema, fixture dan bukti. | Matriks kondisi, hasil aktual, defect, digest, reviewer. UX QA/Tech/Security. T-13/T-20. |
| Pause dan restart | Latih prosedur jika akses tak sah, dugaan kebocoran, audit gagal atau integritas tidak cocok. Hentikan permukaan yang terdampak, simpan bukti aman, uji ulang, dan minta otorisasi sebelum restart. | Waktu kejadian, dampak, penanggung jawab, bukti mitigasi, dan konfirmasi restart. SRE/Security/Tech. Tidak ada otomatisasi rilis. |

## Lembar bukti

Gunakan [lembar bukti TL-S1-03](../qa/p0a-control-evidence-worksheet.md) untuk menghimpun hasil dari satu build yang sama. Template tidak menetapkan ambang kapasitas, RTO/RPO, atau status lulus.

## Handoff sebelum eksekusi

1. Security/Privacy meninjau batas data, akses, artefak dan mekanisme retensi/reset. SRE/Tech menetapkan profil dan ambang kapasitas, RTO/RPO, batas berhenti, bukti pemulihan, dan pemilik rollback. **Tidak ada angka ambang load/RTO/RPO yang disahkan lewat dokumen ini.**
2. QA menetapkan versi fixture, build, urutan uji, oracle, dan penyimpanan bukti minimal. PO/Ops menilai hasil bisnis demo secara terpisah. Jika dependency atau persetujuan belum tersedia, beri status **Tertahan**, bukan PASS.
3. Setelah eksekusi yang berizin, catat hasil terukur dibanding ambang yang disahkan, reviewer dan tanggal, defect yang masih terbuka, dampak, serta keputusan go/revise/no-go untuk lingkup yang direview. Ini tidak memberikan izin data riil, staging publik, deployment, atau pilot.
