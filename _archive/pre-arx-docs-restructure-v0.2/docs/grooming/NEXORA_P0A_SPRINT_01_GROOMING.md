# NEXORA | Grooming P0A: Sprint 01

**Versi:** 0.1  
**Status:** Draf bahan keputusan PO/BA. Belum siap estimasi atau komitmen implementasi.  
**Cakupan:** Kandidat Sprint 01, satu antrean web privat, alur manual, data sintetis.  

## 1. Hasil yang ingin didemokan

Seorang pelapor membuat satu laporan valid dan mendapat bukti penerimaan. Peninjau memilih jalur triase manual, lalu menetapkan PIC aktif secara eksplisit. PIC memulai pekerjaan dan menyerahkan bukti teks. Lead atau validator yang berwenang memeriksa bukti: menutup tiket, atau mengembalikan tiket untuk diperbaiki. Tim dapat menunjukkan siapa melakukan apa, kapan, dan bagaimana perubahan bisa ditolak tanpa mengubah data.

**Usulan batas:** satu antrean operasional dengan kategori dan akun sintetis yang sudah diizinkan. Dua tenant sintetis A/B hanya untuk membuktikan pemisahan hak dan data. Tidak ada data pelanggan, pilot nyata, rilis, integrasi live, atau perpindahan status lewat layanan AI.

| Langkah demo | Hasil yang terlihat dan dapat dibuktikan |
| --- | --- |
| 1. Pelapor masuk privat, memilih workspace sah, dan mengirim judul/deskripsi | Satu tiket `New`, PIC kosong, sumber web dan waktu penerimaan UTC. Bukti penerimaan pertama tetap `New`; detail dapat menampilkan state terbaru. Isian salah atau lampiran tidak menjadi tiket tersimpan. |
| 2. Peninjau berwenang memulai triase | `New → Manual Triage`, PIC masih kosong. [ASSUMED Q-01] Tindakan manual terpisah dan eksplisit; BA belum memiliki AC P0A yang secara eksplisit membuktikan transisi positif tanpa AI. |
| 3. Peninjau memilih kategori/antrean sah serta PIC aktif, mencatat alasan dan mengonfirmasi | `Manual Triage → Assigned` sebagai satu transaksi. Actor, versi tiket/panduan, scope, tujuan dan PIC diperiksa saat commit. Tidak ada PIC otomatis. |
| 4. PIC memulai dan menyerahkan bukti teks | `Assigned → In Progress → Resolved`. Hanya PIC aktif yang ditugaskan; bukti kosong ditolak. Waktu penyelesaian pertama tercatat; belum `Closed`. |
| 5. Lead memverifikasi atau meminta perbaikan | Dengan bukti dan grant yang sah: `Resolved → Closed`; waktu penutupan terpisah. Dengan alasan perbaikan: kembali `In Progress` bila PIC masih berhak, atau `Manual Triage` yang memerlukan penugasan baru jika hak PIC hilang. Riwayat tetap utuh. |
| 6. Jalur gagal yang wajib ada di demo | Hak lintas tenant, PIC lain dan PIC-only yang menutup sendiri ditolak. Dua keputusan paralel menghasilkan satu effect. Setelah respons hilang, rekonsiliasi menemukan bukti lama atau menunjukkan belum terkonfirmasi; tidak ada duplikasi atau sukses palsu. |

**Skenario demo sintetis:** gunakan workspace A dengan satu flow, workspace B sebagai kontrol negatif, dan akun Pelapor-A, Reviewer-A, PIC-A, Lead-A serta Reviewer-B yang berbeda. Pakai tiga tiket sintetis dengan fixture yang sama: satu ditutup, satu dikembalikan ke PIC yang masih sah, satu dikembalikan untuk triase ulang setelah hak PIC dicabut. Simpan ID tiket/receipt sintetis, state dan waktu, catatan audit yang diizinkan, serta alasan penolakan minimum. Setelah uji, material sintetis hanya dipertahankan sesuai aturan lingkungan yang disetujui. Peran ganda diuji terpisah sesudah Q-03 diputuskan.

**Di luar Sprint 01:** P0B (saran AI, provider, hasil late/timeout AI, worker), P0V (komparasi cohort dan keputusan pilot), P1 (Telegram, marketing/public intake), aplikasi mobile native, integrasi ITSM, file attachment, ekspor data mentah, dan deployment. Jika PO menyatakan ITSM wajib menjadi bagian alur, kembali ke G2 untuk menilai ulang, bukan menyisipkan integrasi sebagai dependensi Sprint 01.

## 2. Sumber dan aturan penggunaan

| Sumber | Dipakai untuk |
| --- | --- |
| [NEXORA_BA_UserStory_AC_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx) | Otoritas skenario untuk grooming: `User Story`, `Acceptance Criteria`, `Kriteria PRD`, `BA Approval!B5 = Draft`. Fase di baris AC menjadi filter, bukan judul story atau fase parent. |
| [NEXORA_UAT_P0A_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_UAT_P0A_v0.2.xlsx) | `Test Case P0A` dan `Hasil Uji`; 89 pasangan BA↔UAT cocok: 39 UAT Bisnis, 28 UAT + QA, 22 QA Teknis. Seluruh 89 berstatus **Belum diuji**. |
| [Master PRD 04](../final-for-po-review/04_MASTER_PRD.md), [RTM](../final-for-po-review/appendices/REQUIREMENTS_TRACEABILITY.md) | Cek lifecycle, namespace `NXAC-*`, hipotesis dan gate; bukan bukti persetujuan. `NX-*` tetap ID backlog induk, bukan kartu baru. |
| [API 10](../final-for-po-review/10_API_SPECIFICATION.md), [OpenAPI usulan](../final-for-po-review/appendices/openapi-p0.yaml), [Security 12](../final-for-po-review/12_SECURITY_REQUIREMENTS.md) | Kontrak status/error/receipt, role/scope dan batas pertahanan. Ketidaksesuaian dibawa ke BA/PO dan Tech/Security, bukan diselesaikan diam-diam. |
| [QA 14](../final-for-po-review/14_TESTING_QA_STRATEGY.md), [Roadmap 15](../final-for-po-review/15_DEVELOPMENT_ROADMAP_SPRINTS.md), [Backlog 16](../final-for-po-review/16_TASK_BREAKDOWN_BACKLOG.md), [Deployment 17](../final-for-po-review/17_DEPLOYMENT_INFRASTRUCTURE.md), [Release 18](../final-for-po-review/18_PRODUCT_RELEASE_STRATEGY.md) | Cek dependensi G2/G3, pemisahan lane FE/BE, serta bukti yang diperlukan. Rencana deploy tetap di dokumen 17/18. |

**Metode:** Snowfluke `grooming` mode handoff BA/PO (*blast*, pertanyaan dikelompokkan INVEST), `us-ac-formatter` untuk menjaga ID dan menulis revisi sebagai Given/When/Then, `task-breakdown` untuk pemisahan FE/BE dan kartu integrasi eksplisit. Ini usulan grooming dalam satu file, bukan board engineering resmi. Kapasitas, nama pemilik, tanggal, teknologi dan estimasi belum disetujui. Risiko dan alternatif dicatat; tidak ada patch pada BA, PRD, RTM atau workbook UAT.

## 3. Backlog calon, prioritas, dan dependensi

