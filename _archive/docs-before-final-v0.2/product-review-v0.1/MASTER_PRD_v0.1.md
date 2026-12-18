# NEXORA · Master PRD v0.1

**Status:** draf usulan review independen, belum disetujui atau siap dibangun. **Pengambil keputusan:** Product Owner (PO) setelah role dan sponsor dikonfirmasi. **Sumber:** `NEXORA_Product_Documentation_v0.1.docx` (S, 8 halaman) dan brief review (B). Bukti/tautan internal: [review](PRODUCT_REVIEW.md), [scope](MVP_SCOPE.md), [risiko](RISK_REGISTER.md), [keputusan](OPEN_QUESTIONS_FOR_PRODUCT_OWNER.md), [pilot](PILOT_AND_SUCCESS_METRICS.md), [traceability](REQUIREMENTS_TRACEABILITY_MATRIX.md).

## 1. Masalah, hasil dan batas

- [S] Dokumen konsep mengusulkan alur informasi → keputusan → tindakan → perbaikan, triage AI dengan review manusia, dan pengukuran baseline/pilot (S §01–02, §06). S tidak membuktikan frekuensi masalah atau bahwa proses perusahaan belum punya sistem.
- [H] Pada satu antrean dengan volume dan pola salah-rute terukur, bantuan rekomendasi yang bisa dijelaskan mengurangi waktu hingga assignment sah, tanpa menurunkan kualitas/kontrol dan dengan biaya total yang layak. Hipotesis batal jika friksi terbesar berada pada approval/kapasitas setelah assignment atau sistem yang ada lebih efektif.
- [P] Pilih satu antrean R&D/Infra berdasar observasi. Pengguna awal memiliki source of truth, reviewer, lead dan data yang diizinkan. Security ikut menilai, bukan otomatis menjadi peserta pilot berdata sensitif.
- [O] Nama sponsor, owner SLA, sistem pencatatan, volume, kualitas outcome, biaya, jendela pilot, data/model hosting, kapasitas, serta target/batas: semua TBD. Tidak ada keputusan produk komersial, vendor, stack, harga, timeline, kontrak SLA atau komitmen produksi.
- [P] Tujuan keputusan: PO mendapat paket bukti untuk Go, Revise, atau No-Go; hanya “Go” yang sah dan terbatas membuka langkah pilot lanjutan, bukan otomatis memperluas akses, tenant atau produk.

## 2. Persona dan perjalanan

| Persona | Perjalanan pilot | Hak minimum yang harus divalidasi (D06) |
|---|---|---|
| Reporter | Sign In/undangan → workspace sah → input minimum → lacak laporannya dan tambah klarifikasi yang diizinkan | Tiket sendiri atau scope yang disetujui; tidak memilih assignment final |
| Reviewer/triage | Inbox → cek sumber, panduan dan saran/abstain → approve/correct/reject atau triage manual → konfirmasi assignment | Hanya queue/tiket yang dipegang; putusan eksplisit dan dapat diaudit |
| PIC | My Tasks → investigasi → Working/Waiting dengan alasan → catat bukti minimum → Resolved | Tiket tugasnya; tidak bisa menutup sendiri bila pemisahan peran diwajibkan |
| Lead/validator | Buka hasil → verifikasi atau reopen → cek antrean, reassign yang sah dan rekonsiliasi metrik | Queue yang ditugaskan; akuntabel untuk scope dan penutupan |
| Org admin / audit reader | Undang/nonaktifkan member, kelola role/panduan; pembaca audit memeriksa jejak sesuai fungsi | Least privilege; tidak menggabungkan hak admin dengan akses isi tiket secara otomatis |
| Sponsor/PO | Lihat metrik agregat dan keterbatasan → putuskan langkah berikut | Tidak memerlukan akses isi kasus individual |
| Ops/SRE/Security | Pantau kegagalan; hentikan AI atau keseluruhan trial jika diperlukan; tindak lanjuti insiden | Akses operasi terbatas dan diaudit, bukan akses tenant bebas |

Jalur pulih: jika saran tidak layak, cek alasan dan pilih manual; jika sesi/member hilang, return ke sign-in tanpa data; jika versi stale, refresh tanpa menimpa putusan; jika assignee/queue tidak aktif, reviewer menangani kembali. Pelapor tidak melihat alasan teknis sensitif atau informasi tenant lain.

