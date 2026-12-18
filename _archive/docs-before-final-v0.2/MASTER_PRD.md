# NEXORA · Master PRD

**Revisi 0.2 · Versi final untuk review Product Owner · Belum disetujui**  
**Produk:** NEXORA, alat bantu triage dan tindak lanjut laporan operasional.  
**Cakupan keputusan:** discovery satu antrean dan definisi kandidat MVP. Dokumen ini tidak mengizinkan build, akses baru, pilot data riil, perubahan SOP produksi, publikasi, atau rollout. PO, sponsor dan pemilik kontrol belum dinamai dalam paket sumber.

## 1. Keputusan yang diminta

**Rekomendasi:** lanjut review PO dan discovery terbatas. Tahan komitmen arsitektur, implementasi dan pilot data riil sampai masalah, baseline, kewenangan, dan batas penerimaan dikonfirmasi. Bila perbaikan SOP atau aturan di sistem yang sudah dipakai memberi hasil setara dengan biaya lebih kecil, pilih opsi itu; AI bukan persyaratan untuk mencapai outcome bila alternatif lebih baik.

| Putusan yang diminta | Usulan yang perlu dikonfirmasi | Bukti/otorisasi yang masih kurang |
|---|---|---|
| D01–D03 · Mandat dan antrean | Pilih satu antrean R&D atau Infrastructure dan satu pemilik workflow. Ukur penyebab keterlambatan serta salah routing sebelum mengunci solusi. | Observasi as-is; masalah/volume dan aktivitas rework; sponsor dan satu sistem status resmi. Tidak ada pembeli, permintaan pasar atau PMF yang terverifikasi. |
| D04–D06 · Data, kanal dan kewenangan | Intake web privat dulu. Tentukan siapa yang bisa memakai data untuk discovery maupun pilot; tunjuk reviewer, PIC, lead dan pemilik panduan. Telegram tidak aktif. | Izin tertulis sesuai tujuan data, peran, klasifikasi, sumber sah, aturan review/assignment/closure. |
| D07–D10 · Kualitas, identitas dan pengoperasian | Putuskan syarat model/hosting, retensi, pembanding, aksesibilitas dan sign-in. Marketing ditunda; identitas aman tidak opsional. | Kebijakan organisasi, data yang boleh dikirim, target setelah baseline, approver Security/Privacy, UX dan Tech Lead. |
| D11–D12 · Kelayakan dan penghentian | Tetapkan kapasitas reviewer/QA/SRE, batas biaya, serta pemilik kill switch, insiden dan persetujuan restart. | Anggaran/timebox, matriks on-call, recovery, alur penghentian dan tanggung jawab. |

**Tidak ada persetujuan yang dicatat.** Persetujuan menerima dokumen sebagai dasar diskusi berbeda dari mandat discovery (G0), keputusan lanjut ke perencanaan teknis, persetujuan data/model, dan otorisasi menjalankan pilot (G4). Keputusan tertulis mencatat keputusan/lingkup/versi, alasan/evidence, tanggal, approver aktual dan syarat berikutnya. Tidak ada tim, vendor, stack, harga, kontrak SLA, atau timeline yang diasumsikan.

## 2. Masalah, hipotesis, dan positioning

- **Fakta sumber:** dokumen konsep v0.1 mengusulkan perubahan informasi operasional menjadi tiket yang dapat ditugaskan dan diukur, dengan rekomendasi AI yang ditinjau manusia (S §01–02, hlm.2–3). S hlm.1 menyebut umpan balik informal positif dan scope belum disetujui. Ilustrasi Telegram adalah contoh, bukan temuan audit.
- **Belum terbukti:** frekuensi laporan hilang/salah rute, sumber bottleneck, volume/variasi tiket, keberadaan dan efektivitas proses ITSM, beban reviewer, biaya, manfaat, kebutuhan pasar serta kebutuhan buyer/procurement. Keempat visual yang dirujuk, bukti operasional, baseline, dan kebijakan organisasi tidak disertakan.
- **Hipotesis utama:** pada satu antrean dengan workflow dan peran yang jelas, saran routing yang bisa diperiksa mempercepat assignment manusia pertama dibanding workflow manual yang sebanding tanpa memperburuk kualitas melewati margin, menembus batas biaya, atau melanggar kontrol.
- **Cara mematahkan:** jika masalah dominan pada tahap setelah assignment (kapasitas, approval, koordinasi tim), salah rute jarang atau murah, saran hanya cocok untuk kasus mudah, atau SOP/aturan deterministik di alat lama cukup, jangan mengunci produk AI-first. Discovery membandingkan SOP manual, aturan deterministik, kemampuan ITSM eksisting dan NEXORA pada workflow dan biaya yang sama.
- **Positioning uji:** bantuan triage yang dapat diaudit dalam satu workflow yang sah, bukan pengganti ITSM, produk untuk semua departemen, atau bukti kelayakan SaaS.