- **GATE** menahan komitmen; `TL-S1-01` meminta keputusan dan persetujuan, tidak menjalankannya.
- **WAJIB** adalah irisan demo Sprint 01 dan pertahanan minimum pada jalur yang disentuh. Jika kapasitas tidak cukup, kurangi hasil demo yang diklaim atau usulkan pembagian sprint. Jangan menghapus kontrol akses, atomicity, jejak, rekonsiliasi, atau validasi agar terlihat selesai.
- **G3** adalah kelengkapan P0A sebelum verifikasi staging, di bawah garis potong demo internal. Boleh ditarik setelah irisan inti jika PO menyetujui kapasitas; **bukan** `Tidak berlaku`, bukan komitmen otomatis, dan tidak boleh dilompati untuk klaim G3. Ringkasan agregat dan proyeksi audit adalah kandidat setelah demo; event/audit dari mutasi tetap wajib sejak tiket pertama.
- Kolom pemilik berisi satu fungsi calon, bukan nama atau alokasi orang. Untuk kartu wiring, FE adalah calon sebagaimana urutan kerja awal, tapi pemilik akhir adalah pihak yang mengerjakan kartu pembuka integrasi terakhir. Tech Lead menetapkan pemilik tunggal setelah urutan disepakati. Tim QA punya bukti verifikasi sendiri; tidak ada kartu full-stack.
- AC yang dikerjakan bersama tetap punya satu kartu utama pada matriks; kartu wiring mengumpulkan bukti end-to-end, bukan pengganti uji layanan atau UI mandiri.