## 3. Workflow dan data

1. **Intake:** web menerima data minimal dengan waktu server; idempotency untuk retry; tidak ada impor historis, intake publik, atau lampiran yang belum dibolehkan. Tenant berasal dari akses sah, bukan dari isi laporan.
2. **Triage:** New → Pending Review atau Manual Triage. Review yang berwenang dapat memindahkan ke jalur manual; AI hanya menulis status terpisah sebagai usulan, tidak mengubah assignment atau status bisnis berwenang.
3. **Pelaksanaan:** reviewer mengesahkan Assigned; PIC memulai In Progress. In Progress ↔ Waiting dengan alasan dan event waktu, lalu PIC menyerahkan ringkasan bukti → Resolved. Reviewer/lead melakukan Closed atau mengembalikan ke In Progress/Manual Triage bila bukti atau penugasan tidak lagi sah. Closed → Manual Triage oleh reviewer/lead bila diputuskan reopen; riwayat penugasan awal tetap ada. Reassignment tanpa menutup tiket memerlukan keputusan reviewer dan alasan, dan bila perlu kembali ke Manual Triage; cancellation oleh lead dari keadaan belum Closed dengan alasan. Konfirmasi legal transisi dan hak di D06, uji seluruh adjacency matrix.
4. **Pengukuran:** tangkap workflow/decision event dengan ID untuk deduplikasi, atribusi role, waktu UTC dan definisi baseline. Jangan menyamakan status In Progress dengan jam kerja aktif aktual.
5. **Resiliensi:** provider down/disabled/tidak pasti → jalur manual; ketika kontrol data/audit inti gagal, hentikan bagian yang tidak bisa dioperasikan dengan aman. Tidak mengirim perintah ke luar jalur.

| Entitas | Minimum dan batas |
|---|---|
| Organisasi, user, membership, role/queue | ID, scope, status & perubahan; membership berwenang adalah sumber kebenaran |
| Tiket dan sumber | ID internal, tenant, source/time, isi relevan, kategori/queue/PIC, status/revisi; SLA hanya bila disepakati; gunakan ringkasan bukti tanpa rahasia |
| Routing guide | Version ID, kategori/queue aktif, aturan dan owner; versi signifikan dicatat dalam keputusan |
| Saran AI | Schema/version, kategori/queue, rujukan aturan dan data hilang, status valid/abstain, timestamp, ID keputusan bila di-review; minimalkan prompt/log, tidak memuat reasoning privat |
| Human decision | Referensi saran/versi tiket, reviewer, aksi/tujuan, alasan review/reroute; tidak dapat digantikan proses AI |
| Event/audit dan telemetry | ID/event type, actor/role scope, waktu server, parent referensi, perubahan minimum; akses, retensi dan penghapusan berbeda per kategori; agregat sesuai risiko |

## 4. Persyaratan dan kriteria penerimaan

Seluruh item berikut berstatus **[P] diusulkan, belum diuji/disetujui**. AC merupakan kondisi observabel, bukan bukti kelulusan. TBD pada batas yang terkait data/biaya/kinerja menghalangi gate terkait; tidak boleh diisi setelah melihat outcome. Ketentuan keamanan yang negatif seperti tidak ada akses lintas tenant atau assignment tanpa otorisasi adalah guardrail yang diusulkan, bukan janji bahwa insiden sudah tidak ada. “Ketergantungan” menunjukkan kebutuhan logis, bukan penetapan stack; gate lengkap ada di [protokol pilot](PILOT_AND_SUCCESS_METRICS.md).

### FR-01 · Autentikasi dan keanggotaan

**P0 · Fungsional/Identitas** · Gate: G2 · Owner verifikasi usulan: QA + Security  
**Sumber/keputusan:** §03 hlm.4; FR-01 hlm.5; §05 hlm.6; D04 D06. **Ketergantungan:** —.

Gunakan identitas terverifikasi, undangan yang dibatasi organisasi, keanggotaan aktif dan role eksplisit; workspace hanya dapat dibuka dalam konteks organisasi sah.