**Satu sumber kebenaran:** Ops/PO menentukan di G1 di mana status dan assignment resmi dicatat. Untuk pilot yang memakai NEXORA sebagai area kerja resmi antrean, siapkan handoff minimum ke sistem lain yang disetujui; jika sistem existing harus tetap menjadi sumber status dan desain tak bisa menghindari pencatatan ganda, ubah scope/candidate queue atau tunda pilot. Tidak ada sinkronisasi dua arah atau perubahan SOP yang diasumsikan.

## 3. Lingkup versi

| Prioritas | Lingkup | Batas |
|---|---|---|
| P0 tahap A · alur manual | Sign-in privat, membership/role, intake web dan Inbox, panduan berversi, keputusan manusia, tiket/closure, event dan audit, privasi, isolasi, monitoring dan recovery. | Satu organisasi/antrean untuk pilot, sedikitnya dua tenant sintetis untuk membuktikan isolasi. Manual flow harus lulus G2 tanpa model atau layanan eksternal opsional. |
| P0 tahap B · bantuan dan evaluasi | Tambahkan saran terstruktur berbasis panduan, reason/evidence reference, confidence/abstain, human gate, evaluasi holdout, kendali biaya dan kill switch. Lakukan pembanding manual vs assisted. | AI tidak berwenang untuk mengubah assignment, status, akses atau sistem luar. G3 sebelum menampilkan saran kepada cohort pilot; G4 terpisah. |
| P1 · bersyarat | FR-09 situs publik/marketing; FR-10 intake Telegram setelah kebutuhan representatif, izin kanal dan kontrol dibuktikan. Usulan eksplorasi mendatang: advisory/CVE, inventaris aset, SOP dan pola sederhana. | Bukan kondisi lulus P0. Situs publik tidak memblokir sign-in. Jika Telegram/IdP khusus ternyata wajib, bawa kembali ke PO/Security untuk re-scope atau pilih cohort sah; jangan bypass. |
| P2 · opsi ekspansi | Workflow builder, process mining lanjutan, SSO luas, billing, aplikasi mobile, marketplace, onboarding tenant/departemen lain. | Tidak masuk komitmen desain, backlog delivery, kapasitas atau claim skalabilitas. |

**Eksklusi wajib:** assignment/eskalasi eksternal yang tidak diotorisasi, tindakan/patching production, model dengan hak tulis atau akses bebas ke data, impor historis atau lampiran sensitif tanpa dasar sah, akses lintas organisasi, dua sistem status aktif tanpa keputusan, dan klaim ROI/keamanan/PMF tanpa evidence. Penyesuaian scope yang mengubah data, peran, model, biaya atau cohort menuntut review ulang dari PO dan pemilik kontrol terkait.

## 4. Perjalanan, otorisasi dan keadaan tiket