| Kartu | Prioritas | Pemilik fungsi | Pendahulu langsung | AC utama / NX induk | Hasil dan bukti yang diharapkan |
| --- | --- | --- | --- | --- | --- |
| `TL-S1-01` · Sahkan batas irisan dan kontrak kerja | GATE | Tech Lead | Tidak ada | Lihat paket bukti · `NX-001`, `NX-002`, `NX-003` | BA/PO memutus Q-01 s.d. Q-09 yang memblokir; Security/QA meninjau izin, state, API dan bukti. Bukti keluar: keputusan tercatat, batas lingkungan sintetis dan kontrak yang dapat diuji. Tidak membuat scaffold. |
| `BE-S1-01` · Bangun identitas, undangan, keanggotaan, dan pagar tenant | WAJIB | Backend | `TL-S1-01` | `AC-01.01` s.d. `AC-01.07`, `AC-02.01`, `AC-02.03`, `AC-02.05` s.d. `AC-02.08`, `AC-18.01`, `AC-18.02` · `NX-004`, `NX-005` | Akun terverifikasi dan undangan sekali pakai; server mengikat actor/tenant/objek, menolak hak lama tanpa mengungkap data. Pembuktian A/B sintetis untuk role, context DB lintas transaksi dan akses admin/operator. Akses darurat default nonaktif, bukan kemampuan baru. |
| `FE-S1-01` · Buat pintu masuk privat dan shell pemilih ruang kerja | WAJIB | Frontend | `TL-S1-01` | `AC-02.02`, `AC-02.04`, `AC-15.03`, `AC-18.04` · `NX-005`, `NX-006` | Alur login/undangan privat dan tampilan scope dengan kontrak; saat switch, sesi berakhir atau hak dicabut, kosongkan data privat sesuai kebijakan. Tidak perlu situs publik. Dependensi bukti runtime di FE-S1-03. |
| `BE-S1-02` · Sediakan katalog minimal rute aktif untuk satu antrean | WAJIB | Backend | `BE-S1-01` | Lihat paket bukti · `NX-007` | Fixture berversi yang disepakati berisi rute aktif, pasangan kategori/antrean sah dan PIC aktif; baca terlingkup. Ini prasyarat AC-09.02/.03, bukan bukti empat AC publikasi panduan. Tidak mengganti alur admin dengan manual edit data nyata. |
| `BE-S1-03` · Simpan laporan web dan receipt New secara atomik | WAJIB | Backend | `BE-S1-01`, `BE-S1-02` | `AC-03.01`, `AC-03.03`, `AC-03.05` s.d. `AC-03.08` · `NX-008` | Bukti 201 dari commit berisi tenant server, sumber web, UTC, PIC kosong. Tolak file, bentuk tak sah, konflik isi dan akses tiket pelapor lain. Tidak ada sukses palsu bila audit gagal. |
| `BE-S1-04` · Rekonsiliasi receipt tanpa efek ganda | WAJIB | Backend | `BE-S1-03` | `AC-20.01` s.d. `AC-20.07` · `NX-008`, `NX-013`, `NX-011` | Kontrak receipt read-only berikat actor/org/operasi/kunci/izin kini. Selama jendela disetujui, replay identik memakai intent sama; timeout, 404 dan lewat jendela tidak membuat intent baru. Endpoint dipakai intake; bukti assignment AC-20.06 menunggu BE-S1-06/FE-S1-05. |
| `FE-S1-02` · Buat form teks, receipt dan tampilan status pelapor | WAJIB | Frontend | `TL-S1-01`, `FE-S1-01` | `AC-03.02`, `AC-03.04`, `AC-03.09` · `NX-008`, `NX-011`, `NX-018` | Judul/deskripsi, prioritas opsional sesuai BA, tanpa lampiran. Pisahkan receipt awal New dari status live, keyboard dan kesalahan terbaca, tangani kondisi hasil belum terkonfirmasi. AC-03.04 perlu transisi nyata dari BE-S1-05. |
| `FE-S1-03` · Wiring akses, intake dan pengecekan receipt | WAJIB | Frontend (calon) | `FE-S1-01`, `FE-S1-02`, `BE-S1-03`, `BE-S1-04` | Lihat paket bukti · `NX-005`, `NX-006`, `NX-008`, `NX-011` | Hubungkan typed client ke backend nyata di lingkungan sintetis; uji sesi berakhir, form invalid, respons hilang sesudah commit, receipt sama, serta penolakan lintas A/B. FE sebagai calon pemilik bila views mendarat terakhir; jika BE yang terakhir membuka seam, TL pindahkan ownership sebelum komitmen. |
| `BE-S1-05` · Tentukan dan layani pintu masuk triase manual | WAJIB | Backend | `BE-S1-03` | `AC-07.04`, `AC-07.06` · `NX-009`, `NX-013` | Q-01 menahan aturan masuk New → Manual Triage; aksi lewat izin/versi, no PIC. Pembekuan fail-closed jika auth/store/audit tidak sehat. Jangan menggantungkan jalur ini pada layanan AI. |
| `BE-S1-06` · Commit penugasan manusia sekali dengan izin terkini | WAJIB | Backend | `BE-S1-02`, `BE-S1-04`, `BE-S1-05` | `AC-09.02`, `AC-09.03`, `AC-09.05`, `AC-16.01` s.d. `AC-16.03`, `AC-18.03` · `NX-009`, `NX-011` | Peninjau memilih rute valid dan PIC aktif dengan alasan; cek versi, izin tenant/scope/PIC/guide saat commit. Satu keputusan, status, event, audit dan receipt; yang kalah konflik tanpa efek. Revalidasi izin jika pencabutan mendahului commit. |
| `FE-S1-04` · Buat inbox dan aksi triase/penugasan yang bisa dipakai keyboard | WAJIB | Frontend | `TL-S1-01`, `FE-S1-01` | `AC-07.05` · `NX-011`, `NX-018` | Tampilkan inbox scoped dan tindakan eksplisit, alasan, pemilihan pasangan dan PIC; stale/revoke minta reload serta review ulang, tidak kirim otomatis. Prototipe kontrak yang disepakati bukan bukti runtime. |
| `FE-S1-05` · Wiring inbox, triase manual dan penugasan manusia | WAJIB | Frontend (calon) | `BE-S1-05`, `BE-S1-06`, `FE-S1-03`, `FE-S1-04` | Lihat paket bukti · `NX-009`, `NX-011` | Tunjukkan peran legal dan denial, dua peninjau yang bersaing, dan hasil assignment yang dicek ulang dengan receipt asli. FE calon karena views direncanakan terakhir; jika BE terakhir, TL putuskan pemilik tunggal sebelum komitmen. |
| `BE-S1-07` · Buka pengerjaan PIC dan terima ringkasan bukti | WAJIB | Backend | `BE-S1-06` | `AC-10.01`, `AC-10.05` s.d. `AC-10.07`, `AC-10.09` · `NX-009`, `NX-010` | Hanya PIC yang sedang ditugaskan dapat memulai dan menyerahkan bukti teks yang diizinkan. Cegah lompatan state, PIC lain dan bukti kosong; first_resolved_at terpisah dan tidak ditimpa. |
| `FE-S1-06` · Buat tampilan pekerjaan dan pengiriman bukti PIC | WAJIB | Frontend | `TL-S1-01`, `FE-S1-01` | Lihat paket bukti · `NX-009`, `NX-011`, `NX-018` | Tampilan peran PIC dengan input bukti teks dan state jelas; antisipasi loading/validasi/revoke/conflict dari typed contract. Mereferensikan AC-10.01/.05/.06, diverifikasi nyata oleh FE-S1-08. |
| `BE-S1-08` · Tutup atau kembalikan hasil oleh lead yang sah | WAJIB | Backend | `BE-S1-07`, `BE-S1-01` | `AC-11.01` s.d. `AC-11.03`, `AC-11.07`, `AC-11.10` · `NX-009`, `NX-010` | Verifikasi/return dengan alasan atau bukti sesuai aksi; jika PIC tetap sah kembali In Progress, bila tak sah kembali Manual Triage tanpa melanjutkan assignment lama. Terapkan Q-03 sebelum uji dual-role; preserve histori dan timestamp. |
| `FE-S1-07` · Buat layar verifikasi lead dan alasan perbaikan | WAJIB | Frontend | `TL-S1-01`, `FE-S1-01` | Lihat paket bukti · `NX-010`, `NX-011`, `NX-018` | Lead membaca bukti sesuai scope, memilih Close atau Return beralasan, dan melihat hasil yang beda menurut kelayakan PIC. Tidak bisa menutup dari tampilan PIC; backend adalah pembatas akhir. AC-11.01/.02/.03/.07/.10 diuji lewat FE-S1-08. |
| `FE-S1-08` · Wiring ruang kerja PIC dan verifikasi lead | WAJIB | Frontend (calon) | `BE-S1-07`, `BE-S1-08`, `FE-S1-05`, `FE-S1-06`, `FE-S1-07` | Lihat paket bukti · `NX-009`, `NX-010`, `NX-011` | Buktikan Assigned → In Progress → Resolved → Closed dan dua cabang Return dengan role terpisah. FE calon karena views direncanakan terakhir; jika BE membuka seam terakhir, TL menamai pemilik baru sebelum komitmen. |
| `TL-S1-02` · Verifikasi demo P0A dengan bukti outcome dan denial | WAJIB | Tech Lead / pengampu QA | `FE-S1-08` | `AC-14.03` · `NX-010`, `NX-011`, `NX-018`, `NX-019` | Susun bukti end-to-end build yang sama, termasuk penolakan A/B, pause jika core tidak sehat, race, revoke, rollback transaksi dan akses keyboard. QA menyiapkan bukti; PO/Ops menilai hasil. Ini demo internal sintetis, belum membuka G3. |
| `BE-S1-09` · Lengkapi authoring panduan dan pengendalian versi | G3 | Backend | `BE-S1-02` | `AC-05.01` s.d. `AC-05.04` · `NX-007` | Publish immutable, versi stale/akses salah ditolak; larangan pair tetap ditegakkan bahkan sebelum UI terhubung. |
| `FE-S1-09` · Tampilkan administrasi panduan versi dan hubungkan ke layanan | G3 | Frontend | `BE-S1-09`, `FE-S1-01` | Lihat paket bukti · `NX-007` | Pemilik FE integrasi admin dengan versi salah, akses dan riwayat; UAT-P0A-05.01 s.d. UAT-P0A-05.04 menjadi bukti, split wiring tersendiri jika seam tidak kecil saat estimasi. |
| `BE-S1-10` · Lengkapi Waiting, Resume, dan catatan scoped | G3 | Backend | `BE-S1-07` | `AC-10.02` s.d. `AC-10.04`, `AC-10.08` · `NX-009` | Waiting perlu alasan; resume mempertahankan histori; append catatan sebagai teks, tautan tak diambil otomatis. |
| `FE-S1-10` · Hubungkan Waiting, Resume, dan riwayat catatan PIC | G3 | Frontend | `BE-S1-10`, `FE-S1-06` | Lihat paket bukti · `NX-009`, `NX-011` | Konfirmasi status dan alasan di antarmuka, keyboard, dan hasil gagal; UAT-P0A-10.02 sampai UAT-P0A-10.04, UAT-P0A-10.08. |
| `BE-S1-11` · Lengkapi reopen dan cancel terminal | G3 | Backend | `BE-S1-08` | `AC-11.04` s.d. `AC-11.06`, `AC-11.08`, `AC-11.09` · `NX-009`, `NX-010` | Reopen Closed dengan alasan → Manual Triage, preserve histori dan waktu awal; cancel aktif beralasan → final, tidak bisa dibuka/ditugaskan lagi. |
| `BE-S1-12` · Alihkan PIC tanpa mengatur ulang riwayat atau status | G3 | Backend | `BE-S1-06`, `BE-S1-10` | `AC-12.01` s.d. `AC-12.05` · `NX-009`, `NX-011` | Reassign oleh peran scope sumber/tujuan dan alasan sah. Versi lama ditolak; Waiting, waktu penugasan pertama, SLA awal tidak berubah. |
| `FE-S1-11` · Hubungkan reassign, reopen, dan cancel dengan hasil yang jelas | G3 | Frontend | `BE-S1-11`, `BE-S1-12`, `FE-S1-05`, `FE-S1-07` | Lihat paket bukti · `NX-009`, `NX-010`, `NX-011` | Kontrol manusia scoped, dialog alasan dan konflik; bukti UAT subset US-11/US-12 yang dilacak oleh BE-S1-11/12. Pisahkan slice bila penilaian kapasitas menunjukkan tak muat. |
| `BE-S1-13` · Proyeksikan jejak audit read-only secara minimal | G3 | Backend | `BE-S1-08` | `AC-14.01`, `AC-14.02`, `AC-14.04`, `AC-14.05` · `NX-010` | Hanya auditor/grant terkait, data minimum; tidak bisa edit atau baca tenant lain. Audit mutasi sudah wajib sejak intake; kartu ini menyempurnakan view. |
| `FE-S1-12` · Hubungkan tampilan audit yang terpisah dari data tiket | G3 | Frontend | `BE-S1-13`, `FE-S1-01` | Lihat paket bukti · `NX-010` | UI auditor scoped, informatif dan tanpa isi privat/raw export; buktikan hak/denial dari matriks BE-S1-13. |
| `BE-S1-14` · Hitung ringkasan manual dari event unik | G3 | Backend | `BE-S1-08`, `BE-S1-13` | `AC-13.01`, `AC-13.03` s.d. `AC-13.05` · `NX-017` | Agregat scoped, median/p90 waktu penugasan + unassigned, Resolved/Closed terpisah, SLA N/A bila belum sah, tidak ada ekspor raw. Tidak menetapkan cohort/target P0V. |
| `FE-S1-13` · Hubungkan ringkasan operasional terbatas | G3 | Frontend | `BE-S1-14`, `FE-S1-01` | Lihat paket bukti · `NX-017`, `NX-018` | Tampilkan agregat terotorisasi dan penyebut, unknown, serta SLA N/A; bandingkan angka ke fixture event pada UAT subset US-13. |
| `TL-S1-03` · Siapkan dan tinjau bukti kontrol, pemulihan, dan kapasitas | G3 | Tech Lead / pengampu QA | `TL-S1-02`, `FE-S1-09`, `FE-S1-10`, `FE-S1-11`, `FE-S1-12`, `FE-S1-13` | `AC-13.06`, `AC-14.06` s.d. `AC-14.09`, `AC-18.05`, `AC-18.06` · `NX-013`, `NX-018`, `NX-019`, `NX-020` | Rencana acceptance Security/Privacy/SRE: ukur load dan pemulihan dari fixture, rotasi test, retensi, provenance digest, aksesibilitas, alert/stop/restart. Prosedur deploy/ops tetap di dokumen 17/18, bukan instruksi membuat infra. Batas angka harus disetujui sebelum menyatakan lulus. |