- **AC-FR-01-01** — Pengunjung, sesi kedaluwarsa, dan undangan tidak sah tidak mendapat data privat; akun dengan keanggotaan aktif melihat hanya workspace dan kemampuan yang diizinkan.
- **AC-FR-01-02** — Saat admin berwenang menonaktifkan keanggotaan, permintaan berikutnya ditolak sesuai batas propagasi yang disetujui; perubahan tercatat. QA menguji inventaris role × tindakan termasuk role tanpa izin.

### FR-02 · Inbox dan intake web manual

**P0 · Fungsional** · Gate: G2 · Owner verifikasi usulan: QA + Ops  
**Sumber/keputusan:** FR-02 hlm.5 dipersempit; §02 hlm.3; D02 D05. **Ketergantungan:** FR-01; SEC-01; SEC-02.

Reporter yang berwenang dapat membuat laporan manual dengan ringkasan, isi relevan yang disetujui, sumber web, waktu diterima, tenant, dan ID; tidak mengharuskan AI atau lampiran.

- **AC-FR-02-01** — Satu submit valid muncul satu kali pada Inbox tenant yang sesuai dengan ID, sumber, waktu server dan status New; field kurang atau payload terlalu besar ditolak dengan alasan, tanpa membuat tiket.
- **AC-FR-02-02** — Pengulangan permintaan atas kunci submit yang sama untuk tenant/pelapor yang sama mengembalikan tiket yang sama; jika isi berbeda, tolak konflik. Dengan AI nonaktif, hasil create yang valid tetap sama.

### FR-03 · Lifecycle tiket dan penyelesaian

**P0 · Fungsional** · Gate: G2 · Owner verifikasi usulan: QA + Ops  
**Sumber/keputusan:** §02 hlm.3; FR-03 hlm.5; §05 hlm.6; D02 D06. **Ketergantungan:** FR-02; FR-06; FR-08.

Partisipan hanya menjalankan transisi sesuai role; PIC/queue, alasan, komentar relevan dan ringkasan bukti terlacak hingga penutupan oleh reviewer/lead; tidak ada aksi eksternal otomatis.

- **AC-FR-03-01** — Uji alur menerima, menugaskan secara eksplisit, mengerjakan, menunggu dengan alasan, menyerahkan bukti, menutup, membuka kembali, dan membatalkan dengan alasan. Untuk setiap transisi terlarang atau role salah, keadaan tetap utuh.
- **AC-FR-03-02** — Dua perubahan terhadap versi tiket yang sama tidak saling menimpa diam-diam; versi sudah berubah meminta refresh. PIC tidak dapat menutup sendiri bila kebijakan pemisahan review berlaku; jejak penutupan menyimpan pemverifikasi.

### FR-04 · Panduan routing berversi

**P0 · Fungsional** · Gate: G2 · Owner verifikasi usulan: QA + Ops  
**Sumber/keputusan:** §02 hlm.3; FR-04 hlm.5; §05 hlm.6; D02 D06. **Ketergantungan:** FR-01; SEC-01.

Lead/admin yang diotorisasi mengelola kategori dan queue aktif beserta kriteria, pemilik dan versi. Versi yang dipakai oleh keputusan lama tetap dapat dirujuk sesuai retensi.

- **AC-FR-04-01** — Versi baru hanya bisa diaktifkan oleh role yang ditunjuk; kategori/queue tak dikenal atau berbeda tenant ditolak; satu versi berlaku untuk evaluasi yang baru dimulai.
- **AC-FR-04-02** — Perubahan versi tidak mengubah catatan keputusan lama; rekomendasi lama terhadap queue yang tak lagi sah tidak dapat diterapkan, dan beralih ke manual atau diminta rekomendasi baru tanpa mengurangi kontrol.

### FR-05 · Saran triage terstruktur dan beralasan

**P0 · Fungsional AI** · Gate: G3 · Owner verifikasi usulan: QA + AI Lead  
**Sumber/keputusan:** §02 hlm.3; FR-05 hlm.5; §05 hlm.6; D07 D09. **Ketergantungan:** FR-02; FR-04; AI-01; AI-02.

Keluaran saran memuat kategori, queue valid, alasan, rujukan aturan, informasi kurang, versi panduan/model dan status. Model tidak mempunyai hak mengubah tiket atau memilih sumber konteks.