| Aktor | Perjalanan dan hak minimum usulan |
|---|---|
| Reporter | Login/undangan → workspace sah → isi ringkasan, detail minimum dan sumber → menerima ID → melihat tiket sendiri atau scope yang disetujui dan menambah klarifikasi. Tidak mengesahkan assignment. |
| Reviewer/triage officer | Melihat Inbox sesuai queue → cek kualitas data, guide, saran atau alasan abstain → accept/correct/reject atau routing manual → beri konfirmasi assignment yang sah. Melihat informasi lebih sedikit jika izin objek terbatas; akses tidak mengikuti isi prompt. |
| PIC | Melihat My Tasks sesuai assignment → In Progress/Waiting dengan alasan → catat ringkasan bukti → ajukan Resolved; tidak mensahkan closure bila membutuhkan pemisahan tugas. |
| Lead/validator | Kelola tanggung jawab queue → verifikasi bukti → Close atau Reopen; otorisasi Cancel dengan alasan. Reassign memerlukan peran reviewer yang sah atau mandat eksplisit yang dikonfirmasi di D06. |
| Org admin dan auditor | Admin kelola membership, role, kategori/queue/guide sesuai izin; auditor membaca jejak secara terbatas. Tidak ada akses platform lintas tenant rutin. Akses darurat bila benar-benar diperlukan: dibatasi tujuan/waktu, persetujuan eksplisit, dan audit. |
| PO/stakeholder dan pemilik on-call | PO menilai agregat dan menerima rekomendasi keputusan. Ops/SRE menjalankan stop/restore sesuai mandat; Security/Privacy mengendalikan insiden data dan otorisasi restart terkait. Tidak memerlukan akses rutin ke isi tiket. |

| Dari | Ke | Siapa / kondisi |
|---|---|---|
| — | New | Intake web terautentikasi menghasilkan satu ID, source, timestamp server, scope tenant dan receipt untuk retry idempotent. New tidak memiliki assignment. |
| New | Pending Review atau Manual Triage | Alur internal mengarahkan ke daftar kerja. Ini bukan assignment; queue/PIC resmi baru berlaku setelah keputusan manusia. |
| Pending Review / Manual Triage | Manual Triage / Pending Review, atau Assigned | Reviewer dapat berpindah jalur untuk melengkapi review. Reject menutup saran, bukan otomatis menutup tiket. Assignment hanya setelah confirm reviewer, pemeriksaan hak/konteks dan kecocokan versi yang masih berlaku. |
| Assigned | In Progress | PIC yang sah mengakui/mulai kerja; putusan assignment tetap terlacak. |
| In Progress ↔ Waiting | In Progress atau Waiting | PIC sah mencatat alasan wajib ketika memasuki Waiting; durasi kedua status diukur terpisah dan bukan jam kerja manusia aktual. |
| In Progress | Resolved | PIC mengajukan hasil dan ringkasan bukti yang diizinkan. |
| Resolved | Closed, In Progress atau Manual Triage | Lead/verifikator memastikan bukti, mengembalikan ke kerja untuk koreksi, atau meminta routing ulang. Close bukan aksi model/PIC otomatis. |
| Closed | Manual Triage | Lead/verifikator mengizinkan reopen dengan alasan; first assignment historis tetap utuh. |
| Status belum Closed | Cancelled atau penugasan ulang yang sah | Lead mengesahkan pembatalan dengan alasan. Reassign hanya dari keputusan reviewer yang sah dengan alasan, tanpa silent overwrite; bila perlu kembali ke Manual Triage. Cancelled tidak otomatis dibuka lagi. |

Jalankan uji role × transisi, termasuk objek berbeda tenant dan reviewer bersamaan. Versi stale diminta refresh, konflik tidak menimpa keputusan. Saran expired oleh perubahan versi panduan, tidak lengkap, invalid, provider timeout atau AI dinonaktifkan: tampilkan alasan aman dan arahkan ke manual; jangan memaksa tunggu model. Bila kontrol identitas, isolasi atau audit inti gagal, hentikan jalur terdampak; “manual” bukan alasan untuk melewati kontrol.

## 5. Data, batas sistem dan kendali risiko