### Urutan dan titik gabung

1. **Gate desain:** PO/Ops menyetujui scope dan sumber status; Tech/Security/QA menyelesaikan kontrak role, state, versi, receipt dan bukti. G0 cukup untuk diskusi; G1 memberi mandat discovery bila disetujui; G2 diperlukan sebelum implementasi sintetis yang berizin.
2. **Akses dan kontrak:** `TL-S1-01 → BE-S1-01 → BE-S1-02 → BE-S1-03`. Setelah kontrak disetujui, `FE-S1-01` dan tampilan FE bisa berjalan paralel dengan kontrak bertipe serta fixture terisolasi. Tidak ada koneksi live saat memakai mock.
3. **Jalur domain terpanjang secara urutan, bukan durasi:** setelah intake, `BE-S1-04` dan `BE-S1-05` paralel; keduanya membuka `BE-S1-06 → BE-S1-07 → BE-S1-08`. Masing-masing wiring menunggu kontrak nyata dan UI: `FE-S1-03 → FE-S1-05 → FE-S1-08 → TL-S1-02`. Pintu triase menunggu Q-01, penutupan menunggu Q-03. Jika satu tertahan, demo penuh juga tertahan.
4. **Di bawah garis potong:** editor panduan, Waiting/Resume/catatan, reassign, reopen/cancel, audit read-only lengkap dan ringkasan lanjut melalui kartu G3. `TL-S1-03` menutup rencana bukti setelah slice yang relevan tersedia; tidak bergantung pada Telegram, marketing, AI, atau pilot.

**Pemisahan rilis:** irisan pertama dapat ditinjau dalam demo privat setelah bukti valid. Ini bukan izin merilis ke pengguna atau data nyata. Bila hanya sampai intake yang aman terverifikasi, laporkan “intake + receipt terbukti; triase, PIC dan lead belum terbukti”, bukan “P0A selesai”.

## 4. Pertanyaan dan rekomendasi untuk PO/BA (INVEST)

Semua butir **TERBUKA**. Pilihan di bawah adalah usulan yang bisa ditolak. Catat ID keputusan, versi sumber, siapa yang memutuskan/mereview, tanggal nyata, opsi ditolak dan alasannya. Opsi lain yang memenuhi kontrol tetap dapat diajukan.

### I | Independent

- **Q-02 · Siapa pemilik alur dan sumber status untuk satu antrean?** Rekomendasi PO/Ops: tetapkan satu antrean dan satu sistem pencatat resmi untuk irisan, tanpa sinkronisasi dua arah. Jika proses wajib mengandalkan ITSM lain, jalankan discovery G1 secara terpisah, lalu re-scope G2; dua sumber status berisiko memberi status dan receipt yang berbeda. **Dampak jika belum:** `TL-S1-01` tertahan. Acuan PRD §1, Roadmap G1/G2, BR-01 dan BR-05.
- **Q-06 · Siapa boleh menerima/tarik akses, memilih PIC, dan melihat data per antrean?** Rekomendasi Ops/Security/PO: sahkan matriks actor–tenant–objek–aksi, digabung aturan undangan/provisioning terverifikasi, MFA peran istimewa, dan SLA/pemicu pengosongan tampilan privat setelah revoke. Admin konfigurasi tidak otomatis membaca tiket; operator metadata saja; jalur darurat nonaktif. Opsi delegasi akses sempit menambah biaya pembuktian; tanpa matriks penugasan dan penutupan tidak siap. **Dampak:** akses dan seluruh mutasi tertahan. Acuan AC-01.01, AC-01.07, AC-02.04, AC-02.07, AC-02.08, AC-09.05, AC-14.04, AC-18.03, AC-18.04.
- **Q-08 · Keputusan teknis apa yang harus dikunci sebelum FE dan BE berjalan paralel?** Rekomendasi Tech/Security/QA: setujui kontrak bertipe dengan state/role, error, version dan receipt; review pilihan stack FE/BE secara terpisah, identity provider, penyimpanan/isolasi, lingkungan sintetis, model migrasi serta pemulihan dengan ADR. Pilihan lain diterima bila menghasilkan isolasi dan bukti setara. Jangan adopsi template skill sebagai arsitektur proyek. **Dampak:** scaffold dan integrasi nyata ditahan. Acuan PRD G2, API 10, SEC-01/02/08.

### N | Negotiable

- **Q-01 · Siapa memindahkan tiket `New` ke `Manual Triage` ketika P0A tidak mempunyai AI?** Rekomendasi PO/BA/Ops: peninjau yang punya grant triase menekan “Mulai triase manual” dari state `New`, lalu penugasan merupakan tindakan terpisah. PRD §3 mengizinkan aksi eksplisit; BA `AC-07.01` dan `AC-07.03` membuktikan varian AI di P0B; `AC-07.05` hanya fokus/keyboard, sedangkan `AC-09.02` sudah mengasumsikan `Manual Triage`. Alternatif: readiness sistem manual menurut aturan tertulis, dengan bukti penerimaan tetap `New` dan tanpa assignment otomatis. Karena opsi itu mengubah trigger/state proof, BA dan QA perlu mengubah kontrak/UAT sebelum komitmen. Tidak membawa AC P0B sebagai bukti P0A. **Dampak:** assignment dan demo belum bisa diestimasi secara andal.
- **Q-03 · Bolehkah lead memverifikasi tiket yang ia kerjakan sebagai PIC?** Rekomendasi PO/Ops + Security: tidak, gunakan validator kedua yang masih berhak pada antrean. Derivasi hak berdasarkan identitas, bukan nama role saja. Untuk shift dengan satu orang, biarkan tiket `Resolved` menunggu validator; opsi pengecualian membutuhkan policy eksplisit, cakupan, dasar izin dan bukti actor yang bisa diaudit. `AC-11.07` melarang PIC-only dan `AC-11.10` menunggu policy akun ganda; jangan memperlakukan opsi sebagai keputusan yang sudah ada. **Dampak:** verifikasi akhir tertahan.
- **Q-09 · Saat lead mengembalikan hasil, bukti dan akses apa dipertahankan?** Rekomendasi PO/Ops: alasan wajib; PIC yang masih sah tetap ditugaskan dan status `In Progress`; jika tidak, rute ke `Manual Triage` sambil mengunci assignment lama agar tidak dianggap aktif. Riwayat actor, receipt dan waktu awal tetap jejak yang terlingkup. Jika butuh pindah PIC langsung, bahas sebagai keputusan assignment terpisah, bukan efek Return. **Dampak:** FE/BE return dan kasus `AC-11.02` serta `AC-11.03` perlu wording, event dan UI error yang disepakati.

### V | Valuable

- **Q-07 · Bukti apa yang cukup untuk PO menerima demo internal?** Rekomendasi PO/Ops/QA: jalankan jalur positif dan kegagalan minimum di §1 dengan bukti committed, termasuk hak lintas A/B, PIC-only, dan outcome tak pasti. Untuk G3, bawa ringkasan event agregat tanpa raw export dan batas kapasitas/safety yang telah disahkan. Jika hanya presentasi UI, tandai review prototipe dan jangan catat AC sebagai Lulus. Tidak menetapkan target kinerja/ROI dari fixture. **Dampak:** verifikasi `TL-S1-02` dan kesiapan G3 tertahan. Acuan FR-07/08, QA T-11/T-12/T-13, Release G3.