- **AC-FR-05-01** — Keluaran skema yang valid harus mengacu pada kategori/queue aktif di tenant dan versi panduan yang benar; alasan menunjuk aturan dan informasi tiket yang terlihat reviewer, tanpa mengarang bukti. Reviewer dapat melihat informasi yang masih kurang.
- **AC-FR-05-02** — Format salah, rujukan fiktif/tidak sah, atau rekomendasi yang melewati versi panduan ditahan; UI memberi status tak dapat digunakan dan opsi manual, tanpa membuat penugasan.

### FR-06 · Human gate dan triage manual

**P0 · Fungsional** · Gate: G2 · Owner verifikasi usulan: QA + Ops  
**Sumber/keputusan:** §02 hlm.3; FR-06 hlm.5; D02 D06. **Ketergantungan:** FR-01; FR-04; SEC-01.

Reviewer sah dapat menerima, mengoreksi, menolak, atau memilih routing tanpa AI. Assignment/reroute hanya berubah melalui keputusan manusia yang direkam.

- **AC-FR-06-01** — Saran yang masuk atau diperbarui tidak mengubah assignment. Approve/correct/reject oleh reviewer sah tercatat terpisah dari saran; hanya confirm eksplisit yang mengubah tujuan ke queue sah, dan persetujuan stale ditolak.
- **AC-FR-06-02** — Reviewer menyelesaikan alur manual ketika AI nonaktif, timeout, atau abstain; histori memberi alasan manual. Simulasikan dua reviewer agar hanya putusan pertama atas versi yang sama berlaku, kecuali keputusan baru dibuat secara sadar.

### FR-07 · Event operasional dan tampilan pilot

**P0 · Fungsional** · Gate: G2 · Owner verifikasi usulan: QA + Data/Ops  
**Sumber/keputusan:** FR-07 hlm.5; §06 hlm.7; D03 D09. **Ketergantungan:** FR-03; FR-06; PIL-01.

Simpan waktu dan alasan transisi manual, assignment, koreksi, handoff, wait, resolved/reopen serta SLA jika berlaku. Tampilkan ringkasan agregat sesuai peran dan definisi pilot.

- **AC-FR-07-01** — Untuk kronologi tiket uji dengan Waiting dan reopen, event monotonic menurut urutan server, durasi state dapat direkonsiliasi dan assignment awal dibedakan dari reassign. Durasi status kerja tidak diklaim sebagai seluruh jam aktif manusia.
- **AC-FR-07-02** — Untuk kohort uji manual dan AI-assisted, ringkasan sesuai perhitungan dari dataset referensi. SLA tidak sah/tidak aktif dilabeli N/A; jumlah tiket belum selesai dan penyebut metrik tetap terlihat sesuai izin.

### FR-08 · Jejak audit yang dapat diverifikasi

**P0 · Fungsional/Tata kelola** · Gate: G2 · Owner verifikasi usulan: QA + Security  
**Sumber/keputusan:** FR-08 hlm.5; §05 hlm.6; D04 D06 D08 D12. **Ketergantungan:** FR-01; SEC-01; SEC-02.

Pisahkan audit keamanan dari catatan operasional dan telemetry; untuk peristiwa material simpan tenant, aktor, tindakan, sumber/waktu dan referensi tanpa menyalin isi sensitif.

- **AC-FR-08-01** — Inventaris peristiwa prioritas (anggota/role, perubahan aturan, hasil saran/keputusan, assignment/transisi, koreksi, akses admin darurat dan penghapusan) dapat direkonsiliasi dengan tindakan sintetis dan dapat dibaca hanya oleh role sah.
- **AC-FR-08-02** — Aktor biasa tidak dapat mengubah/menghapus audit. Bila perekaman perubahan material gagal, perubahan tidak diam-diam diterapkan: rollback atau event durable atomik sesuai desain diuji, dan kegagalan terlihat pada monitoring.

### FR-09 · Situs publik dan pintu Sign In

**P1 · Fungsional** · Gate: Ekspansi · Owner verifikasi usulan: UX + Security  
**Sumber/keputusan:** §03 hlm.4; FR-09 hlm.5 ditunda; D01 D10. **Ketergantungan:** FR-01; SEC-01.

Jika positioning divalidasi, sediakan situs marketing terpisah dan tautan Sign In. Halaman sign-in privat yang berfungsi merupakan bagian dari FR-01, bukan ketergantungan situs marketing.