| Entitas / antarmuka | Kebutuhan minimum dan batas | Bukti sebelum maju |
|---|---|---|
| Identitas, keanggotaan, role dan objek | Tenant ditetapkan dari identitas sah; izin per tindakan/objek berlaku untuk API, pencarian, cache, job, export, audit dan context AI yang aktif. Cabut membership/sesi sesuai batas propagasi disahkan. | FR-01, SEC-01: matriks akses, dua tenant sintetis, akses langsung/derived dan revokasi; akses admin darurat nonaktif kecuali disetujui. |
| Ticket/source, guide dan human decision | Ticket ID, tenant, source, waktu server, isi minimum, kategori/tujuan/PIC, status/revisi; panduan dengan pemilik/versi; keputusan manusia dan alasan terpisah dari rekomendasi. | FR-02–04, FR-06: dedup retry, versi/reassign, perubahan paralel dan closed/reopen dapat ditelusuri. |
| AI recommendation dan telemetry | Model menghasilkan saran saja. Aplikasi memvalidasi keluaran, sumber rujukan, allowlist dan guide version. Model tidak punya tool, hak tulis, akses antartenant atau kredensial. Konten tiket adalah data tidak tepercaya; tidak masuk telemetry mentah atau menjelaskan reasoning privat. | FR-05, AI-01–04: fixture negatif sintetis, holdout independen, accuracy plus coverage, anggaran, rollback versi, kill switch, bukti manual tetap jalan. |
| Log/audit, storage dan integrasi | Audit peristiwa material memuat aktor/waktu/objek dan metadata minimum, terpisah dari log operasional. Enkripsi, kredensial terbatas, rotasi/revokasi, batas data/retensi per entitas/vendor, legal hold bila perlu dan restore terisolasi. Tidak ada bot aktif dalam P0. | FR-08, SEC-02/03, NFR-01/02: audit durable untuk mutasi material; drill outage dan restore, tidak memulihkan data terhapus secara liar. |
| Risiko waktu, beban dan biaya | Definisikan latency/error/backlog, volume/ukuran, SLO, budget, dan RPO/RTO dari kebutuhan pilot; tidak menggunakan angka fiktif. Kuota, alert serta pemilik on-call harus dapat diuji. | NFR-01–04, AI-04 dengan target tersetujui: load test sesuai profil, uji melebihi kuota, aksesibilitas alur inti, alarm dan fallback. |

Prioritas kontrol: R-03/R-05 isolasi dan privasi; R-04 putusan tidak sah; R-06 instruksi palsu di konten; R-09 audit/recovery; R-10 kesimpulan bias; R-12 biaya; R-14 ownership. Daftar lengkap dan mitigasi ada di [risk register](product-review-v0.1/RISK_REGISTER.md). Residual risks tetap **Open** sampai bukti dan persetujuan yang relevan tersedia. Tidak ada klaim kepatuhan atau keamanan dari dokumen atau angka insiden yang kebetulan nol.

## 6. Pengukuran, keputusan dan gate eksekusi

**Urutan pengukuran.** Observasi as-is dan perbaikan proses dengan data yang boleh digunakan → uji end-to-end manual serta kontrol → evaluasi AI offline/shadow dengan data sintetis terlebih dahulu → hanya jika disetujui, jalankan kelompok manual (kontrol) dan assisted pada workflow setara. Ukur tiket eligible menurut kelompok awal, termasuk timeout/abstain/fallback, bukan hanya saran valid; alokasikan kelompok sebelum hasil saran diketahui. Penilai independen tidak melihat saran/arm bila memungkinkan; dokumentasikan adjudikasi, volume kecil, missingness, tiket belum assigned/closed dan perubahan case mix. Randomisasi/stratifikasi lebih kuat jika layak; gunakan desain pembanding yang dipraregistrasi dan tandai keterbatasan jika tidak.

