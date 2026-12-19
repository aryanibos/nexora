# TL-S1-01 | Paket review kontrak kerja P0A

**Pembaruan TL-S1-01:** [kontrak intake terbaru](../api-specs/intake-p0a.md) menetapkan pilihan teknis W-01–03 pada OpenAPI aktif. Catatan review di bawah bersifat historis. Bukti adapter/runtime dan keputusan G2 tetap terpisah.

**18 Desember 2026 · Status kartu: Dalam review, belum ditutup.** Paket ini menyiapkan review Tech Lead, FE, BE, BA/PO, Security dan QA. Pilihan John untuk desain uji lokal tercatat; tidak ada tanda tangan reviewer, persetujuan G2, atau izin implementasi. Sumber kartu: [Sprint 1](sprint-1.md), [grooming P0A](../decisions/2026-12-17-grooming-p0a.md), dan [status bukti](status.md). Kaitan: `NX-001`, `NX-002`, `NX-003`; tidak ada ID AC baru.

## 1. Batas irisan yang direview

- **Lingkungan.** React/Vite dan Fastify terpisah pada satu origin browser; PostgreSQL dan OIDC lokal, akun sintetis, sesi di server, undangan privat sekali pakai per workspace. Satu antrean uji; workspace B hanya kontrol isolasi untuk workspace A. Tidak ada akun kantor, email sungguhan, data pelanggan, atau endpoint eksternal. Lihat [keputusan pondasi](../decisions/2026-12-18-p0a-local-foundation-decisions.md).
- **Lifecycle.** Laporan teks menghasilkan tiket `New` tanpa PIC. Triase manual, penugasan, pengerjaan PIC, dan verifikasi Team Lead adalah aksi terpisah. Verifikasi hasil sendiri hanya ketika grant Team Lead pada antrean itu masih sah; PIC-only tidak cukup. Return tidak menghapus histori dan mengikuti kelayakan PIC pada saat keputusan. [Batas sumber status Q-02](../decisions/2026-12-17-q02-p0a-source-of-truth.md), [triase Q-01](../decisions/2026-12-17-q01-p0a-manual-triage.md), [penugasan Q-06](../decisions/2026-12-17-q06-p0a-manual-assignment.md), [verifikasi Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md), [Return Q-09](../decisions/2026-12-17-q09-p0a-return.md).
- **Bukan bagian irisan.** AI/P0B, P0V, Telegram, integrasi atau penulisan ke ITSM, attachment, native app, pilot, dan deployment. NEXORA hanya berwenang atas status/penugasan antrean sintetis.

## 2. Kontrak pertama: intake dan rekonsiliasi (arah desain, bukan schema resmi)

| Kasus | Perilaku yang akan direview |
| --- | --- |
| Submit berhasil | `createTicket` mengembalikan `201` setelah tiket, event, audit, dan receipt berhasil commit. Bukti menampilkan nomor tiket, waktu penerimaan asli, dan status awal `New`. Tahap ini tidak menugaskan PIC. |
| Lookup berhasil | `getMutationReceipt` mengembalikan `200` dan tiga informasi intake yang sama dalam **satu** respons. Tidak membaca status terbaru untuk menyusun receipt dan tidak mengubah keluarga receipt operasi lain. |
| Isian ditolak | `400` dengan detail aman per kolom hanya untuk judul/deskripsi intake. Usulan desain: batas 120/2.000 karakter, wajib, teks sintetis, tanpa lampiran; selaraskan dengan BA sebelum mengunci. Format rusak tetap `400` umum. `422` kasus lain tidak berubah. |
| Sesi/hak ditolak | `401` sesi tidak sah, `403` aksi tidak diizinkan dalam konteks workspace yang sah. Untuk lookup receipt yang tidak boleh terlihat, gunakan `404` umum tanpa mengungkap pemilik. Periksa identitas, scope, dan izin terkini pada sisi server. |
| Timeout, bukti belum terlihat, atau konflik | Satu cek otomatis yang hanya membaca saat koneksi pulih, jika masih dalam jendela dan berizin; berikutnya **Cek lagi**. `404` bukan bukti gagal commit. `409` untuk kunci sama/isi berbeda, tanpa efek. Tidak pernah kirim ulang atau buat kunci baru secara otomatis. |
| Jendela dan pemulihan | 24 jam untuk lookup/retry identik berizin; setelahnya User cek daftar laporan lalu dapat meminta bantuan Team Lead yang sudah berizin untuk menelusuri, tanpa mutasi. Sesi habis: login ulang lalu tawarkan lookup hanya pada akun/workspace asal jika hak masih sah. Batas retensi 7 hari hanya untuk data sintetis lokal. |