### E | Estimable

- **Q-04 · Berapa lama hasil kirim aman dicek ulang, dan siapa menangani hasil yang belum pasti setelah batas itu?** Rekomendasi PO/Ops/Tech/Privacy: ikat intent pada actor/tenant/operasi/payload; saat submit putus, gunakan lookup berizin dulu, pertahankan intent, dan izinkan replay identik dalam jendela resmi. Menunggu prosedur rekonsiliasi, tidak ada kunci baru otomatis, termasuk setelah expired. Jika jendela terlalu pendek, pekerjaan manual meningkat; terlalu panjang menambah biaya retensi. Tetapkan jendela, expiry/failure policy dan owner rekonsiliasi sebelum estimasi. **Dampak:** kontrak receipt intake dan assignment tertahan. Acuan AC-03.07, AC-20.01 sampai AC-20.07, API 10.
- **Q-05 · Berapa batas field, bentuk bukti dan kelas data yang diizinkan?** Rekomendasi PO/Ops/Privacy: web teks saja, judul/deskripsi wajib dan prioritas opsional; ringkasan bukti P0A tidak memuat lampiran, secret atau fetch URL. Putuskan panjang judul/deskripsi/bukti, opsi prioritas, format rujukan, retensi/penghapusan dan policy tampilan denial sebelum acceptance. Bukti lebih kaya memperluas storage dan persetujuan data. **Dampak:** validasi, pesan UI dan skenario batas tidak siap. Acuan `AC-03.02`, `AC-03.03`, `AC-03.08`, `AC-10.05`, `AC-10.06`, `AC-10.08`, `AC-14.08` dan SEC-06/09.
- **Q-10 · Peran mana yang benar-benar tersedia dan siapa pemilik pemulihan?** Rekomendasi Tech Lead/PO: isi pemilik FE, BE, QA, Security/Privacy, Ops/SRE, serta validator cadangan sebelum memberi estimasi; tetapkan volume sintetis, batas retry/load, RTO/RPO dan kriteria berhenti bersama pemilik. Jika kapasitas kurang, tarik bagian pertama dengan bukti yang jelas dan tinjau ulang target demo, bukan menyingkirkan kontrol. **Dampak:** sprint commitment dan klaim `AC-13.06`/`AC-14.06` belum sah.

### S | Small

- **Q-11 · Apakah desain satu antrean boleh memakai katalog versi sintetis sebelum editor lengkap?** Rekomendasi PO/Ops: gunakan fixture versi yang sudah direview dan tunjukkan pembatas pair/PIC sekarang; editor publish, histori dan administrasi lengkap mengikuti kartu G3. Alternatif editor pada irisan pertama mengurangi langkah manual tetapi memajukan versi/config conflict dan tes akses admin. Jika edit mandiri wajib, ubah garis potong secara eksplisit. **Dampak:** jalur intake/assignment atau penambahan ruang lingkup. Acuan AC-05.01 sampai AC-05.04, AC-09.02, AC-09.03 dan NX-007.
- **Q-12 · Fitur P0A apa yang harus masuk demo pertama di luar alur close/return?** Rekomendasi PO: jalankan satu irisan lengkap dan letakkan Waiting/Resume, reassign, reopen/cancel, proyeksi audit penuh dan ringkasan setelahnya. Jika satu di antaranya wajib untuk skenario operasi awal, tarik pasangan FE+BE dan QA yang relevan, lalu re-evaluasi kapasitas. Jangan menggunakan deferral untuk mencabut gate G3. **Dampak:** prioritas backlog dan ekspektasi demo.

### T | Testable

- **Q-13 · Bagaimana QA membedakan “belum terkonfirmasi” dari “tidak commit”, dan kapan harus menahan demo?** Rekomendasi QA/Security: catat bukti before/after untuk tiket/event/audit/receipt, lakukan uji gagal yang disetujui di data sintetis, dan pahami 404 lookup tak memastikan rollback. Tahan alur jika core auth, penyimpanan atau audit gagal; tidak aktifkan mode manual yang melewati guard. Bila rollback dan retensi belum terbukti, jangan buka G3. **Dampak:** AC-03.06, AC-07.04, AC-07.06, AC-14.03, AC-14.09 dan AC-20.02 belum bisa dinyatakan lulus.
- **Q-14 · Apa oracle aksesibilitas, penolakan dan konflik yang ditandatangani?** Rekomendasi BA/QA/UX: tetapkan browser/device/AT yang disetujui dan cek label, fokus, error, keyboard serta state baca yang nyata; map denial, stale dan revoked pada kontrak tanpa melaporkan isi privat. [COPY-TBD Q-14] BA menulis string yang membedakan “hasil belum diketahui”, “izin berubah”, dan “muat ulang untuk memutus ulang”. Bukan sekadar tombol tersembunyi atau screenshot. **Dampak:** acceptance e2e UI dan akses belum siap. Acuan AC-03.09, AC-07.05, AC-16.01, AC-18.04.

## 5. Perubahan AC yang diusulkan, belum diterapkan

Gherkin berikut bahan rapat. Label `P-` adalah usulan penyempurnaan, **bukan ID AC baru**. BA mencatat hasil keputusan, memberi ID bila dibutuhkan, memperbarui trace/UAT secara eksplisit dan mempertahankan nomor yang sudah ada.

### P-01 (Tambah cakupan positif manual P0A, Q-01; referensi AC-07.05 dan AC-09.02)

```gherkin
Given tiket web berstatus New tanpa PIC dan fitur AI tidak aktif pada P0A
  And peninjau aktif berhak memulai triase pada workspace dan antrean tiket
When peninjau memilih tindakan "Mulai triase manual" pada versi tiket terkini
Then tiket menjadi Manual Triage dengan PIC tetap kosong
  And tindakan tercatat dengan actor dan waktu sesuai kontrak event/audit
  And tiket tidak berubah menjadi Assigned sebelum keputusan penugasan manusia terpisah
```

Pasangan negatif usulan: bila hak atau versi berubah sebelum commit, tidak ada perubahan state, event/audit sukses, atau receipt sukses. Layanan inti tidak sehat mengikuti AC-07.04/AC-07.06. AC-07.01/AC-07.03 tetap P0B, tidak perlu dipindahkan.

### P-02 (Perjelas default verifikasi dan cabang Return, Q-03/Q-09; AC-11.01/AC-11.02/AC-11.03/AC-11.10)

```gherkin
Given tiket Resolved memiliki ringkasan bukti dan kebijakan memisahkan PIC dari validator
When PIC yang mengerjakan tiket mencoba menutupnya dengan role Lead pada akun yang sama
Then tiket tetap Resolved dan tidak ada event penutupan sukses
  And validator berbeda yang masih berwenang dapat memeriksa dan menutupnya
```

Pada Return beralasan, uji dengan dua fixture: PIC masih sah → `In Progress` dengan PIC sama; PIC tak lagi sah → `Manual Triage` yang memerlukan keputusan baru. Pada keduanya, first_resolved_at dan first_assigned_at tidak ditimpa. Cabang pengecualian dual-role hanya ditulis jika PO/Security mengesahkan kebijakan yang berbeda.

### P-03 (Perjelas hasil tidak pasti, Q-04/Q-13; AC-20.02/AC-20.05/AC-20.06)

```gherkin
Given respons submit hilang dan pemeriksaan bukti berizin belum menemukan hasil yang terlihat
When pelapor atau peninjau memeriksa hasil dari intent yang sama
Then tampilan menyebut hasil belum terkonfirmasi
  And tidak ada intent baru atau mutasi otomatis
  And hanya replay dengan kunci dan payload identik dalam jendela disetujui yang dapat dipilih
```