| Kelompok metrik | Ukuran yang dipakai | Aturan ambang sebelum analisis |
|---|---|---|
| Primer: M01 | Median waktu server menerima tiket → assignment manusia pertama; p90 dan proporsi belum assigned sebagai guard/diagnostik. | Penurunan minimum yang bermakna dan batas waktu ekor masih **TBD**; tetapkan dari baseline dan dampak yang dinilai penting oleh PO/Ops/Data. |
| Kualitas: M02–M05, M07, M13 | Accuracy menurut reviewer independen dan coverage diajukan bersamaan; reassign akibat salah rute, review disposition, fallback, resolution/real SLA serta kesalahan per versi/kategori. | Margin kualitas, coverage dan error kritis **TBD** dan tidak boleh ditetapkan setelah melihat hasil. Acceptance reviewer tidak sama dengan akurasi. |
| Beban dan biaya: M06, M08–M09 | Durasi Waiting/In Progress, biaya inference/retry/infrastruktur dan waktu review/work/rework sesuai tarif sah per tiket eligible, plus adopsi/peran. Pisahkan biaya awal dan berulang. | Plafon biaya, beban reviewer, kapasitas support dan manfaat minimum **TBD**. Bandingkan per cohort dan alternatif tanpa AI. |
| Kontrol dan operasi: M10–M12 | Akses tak sah atau data di luar izin, ketertelusuran mutasi, fallback, SLO/restore, kelengkapan data, strata/denominator, error dan ketidakpastian. | Tidak menoleransi pelanggaran kontrol keras. SLO/RPO/RTO, ukuran minimum/ketidakpastian dan aturan kehilangan data **TBD** sesuai lokasi, volume dan risiko, dipraregistrasi. |

Sumber menyebut 2–4 minggu sebagai usulan awal, bukan deadline. PO/Data menentukan jendela, ukuran sampel dan waktu follow-up setelah baseline, lalu membekukan definisi/target/desain sebelum melihat hasil perbandingan. Perubahan material memerlukan versi protokol baru dan penilaian ulang, tidak menghapus outcome buruk. Acuan formula lengkap/replikasi ada di [protokol pilot](product-review-v0.1/PILOT_AND_SUCCESS_METRICS.md).

| Gate | Tanda kelulusan yang perlu disimpan | Pemilik fungsi/sign-off usulan |
|---|---|---|
| G0 · Mandat discovery | PO menegaskan hipotesis, satu queue kandidat, sponsor/owner, budget discovery dan izin observasi. Akses sampel riil hanya melalui izin eksplisit pemilik data serta Privacy/Security. | PO/sponsor, Ops, pemilik data dan Privacy/Security sesuai tujuan. |
| G1 · Baseline & ruang keputusan teknis | Map as-is, sumber kebenaran, baseline, bahasa eligibility, pembanding dan praregistrasi, target/margin awal berbasis bukti atau keputusan hold. Tanpa masalah terukur dan guardrail jelas, tidak mengunci arsitektur. | PO, Ops/Data/QA, Security untuk batas dan stop. |
| G2 · Manual & kontrol | Bukti AC manual dari katalog, uji isolasi lintas tenant, audit, retensi, recovery, kapasitas dan aksesibilitas. Tim dapat menjalankan manual tanpa AI. Tidak ada rilis data atau pilot berdasarkan G2 saja. | QA, Ops, SRE, Security/Privacy, UX untuk alur. |
| G3 · AI offline/shadow | Lulus kontrak model, holdout independen, validasi/rationale, abstention/policy, data/vendor review, biaya dan kill switch. Data riil masih memerlukan persetujuan tujuan/model; shadow tidak menjalankan assignment. | AI Lead, QA, Ops, Security/Privacy, PO untuk batas biaya. |
| G4 · Otorisasi trial | G0–G3 terkait lulus, queue/cohort dan jendela, model/guide, threshold, batas biaya, monitoring dan runbook terkunci; kewenangan eksplisit untuk menjalankan trial. | PO, Ops, Security/Privacy; SRE sebagai operator. |
| G5 · Putusan | Rekonsiliasi M01–M13, perubahan/interval, kelengkapan data, insiden dan penjagaan, biaya, batas generalisasi, keputusan tertulis. | PO/sponsor, Ops/QA/Data dan Security untuk guardrail. |

**Kerangka putusan G5.** Go terbatas hanya jika perubahan M01 memenuhi target yang dikunci dengan bukti memadai, kualitas/coverage/cost/ops memenuhi ambang, dan guardrail lulus. Revise jika sampel tidak cukup, dampak belum konklusif atau ada perbaikan yang masuk akal tanpa pelanggaran keras; ulang hanya dengan protokol dan izin yang baru. No-Go bila ada pelanggaran kontrol keras, otorisasi tidak mungkin, atau bukti yang cukup menunjukkan manfaat/kualitas/biaya tidak layak. Tidak ada perluasan tenant/kanal/produksi otomatis.
  