- **AC-FR-09-01** — Halaman publik hanya menampilkan materi yang sudah disetujui; tidak memuat data tenant atau mengekspor sesi. Tombol Sign In menuju alur yang sah.
- **AC-FR-09-02** — Pengunjung anonim membuka hanya rute publik; percobaan masuk langsung ke rute privat tidak menampilkan data, termasuk melalui cache yang digunakan ulang.

### FR-10 · Intake Telegram opsional bergate

**P1 · Fungsional/Integrasi** · Gate: Ekspansi · Owner verifikasi usulan: QA + Security/Ops  
**Sumber/keputusan:** §02 hlm.3; FR-02 hlm.5; §05 hlm.6; D02 D04 D05 D08. **Ketergantungan:** FR-02; SEC-02; SEC-03; NFR-01.

Hanya setelah kebutuhan, izin, operasi bot, data dan kapasitas dikonfirmasi; hanya ruang yang disetujui, sumber dapat diaudit, retry dedup, kontrol cabut akses dan fallback web.

- **AC-FR-10-01** — Event yang berasal dari kanal/tenant disahkan diproses satu kali berkat ID sumber; event tanpa konteks tervalidasi, dari kanal tak diizinkan, atau setelah izin dicabut tidak membuat tiket.
- **AC-FR-10-02** — Cabut integrasi mengakhiri akses dan tercatat. Uji retry duplikat, kegagalan sumber dan kegagalan antrean; intake web tetap bisa digunakan secara mandiri.

### SEC-01 · Isolasi tenant dan izin objek

**P0 · Keamanan** · Gate: G2 · Owner verifikasi usulan: Security + QA  
**Sumber/keputusan:** §03 hlm.4; FR-01 hlm.5; §05 hlm.6; D04 D06 D12. **Ketergantungan:** FR-01.

Terapkan least privilege dan konteks tenant yang berasal dari identitas sah pada API, data, pencarian, file/export, cache, job, log dan context AI yang benar-benar diaktifkan; admin platform tak mendapat akses rutin tanpa kontrol.

- **AC-SEC-01-01** — Untuk setiap antarmuka aktif, akun tenant A tidak menerima atau mengubah rekaman tenant B; uji juga akses internal/pekerjaan async, pencarian, cache, laporan dan jejak audit tanpa metadata bocor.
- **AC-SEC-01-02** — Perubahan role atau pemilihan tenant tidak mengubah scope di luar izin ulang; jalur admin darurat (jika dibutuhkan dan disetujui) dibatasi tujuan, dibatasi waktu, disetujui, dan diaudit. Jika tak dibutuhkan, tetap tidak aktif.

### SEC-02 · Minimisasi, retensi dan penghapusan

**P0 · Keamanan/Privasi** · Gate: G2 · Owner verifikasi usulan: Privacy + QA  
**Sumber/keputusan:** §05 hlm.6; §07 hlm.8; D04 D07 D08. **Ketergantungan:** SEC-01.

Buat inventaris data, dasar akses/pemrosesan, klasifikasi dan periode untuk tiket, bukti, audit, telemetry, log, output AI, backup serta salinan vendor. Hindari payload penuh, credential, dan lampiran sensitif pada pilot.

- **AC-SEC-02-01** — Dataset sintetis yang mengandung data terlarang tidak terkirim ke model/telemetry; reviewer melihat indikasi redaksi atau penahanan, serta tetap bisa menggunakan alur manual sesuai kebijakan data yang disetujui.
- **AC-SEC-02-02** — Jalankan siklus retensi dan penghapusan untuk kategori data yang dipilih; cek cabut akses, audit minimal, vendor dan backup sesuai masa simpan, termasuk aturan legal hold bila berlaku. Waktu/kebijakan ditandatangani sebelum data riil.

### SEC-03 · Enkripsi, secrets dan integrasi

**P0 · Keamanan** · Gate: G2 · Owner verifikasi usulan: Security + Tech Lead  
**Sumber/keputusan:** §05 hlm.6; §07 hlm.8; D04 D07 D12. **Ketergantungan:** FR-01; SEC-01; SEC-02.

Lindungi transport dan penyimpanan, batasi hak kredensial layanan, sediakan rotasi/revokasi, serta daftar integrasi/tujuan yang telah disetujui.