Uji ulang dengan commit yang sudah terjadi, izin dicabut, konflik isi dan jendela yang telah habis. Setelah expiry, rekonsiliasi melalui SOP yang disahkan; tidak mencoba submit baru secara otomatis. Nilai jendela dan kebijakan kunci belum diisi.

### Catatan batas sumber

- `AC-15.03` tetap P0A walau parent `US-15` dan requirement `FR-09` terkait marketing P1. Validasi masuk privat tanpa landing; jangan menarik AC-15.01/.02/.04 ke sprint.
- `AC-13.01/.03/.04/.05/.06` P0A. Catat event sejak awal dan siapkan agregat/tes kinerja setelah irisan; `AC-13.02/.09/.10/.11` tetap P0V. Tidak ada angka SLA/p95/RTO/RPO atau ambang lulus yang diisi dari contoh.
- `AC-20.04` terhubung ke `NXAC-FR-06-B` dan `NXAC-FR-01-B` sesuai BA. Perlu bukti untuk konteks receipt dan pencabutan, tidak mengubah mapping spreadsheet diam-diam.
- `AC-02.08` mensyaratkan akses darurat tetap tidak aktif tanpa izin. P0A tidak membangun jalan pintas admin; cabang hipotetis hanya relevan sesudah keputusan dan peninjauan Security.

## 6. Definition of Ready dan Definition of Done

**Verdict: belum siap estimasi.** Bawa Q-01 ke PO/BA terlebih dahulu: tanpa pemicu `New → Manual Triage` yang disepakati, AC penugasan tidak punya entry state yang bisa dibuktikan. Berikutnya sepakati Q-03 serta Q-04 bersama Ops/Security, dan tutup gate berikut sebelum sprint commit.

| INVEST | Status | Alasan |
| --- | --- | --- |
| Independent | WARN | Inti tidak perlu AI/Telegram, tetapi SoR, cakupan akses dan kontrak lintas FE/BE belum dikunci (Q-02/Q-06/Q-08). |
| Negotiable | WARN | Trigger triase dan aturan verifikasi diri masih pilihan terbuka (Q-01/Q-03). |
| Valuable | PASS | Demo berbasis hasil yang dapat diamati, tanpa ketergantungan AI; target bisnis/pilot bukan klaim sprint. |
| Estimable | FAIL | Batas data/receipt dan pemilik/kapasitas belum disepakati (Q-04/Q-05/Q-10). |
| Small | WARN | Irisan vertikal telah dipisah dari kelengkapan G3; kapasitas dan garis potong perlu persetujuan (Q-11/Q-12). |
| Testable | WARN | 89 referensi UAT siap dilacak, tetapi gap manual dan oracle status/role belum ditutup (Q-01/Q-03/Q-13/Q-14). |

**Ready untuk menarik kartu:**

- [ ] Scope G2, satu antrean/SoR, role dan lifecycle termasuk manual entry, dual-role dan Return, serta pemisahan tenant disahkan oleh pemilik yang tepat.
- [ ] BA menyelaraskan AC yang ambigu; QA menyepakati coverage, langkah, fixture, expected result serta bukti minimum. Status sumber tetap `Belum diuji` sampai eksekusi nyata yang berizin.
- [ ] Kontrak FE/BE/QA disetujui: typed API, role, error/bukti, versi yang stale, recovery, batas payload/retensi, dan siapa yang menangani hasil tidak diketahui.
- [ ] Pemilik tunggal per kartu/wiring serta reviewer dan kapasitas baru dicatat setelah penyelarasan. Tidak ada tanggal/estimasi implisit dari urutan dependensi.

**Done untuk kartu yang masuk sprint dan demo internal:**

- [ ] Build yang direview dan dapat ditelusuri memenuhi AC yang diklaim. Jalankan lint/format/typecheck/test yang disahkan pada proyek kemudian; rekam hasil aktual, bukan keluaran yang diasumsikan.
- [ ] Bukti positif/negatif dari fixture sintetis: actor/tenant dan objek sah, hak tidak berlaku/cabut, validasi, idempotensi/race, receipt yang belum pasti, serta rollback mutasi dan audit. UI memakai typed contract dan menjaga keyboard/fokus/pesan.
- [ ] Setiap mutasi material pada jalur demo menyimpan tiket atau keputusan, event, audit, dan receipt dalam satu commit; tidak ada efek/bukti sukses pada penolakan. Buat bukti minimal tanpa token, data pelanggan atau isi log mentah.
- [ ] Untuk tiap bukti catat AC/UAT, build, lingkungan sintetis, status, hasil aktual, bukti, dan defect. Skenario terblokir atau belum dijalankan tetap begitu; PO/Ops dapat memeriksa alurnya.
- [ ] Langkah uji bisa dibalik: gunakan fixture isolasi, jangan menyentuh data/sistem nyata, lakukan reset fixture atau rollback hanya dalam lingkungan yang diizinkan dan catat keadaan setelah tindakan. Ketidaksehatan akses/data/audit menghentikan jalur terdampak. Tidak ada Critical/High kontrol terbuka untuk gate terkait.
- [ ] **G3 terpisah:** butuh bukti runtime lengkap manual, A/B, aksesibilitas, load yang disepakati, recovery sintetis yang yang hasilnya dapat direkonsiliasi, retensi, integritas artefak dan persetujuan pihak berwenang. Demo internal saja tidak cukup dan tidak mengotorisasi pilot/rilis.

## 7. Matriks BA → UAT → backlog

Satu baris per AC P0A; nomor baris menunjukkan lokasi pada sheet `Acceptance Criteria` dan `Test Case P0A`. Seluruh hasil tetap **Belum diuji**. “Kartu utama” hanya pemetaan tanggung jawab rencana, bukan jaminan cakupan implementasi. `NXAC-*` ditulis persis sesuai sumber.