**Tindakan stop:** dugaan akses/data di luar izin, aksi/assignment tak disahkan, tidak ada fallback aman atau mutasi material tanpa jejak menahan jalur terdampak sambil diverifikasi. Operator berwenang menonaktifkan AI, membatasi akses, mencatat evidence minimum dan mengikuti runbook. Ops/Security menentukan apakah manual masih aman; bila tidak, pause keseluruhan. Restart hanya setelah remediasi, uji ulang serta sign-off pengambil keputusan dan pemilik kontrol.

## 7. Katalog requirement dan acceptance criteria

Seluruh 23 requirement dan 46 AC berikut **proposed / belum diuji / belum disetujui**; ID dan teks AC dipertahankan untuk konsistensi dengan [matriks traceability](product-review-v0.1/REQUIREMENTS_TRACEABILITY_MATRIX.md). Gate pada masing-masing requirement menunjukkan checkpoint bukti, bukan kontrol yang sudah lulus. Prasyarat semua requirement adalah izin yang sesuai dengan tindakan serta keputusan terkait. Tanda “TBD” memblokir gate yang mengandalkannya.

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

## 8. Catatan revisi dan bukti pendukung

| Perubahan dibanding draf v0.1 | Hasil pada revisi ini |
|---|---|
| Keputusan sering tercampur dengan arah visi | Menetapkan tahap “final untuk review PO”, apa yang dapat diotorisasi sekarang, dan pemilik fungsional sebelum G0–G5. |
| Situs publik dan Telegram tampak sebagai bagian P0 pada konsep | Memisahkan autentikasi privat P0 dari pemasaran P1; Telegram P1 setelah kebutuhan dan izin dapat dibuktikan. |
| Assignment, Waiting, closure dan fallback perlu pagar | Role×state eksplisit, pemisahan saran/keputusan, stale/duplicate control, reject saran bukan close, dan stop ketika jalur manual tidak aman. |
| Target bisnis/gate belum cukup operasional | Mendefinisikan M01 primer, indikator guardrail, cara mengukur cohort manual vs assisted, kriteria Go/Revise/No-Go dan restart. Target tetap TBD sampai ada baseline dan sign-off. |
| Scope dan klaim perlu batas | Konsep enterprise luas diposisikan sebagai roadmap kandidat, tidak sebagai bukti problem, market fit atau produk siap dibangun. Menjaga ID/AC dan review pack sebelumnya tanpa perubahan. |

**Lembar persetujuan (belum diisi):** putusan [perlu diskusi / setujui discovery terbatas / revisi scope / tunda] · versi … · PO … · sponsor … · tanggal … · queue … · izin data … · biaya/timebox … · prasyarat/bukti … · status gate … . Tidak mengisi atas nama pihak yang belum mengesahkan.

**Bukti:** [review independen](product-review-v0.1/PRODUCT_REVIEW.md), [gap analysis](product-review-v0.1/GAP_ANALYSIS.md), [MVP scope](product-review-v0.1/MVP_SCOPE.md), [matriks](product-review-v0.1/REQUIREMENTS_TRACEABILITY_MATRIX.md), [risiko](product-review-v0.1/RISK_REGISTER.md), [keputusan PO](product-review-v0.1/OPEN_QUESTIONS_FOR_PRODUCT_OWNER.md), [pilot](product-review-v0.1/PILOT_AND_SUCCESS_METRICS.md), dan [PRD draf v0.1](product-review-v0.1/MASTER_PRD_v0.1.md). Tautan ini relatif untuk salinan folder NEXORA; keputusan, workflow, metrik, alur eksekusi dan katalog AC sudah lengkap di dokumen utama. Sumber S: `NEXORA_Product_Documentation_v0.1.docx` (hlm.1–8), dokumen konsep yang tidak diubah; B: brief review pemilik.

**Catatan metadata sumber untuk katalog lama:** Referensi “FR-xx hlm.5” menunjukkan label awal pada S; ID katalog PRD tetap mengikuti matriks paket review independen.