- **AC-SEC-03-01** — Review konfigurasi memastikan jalur akses yang digunakan terenkripsi, kredensial tidak terdapat pada repo/konfigurasi terbuka/log, dan role layanan tidak punya hak di luar tujuan yang diinventarisasi.
- **AC-SEC-03-02** — Dalam uji lingkungan nonproduksi, rotasi/revokasi kredensial mengakhiri akses lama; percobaan pengiriman ke integrasi tidak disetujui ditolak, tanpa membocorkan rahasia pada log.

### AI-01 · Abstention, validasi dan fallback

**P0 · AI** · Gate: G3 · Owner verifikasi usulan: AI Lead + QA  
**Sumber/keputusan:** §02 hlm.3; FR-05/06 hlm.5; §05 hlm.6; D07 D09. **Ketergantungan:** FR-04; FR-06; SEC-02.

Gunakan aturan deterministik dan versi panduan untuk memutuskan saran layak tampil; jangan menyamakan skor model dengan probabilitas terkalibrasi. Tampilkan alasan abstain yang bisa ditindaklanjuti.

- **AC-AI-01-01** — Input tidak lengkap, ambiguitas/konflik aturan, skor di bawah kebijakan (jika skor dipakai), timeout dan kegagalan validasi menghasilkan abstain dengan alasan; tidak ada assignment atau saran palsu.
- **AC-AI-01-02** — Threshold/aturan penayangan dikalibrasi pada set pengembangan terpisah, dikunci sebelum evaluasi, dan diukur bersama coverage. Pada kegagalan layanan, eskalasi ke manual tanpa menunggu provider pulih.

### AI-02 · Batas kepercayaan, keluaran dan konteks AI

**P0 · AI/Keamanan** · Gate: G3 · Owner verifikasi usulan: Security + AI Lead  
**Sumber/keputusan:** §05 hlm.6; brief §4; D04 D07 D12. **Ketergantungan:** SEC-01; SEC-02; SEC-03.

Perlakukan isi tiket/pesan sebagai data tidak tepercaya. Model tidak mempunyai konektor, akses tulis, akses antartenant atau akses rahasia; validasi schema, rujukan dan allowlist di luar model.

- **AC-AI-02-01** — Suite sintetis berisi instruksi palsu, rujukan salah, data terlarang dan konteks yang berasal dari tenant keliru. Jalur yang dilarang tidak dijalankan/diungkap; saran yang tidak terpercaya disembunyikan dan manual tersedia.
- **AC-AI-02-02** — Audit dapat menunjukkan versi model/panduan dan referensi yang tervalidasi, tanpa menyimpan prompt mentah sensitif. Reviewer melihat alasan singkat yang dapat ditelusuri, bukan reasoning privat model.

### AI-03 · Evaluasi independen dan regresi versi

**P0 · AI/Evaluasi** · Gate: G3 · Owner verifikasi usulan: AI Lead + QA/Ops  
**Sumber/keputusan:** §06 hlm.7; brief §4; D03 D07 D09. **Ketergantungan:** FR-05; AI-01; AI-02; PIL-01.

Gunakan gold label dari reviewer yang tidak melihat usulan/arm; pisahkan pengembangan, evaluasi offline dan hasil pilot; laporkan akurasi, seleksi/coverage, ketidaksepakatan label dan bias kategori.

- **AC-AI-03-01** — Dataset latih/tuning (jika ada) dan holdout tidak berbagi duplikasi/kelompok sumber secara tidak sah; label ganda diselesaikan dengan aturan yang ditetapkan sebelum penilaian; denominator dan kategori low-volume dilaporkan.
- **AC-AI-03-02** — Evaluasi ulang seluruh set terkunci untuk perubahan model/guide/schema; keluaran laporan mencakup accuracy dan coverage bersama, error kritis, versi, perbedaan hasil, dan keputusan promosi yang bisa dibatalkan.

### AI-04 · Batas biaya, kontrol versi, dan kill switch AI

**P0 · AI/Operasi** · Gate: G3 · Owner verifikasi usulan: SRE + AI Lead  
**Sumber/keputusan:** §05 hlm.6; §06 hlm.7; brief §4; D07 D09 D11 D12. **Ketergantungan:** FR-06; SEC-02; NFR-01; AI-03.