| US | AC · baris BA | UAT · baris kasus | Metode | Kriteria PRD/RTM | Kartu utama |
| --- | --- | --- | --- | --- | --- |
| `US-01` | `AC-01.01` · 2 | `UAT-P0A-01.01` · 7 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.02` · 3 | `UAT-P0A-01.02` · 8 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.03` · 4 | `UAT-P0A-01.03` · 9 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.04` · 5 | `UAT-P0A-01.04` · 10 | UAT Bisnis | `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.05` · 6 | `UAT-P0A-01.05` · 11 | UAT + QA | `NXAC-FR-01-A`, `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.06` · 7 | `UAT-P0A-01.06` · 12 | UAT + QA | `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-01` | `AC-01.07` · 8 | `UAT-P0A-01.07` · 13 | QA Teknis | `NXAC-SEC-01-A` | `BE-S1-01` |
| `US-02` | `AC-02.01` · 9 | `UAT-P0A-02.01` · 14 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-03-A` | `BE-S1-01` |
| `US-02` | `AC-02.02` · 10 | `UAT-P0A-02.02` · 15 | UAT Bisnis | `NXAC-SEC-01-B`, `NXAC-SEC-02-A` | `FE-S1-01` |
| `US-02` | `AC-02.03` · 11 | `UAT-P0A-02.03` · 16 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-02-A` | `BE-S1-01` |
| `US-02` | `AC-02.04` · 12 | `UAT-P0A-02.04` · 17 | UAT Bisnis | `NXAC-SEC-01-B` | `FE-S1-01` |
| `US-02` | `AC-02.05` · 13 | `UAT-P0A-02.05` · 18 | QA Teknis | `NXAC-NFR-01-A`, `NXAC-SEC-02-A` | `BE-S1-01` |
| `US-02` | `AC-02.06` · 14 | `UAT-P0A-02.06` · 19 | QA Teknis | `NXAC-SEC-02-B` | `BE-S1-01` |
| `US-02` | `AC-02.07` · 15 | `UAT-P0A-02.07` · 20 | UAT + QA | `NXAC-SEC-03-A` | `BE-S1-01` |
| `US-02` | `AC-02.08` · 16 | `UAT-P0A-02.08` · 21 | QA Teknis | `NXAC-SEC-03-B` | `BE-S1-01` |
| `US-03` | `AC-03.01` · 18 | `UAT-P0A-03.01` · 22 | UAT + QA | `NXAC-FR-02-A` | `BE-S1-03` |
| `US-03` | `AC-03.02` · 19 | `UAT-P0A-03.02` · 23 | UAT Bisnis | `NXAC-FR-02-A`, `NXAC-SEC-06-A` | `FE-S1-02` |
| `US-03` | `AC-03.03` · 20 | `UAT-P0A-03.03` · 24 | UAT + QA | `NXAC-FR-02-A`, `NXAC-SEC-06-A` | `BE-S1-03` |
| `US-03` | `AC-03.04` · 21 | `UAT-P0A-03.04` · 25 | UAT Bisnis | `NXAC-FR-02-A` | `FE-S1-02` |
| `US-03` | `AC-03.05` · 22 | `UAT-P0A-03.05` · 26 | UAT Bisnis | `NXAC-SEC-03-A` | `BE-S1-03` |
| `US-03` | `AC-03.06` · 23 | `UAT-P0A-03.06` · 27 | QA Teknis | `NXAC-FR-02-A`, `NXAC-SEC-08-A` | `BE-S1-03` |
| `US-03` | `AC-03.07` · 24 | `UAT-P0A-03.07` · 28 | QA Teknis | `NXAC-FR-02-B`, `NXAC-NFR-02-A` | `BE-S1-03` |
| `US-03` | `AC-03.08` · 25 | `UAT-P0A-03.08` · 29 | UAT + QA | `NXAC-SEC-06-A`, `NXAC-SEC-06-B` | `BE-S1-03` |
| `US-03` | `AC-03.09` · 26 | `UAT-P0A-03.09` · 30 | UAT + QA | `NXAC-NFR-04-A`, `NXAC-NFR-04-B` | `FE-S1-02` |
| `US-05` | `AC-05.01` · 34 | `UAT-P0A-05.01` · 31 | UAT Bisnis | `NXAC-FR-04-A` | `BE-S1-09` |
| `US-05` | `AC-05.02` · 35 | `UAT-P0A-05.02` · 32 | UAT Bisnis | `NXAC-FR-04-A`, `NXAC-SEC-02-A` | `BE-S1-09` |
| `US-05` | `AC-05.03` · 36 | `UAT-P0A-05.03` · 33 | UAT Bisnis | `NXAC-FR-04-A` | `BE-S1-09` |
| `US-05` | `AC-05.04` · 37 | `UAT-P0A-05.04` · 34 | UAT + QA | `NXAC-FR-04-A`, `NXAC-SEC-03-A` | `BE-S1-09` |
| `US-07` | `AC-07.04` · 47 | `UAT-P0A-07.04` · 35 | QA Teknis | `NXAC-NFR-02-A`, `NXAC-SEC-08-A` | `BE-S1-05` |
| `US-07` | `AC-07.05` · 48 | `UAT-P0A-07.05` · 36 | UAT Bisnis | `NXAC-NFR-04-A` | `FE-S1-04` |
| `US-07` | `AC-07.06` · 49 | `UAT-P0A-07.06` · 37 | QA Teknis | `NXAC-NFR-02-A`, `NXAC-SEC-11-A` | `BE-S1-05` |
| `US-09` | `AC-09.02` · 57 | `UAT-P0A-09.02` · 38 | UAT + QA | `NXAC-FR-06-A` | `BE-S1-06` |
| `US-09` | `AC-09.03` · 58 | `UAT-P0A-09.03` · 39 | UAT Bisnis | `NXAC-FR-06-A` | `BE-S1-06` |
| `US-09` | `AC-09.05` · 60 | `UAT-P0A-09.05` · 40 | UAT + QA | `NXAC-FR-06-A`, `NXAC-SEC-03-A` | `BE-S1-06` |
| `US-10` | `AC-10.01` · 62 | `UAT-P0A-10.01` · 41 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-07` |
| `US-10` | `AC-10.02` · 63 | `UAT-P0A-10.02` · 42 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-10` |
| `US-10` | `AC-10.03` · 64 | `UAT-P0A-10.03` · 43 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-10` |
| `US-10` | `AC-10.04` · 65 | `UAT-P0A-10.04` · 44 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-10` |
| `US-10` | `AC-10.05` · 66 | `UAT-P0A-10.05` · 45 | UAT Bisnis | `NXAC-FR-03-A`, `NXAC-FR-03-B` | `BE-S1-07` |
| `US-10` | `AC-10.06` · 67 | `UAT-P0A-10.06` · 46 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-07` |
| `US-10` | `AC-10.07` · 68 | `UAT-P0A-10.07` · 47 | UAT + QA | `NXAC-FR-03-A`, `NXAC-SEC-03-A` | `BE-S1-07` |
| `US-10` | `AC-10.08` · 69 | `UAT-P0A-10.08` · 48 | UAT Bisnis | `NXAC-FR-03-A`, `NXAC-SEC-06-A` | `BE-S1-10` |
| `US-10` | `AC-10.09` · 70 | `UAT-P0A-10.09` · 49 | UAT + QA | `NXAC-FR-03-A` | `BE-S1-07` |
| `US-11` | `AC-11.01` · 71 | `UAT-P0A-11.01` · 50 | UAT Bisnis | `NXAC-FR-03-B` | `BE-S1-08` |
| `US-11` | `AC-11.02` · 72 | `UAT-P0A-11.02` · 51 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-08` |
| `US-11` | `AC-11.03` · 73 | `UAT-P0A-11.03` · 52 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-08` |
| `US-11` | `AC-11.04` · 74 | `UAT-P0A-11.04` · 53 | UAT Bisnis | `NXAC-FR-03-A`, `NXAC-FR-03-B` | `BE-S1-11` |
| `US-11` | `AC-11.05` · 75 | `UAT-P0A-11.05` · 54 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-11` |
| `US-11` | `AC-11.06` · 76 | `UAT-P0A-11.06` · 55 | UAT + QA | `NXAC-FR-03-A` | `BE-S1-11` |
| `US-11` | `AC-11.07` · 77 | `UAT-P0A-11.07` · 56 | UAT + QA | `NXAC-FR-03-B` | `BE-S1-08` |
| `US-11` | `AC-11.08` · 78 | `UAT-P0A-11.08` · 57 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-11` |
| `US-11` | `AC-11.09` · 79 | `UAT-P0A-11.09` · 58 | UAT Bisnis | `NXAC-FR-03-A` | `BE-S1-11` |
| `US-11` | `AC-11.10` · 80 | `UAT-P0A-11.10` · 59 | UAT + QA | `NXAC-FR-03-B`, `NXAC-SEC-03-A` | `BE-S1-08` |
| `US-12` | `AC-12.01` · 81 | `UAT-P0A-12.01` · 60 | UAT Bisnis | `NXAC-FR-03-B`, `NXAC-FR-06-A` | `BE-S1-12` |
| `US-12` | `AC-12.02` · 82 | `UAT-P0A-12.02` · 61 | UAT Bisnis | `NXAC-FR-03-B`, `NXAC-FR-06-A` | `BE-S1-12` |
| `US-12` | `AC-12.03` · 83 | `UAT-P0A-12.03` · 62 | UAT + QA | `NXAC-FR-06-A`, `NXAC-SEC-03-A` | `BE-S1-12` |
| `US-12` | `AC-12.04` · 84 | `UAT-P0A-12.04` · 63 | UAT Bisnis | `NXAC-FR-03-A`, `NXAC-FR-06-A` | `BE-S1-12` |
| `US-12` | `AC-12.05` · 85 | `UAT-P0A-12.05` · 64 | UAT Bisnis | `NXAC-FR-06-B`, `NXAC-FR-03-B` | `BE-S1-12` |
| `US-13` | `AC-13.01` · 86 | `UAT-P0A-13.01` · 65 | UAT + QA | `NXAC-FR-07-A` | `BE-S1-14` |
| `US-13` | `AC-13.03` · 88 | `UAT-P0A-13.03` · 66 | UAT Bisnis | `NXAC-FR-07-A`, `NXAC-FR-07-B` | `BE-S1-14` |
| `US-13` | `AC-13.04` · 89 | `UAT-P0A-13.04` · 67 | UAT + QA | `NXAC-SEC-02-A`, `NXAC-SEC-09-A` | `BE-S1-14` |
| `US-13` | `AC-13.05` · 90 | `UAT-P0A-13.05` · 68 | UAT + QA | `NXAC-FR-07-A`, `NXAC-NFR-05-A` | `BE-S1-14` |
| `US-13` | `AC-13.06` · 91 | `UAT-P0A-13.06` · 69 | QA Teknis | `NXAC-NFR-03-A` | `TL-S1-03` |
| `US-14` | `AC-14.01` · 97 | `UAT-P0A-14.01` · 70 | UAT Bisnis | `NXAC-FR-08-A`, `NXAC-SEC-08-A` | `BE-S1-13` |
| `US-14` | `AC-14.02` · 98 | `UAT-P0A-14.02` · 71 | UAT + QA | `NXAC-FR-08-A`, `NXAC-SEC-08-B` | `BE-S1-13` |
| `US-14` | `AC-14.03` · 99 | `UAT-P0A-14.03` · 72 | QA Teknis | `NXAC-FR-08-B`, `NXAC-SEC-08-B` | `TL-S1-02` |
| `US-14` | `AC-14.04` · 100 | `UAT-P0A-14.04` · 73 | UAT + QA | `NXAC-SEC-03-A` | `BE-S1-13` |
| `US-14` | `AC-14.05` · 101 | `UAT-P0A-14.05` · 74 | UAT Bisnis | `NXAC-FR-08-B`, `NXAC-SEC-02-A` | `BE-S1-13` |
| `US-14` | `AC-14.06` · 102 | `UAT-P0A-14.06` · 75 | QA Teknis | `NXAC-FR-08-B`, `NXAC-NFR-02-B`, `NXAC-SEC-08-B`, `NXAC-SEC-09-B` | `TL-S1-03` |
| `US-14` | `AC-14.07` · 103 | `UAT-P0A-14.07` · 76 | QA Teknis | `NXAC-NFR-05-A`, `NXAC-SEC-11-A` | `TL-S1-03` |
| `US-14` | `AC-14.08` · 104 | `UAT-P0A-14.08` · 77 | QA Teknis | `NXAC-NFR-05-B`, `NXAC-SEC-09-A` | `TL-S1-03` |
| `US-14` | `AC-14.09` · 105 | `UAT-P0A-14.09` · 78 | QA Teknis | `NXAC-SEC-11-B`, `NXAC-NFR-01-B` | `TL-S1-03` |
| `US-15` | `AC-15.03` · 109 | `UAT-P0A-15.03` · 79 | UAT Bisnis | `NXAC-FR-09-B` | `FE-S1-01` |
| `US-16` | `AC-16.01` · 111 | `UAT-P0A-16.01` · 80 | UAT + QA | `NXAC-FR-06-B`, `NXAC-SEC-08-A` | `BE-S1-06` |
| `US-16` | `AC-16.02` · 112 | `UAT-P0A-16.02` · 81 | QA Teknis | `NXAC-FR-06-B`, `NXAC-NFR-02-A` | `BE-S1-06` |
| `US-16` | `AC-16.03` · 113 | `UAT-P0A-16.03` · 82 | QA Teknis | `NXAC-FR-06-B` | `BE-S1-06` |
| `US-18` | `AC-18.01` · 119 | `UAT-P0A-18.01` · 83 | UAT Bisnis | `NXAC-FR-01-A`, `NXAC-SEC-01-B` | `BE-S1-01` |
| `US-18` | `AC-18.02` · 120 | `UAT-P0A-18.02` · 84 | UAT + QA | `NXAC-FR-01-B`, `NXAC-SEC-01-B` | `BE-S1-01` |
| `US-18` | `AC-18.03` · 121 | `UAT-P0A-18.03` · 85 | QA Teknis | `NXAC-FR-01-B`, `NXAC-SEC-01-B` | `BE-S1-06` |
| `US-18` | `AC-18.04` · 122 | `UAT-P0A-18.04` · 86 | UAT + QA | `NXAC-FR-01-B`, `NXAC-SEC-01-B` | `FE-S1-01` |
| `US-18` | `AC-18.05` · 123 | `UAT-P0A-18.05` · 87 | QA Teknis | `NXAC-SEC-04-A`, `NXAC-SEC-04-B` | `TL-S1-03` |
| `US-18` | `AC-18.06` · 124 | `UAT-P0A-18.06` · 88 | QA Teknis | `NXAC-SEC-10-A`, `NXAC-SEC-10-B` | `TL-S1-03` |
| `US-20` | `AC-20.01` · 131 | `UAT-P0A-20.01` · 89 | UAT + QA | `NXAC-FR-02-B`, `NXAC-NFR-02-A` | `BE-S1-04` |
| `US-20` | `AC-20.02` · 132 | `UAT-P0A-20.02` · 90 | UAT + QA | `NXAC-FR-02-B` | `BE-S1-04` |
| `US-20` | `AC-20.03` · 133 | `UAT-P0A-20.03` · 91 | QA Teknis | `NXAC-FR-02-B` | `BE-S1-04` |
| `US-20` | `AC-20.04` · 134 | `UAT-P0A-20.04` · 92 | UAT + QA | `NXAC-FR-06-B`, `NXAC-FR-01-B` | `BE-S1-04` |
| `US-20` | `AC-20.05` · 135 | `UAT-P0A-20.05` · 93 | QA Teknis | `NXAC-FR-02-B`, `NXAC-NFR-02-A` | `BE-S1-04` |
| `US-20` | `AC-20.06` · 136 | `UAT-P0A-20.06` · 94 | UAT + QA | `NXAC-FR-06-B`, `NXAC-FR-02-B`, `NXAC-NFR-02-A` | `BE-S1-04` |
| `US-20` | `AC-20.07` · 137 | `UAT-P0A-20.07` · 95 | QA Teknis | `NXAC-FR-02-B`, `NXAC-SEC-02-A` | `BE-S1-04` |

## 8. Penutupan grooming

Bawa Q-01, Q-03, Q-04, Q-06 dan Q-08 terlebih dahulu ke PO/BA/Tech/Security. Setelah ada jawaban, BA merapikan Gherkin dan workbook, pemilik produk memutus garis potong, lalu Tech Lead mengikat pemilik, dependensi, estimasi dan rencana pembuktian. Grooming ini tidak mengubah persetujuan, kode, lingkungan, atau status tes.

Sidik jari sumber:

- BA v0.2 SHA-256: `1b7f7b10780eabfe2f106e4ffab008097b394015a4caec7574d8148520d161ab`.
- UAT P0A v0.2 SHA-256: `a0d0be612274770021324b9b722baa5ecf65bcf8e511896614a398f1981ade0b`.
- PRD usulan rev 0.2 SHA-256: `9d46ef3d111304ffd2dabd9d033465faaddb921b0496452418535c238fd03c09`.
- RTM rev 0.2 SHA-256: `d653cbe8e4acb07716437c1dc7aa93ce2e518bfe3beea38598f7b568ac9c58d2`.