[Draft perilaku intake](../decisions/2026-12-18-p0a-intake-behavior-draft.md) · [Matriks respons dan delta OpenAPI](../decisions/2026-12-18-p0a-intake-response-matrix.md) · [OpenAPI usulan](../api-specs/openapi-p0.yaml).

[Delta kontrak intake untuk review](tl-s1-01-p0a-intake-contract-delta.md) merinci kandidat perubahan, kompatibilitas, dan keputusan yang belum disahkan.

## 3. Handoff review dan batas tutup kartu

| Fungsi | Bukti review yang dibutuhkan | Status |
| --- | --- | --- |
| FE | Pemetaan receipt yang tetap, validasi per kolom dan fokus, bedakan penolakan vs hasil tidak pasti, pemulihan sesi tanpa mengekspos state antar-akun/workspace. Rujuk `FE-S1-01/02/03`; tidak mengerjakan schema/domain BE. | Belum direview |
| BE | Usulan varian receipt intake dan struktur error tanpa mengubah operasi lain; definisikan waktu awal 24 jam, status replay di POST, klasifikasi 410/429/503, serta transaksi dan otorisasi yang dapat diuji. Rujuk `BE-S1-01/02/03/04`; tidak mengerjakan layar. | Belum direview |
| BA/PO/Ops | Sahkan prioritas dan batas/SoR G2. Cocokkan batas teks dan kriteria usulan manual triage, assignment, self-verification dan Return ke BA; jangan mengubah AC sumber lewat paket review. | Belum disahkan |
| Security/Data | Review matriks grant dan penolakan A/B, pilihan/detail identitas dan penyimpanan, pencabutan hak, mekanisme retensi dan pemulihan receipt tanpa kebocoran. | Belum direview |
| QA/Tech Lead | Setujui kontrak teruji, pemilik FE/BE terpisah, dan bukti minimum. Gerbang dilanjutkan hanya setelah keputusan yang memblokir ditutup atau diputuskan tertulis oleh fungsi terkait. | Belum disahkan |

### Skenario untuk review QA, bukan hasil uji

| Referensi yang sudah ada | Apa yang perlu dibuktikan nanti |
| --- | --- |
| `BE-S1-03`, `FE-S1-02` · `AC-03.01/.02/.03/.05–.09` sesuai pembagian kartu | Commit menghasilkan satu receipt asli; isian invalid ditolak tanpa nomor tiket; audit gagal berarti tidak ada sukses palsu. `AC-03.04` membutuhkan status terkini yang dibuktikan dengan transisi nyata, bukan receipt semata. |
| `BE-S1-04`, `FE-S1-03` · `AC-20.01–.07` sesuai pembagian kartu | Respons hilang setelah commit, cek mengembalikan receipt yang sama tanpa mutasi; cek sebelum/sesudah batas; konflik isi tanpa efek; re-login serta penolakan lintas workspace. Bukti assignment `AC-20.06` menunggu `BE-S1-06/FE-S1-05`. |
| `BE-S1-05/06/08`, `FE-S1-05/08` · usulan Q-01/Q-03/Q-06/Q-09 | Triase manual tanpa PIC, penugasan dan verifikasi dengan izin berbeda, dua cabang Return, serta penolakan saat izin tidak sah. [Pemetaan BA/UAT](../qa/p0a-traceability.md) tetap sumber keterlacakan. |

**Keputusan:** bahan review siap. Kartu masih dalam review; `FE-S1-01` dan `BE-S1-01` belum boleh dianggap siap ditarik. [G2](../deployment-plan/02-release-gates-rollback.md) tetap terbuka. BA, OpenAPI, kode dan status UAT tidak berubah.