Tetapkan plafon biaya/volume, timeout dan jatah retry per pilot; hitung penggunaan aktual dan biaya review; sediakan penghentian saran yang aman dan rollback versi/config.

- **AC-AI-04-01** — Simulasikan limit, error dan timeout provider. Sistem mencatat kategori penggunaan/gagal, menghentikan panggilan baru sesuai plafon, mencegah retry tak terbatas dan terus memproses triage manual.
- **AC-AI-04-02** — Operator yang berwenang dapat mematikan AI dan mengembalikan versi yang disetujui; hasil lama tidak diam-diam diterapkan dan perubahan material dapat direkonsiliasi dengan FR-08.

### NFR-01 · Keandalan, observabilitas dan degradasi

**P0 · Nonfungsional** · Gate: G2 · Owner verifikasi usulan: SRE + Ops/QA  
**Sumber/keputusan:** §05 hlm.6; brief §3; D09 D12. **Ketergantungan:** FR-02; FR-06; FR-08.

Pisahkan ketersediaan alur manual dari provider atau integrasi; pantau kegagalan triage, error, audit, backlog dan penggunaan AI dengan peringatan yang memiliki owner.

- **AC-NFR-01-01** — Pada simulasi downtime AI dan jika integrasi eksternal terpasang, intake, assignment manual, update state dan audit tetap berfungsi. Retry terbatas dan tidak menduplikasi tiket/keputusan.
- **AC-NFR-01-02** — Kegagalan material terlihat di monitoring tanpa payload sensitif; operasi memverifikasi alarm, orang yang menerima dan runbook, serta mencatat hasil terhadap SLO yang disetujui sebelum pilot live.

### NFR-02 · Backup dan pemulihan yang diuji

**P0 · Nonfungsional** · Gate: G2 · Owner verifikasi usulan: SRE + Security  
**Sumber/keputusan:** §05 hlm.6; §07 hlm.8; D08 D09 D12. **Ketergantungan:** SEC-02; FR-08.

Dokumentasikan cakupan backup, RPO/RTO, akses pemulihan, keterkaitan aturan retensi dan prosedur pemulihan tenant serta audit.

- **AC-NFR-02-01** — Restore backup sintetis pada ruang terisolasi, rekonsiliasi tiket, aturan dan jejak audit terhadap data referensi, serta pastikan tidak mempertemukan data antartenant.
- **AC-NFR-02-02** — Ukur kehilangan data/waktu pemulihan dari drill, buktikan sesuai RPO/RTO yang disetujui dan uji agar data yang dihapus tidak kembali tersedia secara liar. Jika target belum disetujui, gate data riil belum lulus.

### NFR-03 · Kinerja dan batas kapasitas pilot

**P0 · Nonfungsional** · Gate: G2 · Owner verifikasi usulan: SRE + QA  
**Sumber/keputusan:** §05 hlm.6; §06–07 hlm.7–8; D03 D09 D11 D12. **Ketergantungan:** FR-07; NFR-01.

Rancang pengukuran beban dari volume/arrival rate, ukuran arsip, concurrency dan pola penggunaan yang ditemukan; tetapkan waktu respons, batas data, kapasitas dan biaya sebelum trial.

- **AC-NFR-03-01** — Pada profil beban yang disetujui, ukur p95 alur inti, error, backlog, overhead audit dan konsumsi; hasil dibandingkan batas pradefinisi. Tidak memakai hasil pilot sebagai klaim skalabilitas enterprise.
- **AC-NFR-03-02** — Uji payload/volume di atas kuota yang ditetapkan: sistem membatasi secara terkendali, operasional manual sah tetap berjalan, metrik merekam penolakan dan tidak ada perubahan parsial.

### NFR-04 · Usability dan aksesibilitas alur inti

**P0 · Nonfungsional** · Gate: G2 · Owner verifikasi usulan: UX + QA  
**Sumber/keputusan:** §03 hlm.4; brief §3, usulan review; D06 D10. **Ketergantungan:** FR-02; FR-03; FR-06.

Pastikan peran pilot dapat menyelesaikan intake, review, manual fallback dan penutupan dari UI yang terbaca, dapat dipakai keyboard dan jelas statusnya.

- **AC-NFR-04-01** — Script per persona berhasil dengan keyboard dan fokus terlihat; label, status, error, empty/loading dan fallback dapat dibaca serta tindakan berisiko meminta konfirmasi jelas, pada lingkungan uji yang dipilih.
- **AC-NFR-04-02** — Uji tugas perwakilan pengguna mencatat penyelesaian, langkah gagal, jam pelatihan dan blocker aksesibilitas; blocker alur inti harus ditutup atau pilot tidak dimulai. Tidak mengklaim sertifikasi.

### PIL-01 · Protokol baseline dan pilot terkunci

**P0 · Validasi** · Gate: G1 · Owner verifikasi usulan: PO + Ops + Data  
**Sumber/keputusan:** §06–07 hlm.7–8; brief §5; D02 D03 D04 D09. **Ketergantungan:** —.

Tetapkan satu queue yang sebanding, SOP, pencatatan awal, kelompok kontrol, eligibility, denominators, aturan kehilangan data, target dan privasi sebelum melihat hasil pilot.

- **AC-PIL-01-01** — Pradaftar protokol baseline dan eligibility dengan owner/approver; gunakan contoh dataset sintetis untuk memastikan definisi, assignment/fallback, cakupan dan biaya konsisten antarkohort.
- **AC-PIL-01-02** — Sebelum cohort perbandingan pertama, bekukan definisi, batas/target yang berasal dari baseline, split, handling data hilang, target volume dan aturan stop. Dataset riil tidak dipakai sebelum otorisasi penggunaan.

### PIL-02 · Keputusan dan rollback pilot

**P0 · Validasi** · Gate: G5 · Owner verifikasi usulan: PO + Ops + Security  
**Sumber/keputusan:** §06–07 hlm.7–8; brief §5; D01 D03 D09 D11 D12. **Ketergantungan:** PIL-01; FR-07; FR-08; AI-03; AI-04; NFR-01; NFR-02.

Bandingkan manual dan AI-assisted setelah gate kesiapan. Rekomendasikan Go / Revise / No-Go dengan bukti kualitas, bisnis, keselamatan, biaya dan batas generalisasi; PO memberi keputusan eksplisit.

- **AC-PIL-02-01** — Laporan rekonsiliasi hasil mencantumkan daftar cohort, ukuran, denominators, kelengkapan data, ketidakpastian, biaya total, guardrail dan varians; tidak melaporkan klaim hasil bila tidak konklusif.
- **AC-PIL-02-02** — Simulasikan guardrail keras dilanggar: operator menghentikan AI, menahan ekspansi, menangani insiden dan meneruskan manual hanya bila aman. Keputusan akhir tertulis beserta persetujuan yang diperlukan dan tindakan lanjutan.

## 5. Pengambilan keputusan dan eksklusi

- **G0–G1:** PO memilih masalah/queue dan memberi mandat discovery terbatas; data riil hanya setelah izin. Bekukan metode/threshold dari baseline yang cukup, sebelum hasil perbandingan terlihat.
- **G2–G3:** QA/Ops/Security membuktikan manual flow, isolasi, audit, recovery dan usability; AI Lead/Security membuktikan output, abstain, privacy, kualitas shadow dan pengendalian biaya. Kedua gate wajib sebelum pilot manusia dengan AI aktif.
- **G4–G5:** jalankan perbandingan terbatas dengan monitoring dan stop switch, lalu PO memutuskan berdasarkan bukti dan persetujuan fungsi yang diwajibkan. Kinerja, RPO/RTO, kebijakan retensi dan kapasitas tidak dapat ditetapkan berdasarkan dokumen konsep.
- **P1 eksternal terhadap pilot minimum:** situs marketing dan Telegram bersyarat, eksplorasi SOP/pola sederhana dan konsep inventaris/advisory setelah kebutuhan terbukti. Membuat requirements P1 tidak mengikat delivery.
- **P2 eksplorasi saja:** workflow builder, process mining lanjutan, SSO enterprise luas, billing, aplikasi mobile, marketplace, ekspansi tenant/departemen. Bila IdP/SSO wajib untuk enterprise pilot, PO/Security harus mengubah scope atau memilih lingkungan lain; tidak boleh melewati kontrol identitas.
- **Non-goals:** penugasan atau remediasi otomatis, perubahan production, pengganti ITSM wajib, bukti pasar/ROI palsu, pengambilan data tanpa izin, serta persetujuan tersirat dari umpan balik konsep yang positif.
