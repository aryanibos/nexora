# NEXORA | Product Requirements Document

> **Status:** Baseline usulan revisi 0.2 untuk PO. Belum disetujui, diimplementasikan, atau diuji sebagai produk.

| Metadata | Isi |
| --- | --- |
| Produk | NEXORA, alur tiket operasional privat. |
| Pemilik persetujuan | Product Owner; sponsor dan identitas pengambil keputusan final belum dikonfirmasi. |
| Sumber | [BRD](brd.md), [BA v0.2](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx), [konsep produk](product-concept.md), dan [peta revisi](revision-map.md). |
| Aturan | Hak akses, satu sumber status, dan bukti transaksi tidak boleh diasumsikan lulus dari dokumen. |

## 1. Masalah dan hipotesis

Uji pada satu antrean privat. Apakah reviewer dengan rekomendasi tervalidasi menurunkan waktu assignment manusia pertama dibanding alur manual yang setara, tanpa kerugian kualitas/biaya/kontrol? Discovery memeriksa apakah bottleneck justru kapasitas/approval setelah penugasan dan apakah SOP/manual/rule ITSM lebih sederhana. [Q-02](../decisions/2026-12-17-q02-p0a-source-of-truth.md) menetapkan NEXORA sebagai satu-satunya pencatat status dan penugasan untuk antrean uji sintetis P0A. ITSM tetap menjadi pencatat operasional nyata. Sponsor, peran, anggaran, model/region, data yang sah dan threshold masih terbuka. Tidak ada approval formal produk dalam sumber.

## 2. Pengguna dan kebutuhan

| Pengguna | Kebutuhan yang akan divalidasi |
| --- | --- |
| Pelapor (label UI: **User**) | Mengirim laporan web privat dan mendapatkan bukti penerimaan yang dapat diperiksa kembali. Label **User** juga dapat menyebut pengguna yang sudah masuk secara umum; bukan sebuah role. |
| Peninjau (Reviewer) | Meninjau dan mulai triase jika berwenang. Untuk menetapkan PIC, User harus memiliki izin penugasan tersendiri pada antrean tiket. **User** tetap label UI, bukan role teknis. |
| PIC | Menangani tiket yang ditugaskan kepadanya dan menyerahkan bukti, tanpa bergantung pada AI di P0A. |
| Team Lead / validator dan auditor | Verifikasi dan penelusuran keputusan dalam cakupan yang sah. Di desain uji P0A, Team Lead berizin boleh memverifikasi hasilnya sendiri saat juga bertindak sebagai PIC. |
| Admin/Operator | Mengelola konfigurasi sesuai grant; bukan izin otomatis membaca tiket. |

Sumber alur per persona: [cerita BA](user-story.md) dan [alur pengguna](user-flows.md). Lihat [glosarium UI P0A](ui-ux-spec.md#istilah-tampilan-p0a) untuk padanan istilah BA. Daftar ini tidak menyatakan hasil riset pasar atau menetapkan hak akses.

## 3. Tujuan, non-tujuan dan scope

P0A: satu antrean privat web manual terlebih dahulu. P0B: saran AI setelah bukti kontrol manual. P0V: pengukuran dan keputusan pilot terbatas. P1: marketing/Telegram bersyarat; tidak menghalangi P0. P2: ekspansi vision; tidak ada komitmen.

**Batas Q-02:** NEXORA berwenang atas status dan penugasan di satu antrean sintetis P0A saja. Tanpa integrasi ITSM, sinkronisasi, penulisan ganda, atau pilot live. Fixture tenant terpisah untuk uji isolasi tidak menambah antrean yang dimodelkan. [Q-01](../decisions/2026-12-17-q01-p0a-manual-triage.md) menetapkan tindakan manual peninjau yang berwenang sebagai pemicu triase; rincian role dan persetujuan gate tetap terbuka.

Pelapor masuk secara privat, mengirim laporan web dengan [teks sintetis saja](../decisions/2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md), lalu mendapat receipt awal setelah satu tiket `New` tersimpan. Di P0A, peninjau yang berwenang memilih **Mulai triase**. Tiket menjadi `Manual Triage` dan PIC belum dipilih. Bukti juga berupa teks sintetis; tanpa lampiran, secret, atau fetch URL.

Dalam [keputusan Q-06](../decisions/2026-12-17-q06-p0a-manual-assignment.md), User dengan izin penugasan tersendiri dapat menetapkan PIC yang layak di antrean tiket melalui konfirmasi terpisah. Backend memvalidasi aktor, pasangan rute/PIC dan versi saat commit. Bila tidak ada PIC yang layak, tiket tetap `Manual Triage` tanpa PIC; peninjau yang berwenang meminta tinjauan Team Lead tanpa membuka akses baru atau memindahkan tiket. Review saran AI hanya bagian usulan P0B.

PIC hanya menangani tiket yang ditugaskan kepadanya melalui `In Progress`, `Waiting`/resume dan `Resolved`. [Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md) mengizinkan Team Lead merangkap PIC memverifikasi dan menutup hasilnya di satu antrean sintetis, dengan izin verifikasi terkini, bukti dan versi yang sah. Hak PIC saja tidak cukup. [Q-09](../decisions/2026-12-17-q09-p0a-return.md) menetapkan jika hasil dikembalikan, PIC yang masih layak tetap memegang tiket; jika tidak, tiket kembali ke triase tanpa PIC aktif. Auditor melihat data minimum dan PO melihat agregat dalam batas izin. Admin konfigurasi tidak otomatis membaca isi tiket; operator platform hanya melihat metadata yang diizinkan. UI mengosongkan cakupan lama saat berpindah tenant. Konflik perlu keputusan baru; fallback tetap mematuhi aturan akses, data dan audit.

**Non-goals:** intake publik, full channel integration, data sensitif/attachments tidak diizinkan, outbound messages, production remediation, auto assignment, model tools, cross-tenant ops, platform/SSO luas, billing/mobile/marketplace, inventaris lengkap/pattern mining, ROI/compliance/PMF claim. Site marketing dan Telegram bersyarat P1, independent approvals; private sign-in tetap wajib. Tidak ada source, market atau time/target bar baru yang diasumsikan sebagai fakta.

## 4. Ukuran keberhasilan

**Ukuran utama:** M01, waktu penerimaan sampai penugasan manusia pertama yang sah. Baseline dan ambang lulus belum diketahui. Gunakan fixture hanya untuk pembuktian teknis, bukan sebagai hasil pilot.

| Pendamping | Mengapa |
| --- | --- |
| M02 · Akurasi rute | Menilai mutu keputusan di samping kecepatan. |
| M08 · Biaya per tiket eligible | Memisahkan biaya proses dari biaya setup. |
| M10 · Insiden akses/keputusan/audit | Menahan progres ketika kontrol keras gagal. |

Definisi M01–M13 dan protokol lengkap: lihat §12. Jangan menetapkan angka dari contoh.

## 5. Lifecycle dan guard transisi

| Dari | Ke | Aktor/guard | Akibat |
|---|---|---|---|
| — | New | Reporter aktif, web intake durable | 201 receipt awal selalu New; ticket/event/audit/receipt satu transaksi. No assignee. |
| New | Pending Review | Backend policy/worker output tervalidasi, status AI purpose/legal aktif | Perubahan kesiapan review, bukan keputusan manusia; version/guide/epoch matched, no PIC/assign. |
| New | Manual Triage | P0A: petugas berwenang memilih Mulai triase pada versi terkini. Grant rinci menunggu Q-06. | Catat transisi; PIC tetap kosong. Tidak ada AI atau penugasan otomatis. Receipt penerimaan awal tetap New. |
| New / Pending Review | Manual Triage | P0B: reviewer sah mengambil alih, atau system policy AI off/timeout/invalid/stale sesuai izin. | Tidak menugaskan PIC. Saran lama yang tidak sah tidak ditampilkan. Ini bukan pemicu P0A. |
| Pending Review | Assigned | Reviewer/lead triage grant approve/correct, active queue/PIC dan guard commit | Decision explicit; accept pair cocok, correct alasan wajib; set first_assigned_at bila kosong. |
| Pending Review | Manual Triage | Reviewer/lead reject beralasan | Tidak membuat assignment, bukan close. |
| Manual Triage | Assigned | P0A: User dengan izin penugasan tersendiri pada antrean tiket, rute sah, PIC aktif yang layak dalam antrean yang sama, serta versi terkini. | Penugasan dikonfirmasi secara eksplisit. Izin triase saja tidak cukup. Jika tidak ada PIC yang layak, status tetap `Manual Triage` tanpa PIC; minta tinjauan Team Lead tanpa mutasi otomatis. |
| Manual Triage | Assigned | P0B (usulan yang tidak diubah Q-06): reviewer/lead dengan grant `manual_assign` sesuai kebijakan, rute dan PIC aktif. | Validasi keputusan, versi, role dan konteks; tidak ada penugasan fallback otomatis. |
| Assigned | In Progress | PIC aktif yang ditugaskan mulai kerja | Responsible PIC noted. |
| In Progress | Waiting | PIC aktif, alasan dihimpun | Waiting reason code wajib; state duration tidak sama dengan jam kerja aktif. |
| Waiting | In Progress | PIC assigned resume | State event, waiting history utuh. |
| In Progress | Resolved | PIC assigned memberi ringkasan bukti yang diizinkan | Catat first_resolved_at bila kosong. Bukan confirmed close. |
| Resolved | Closed | Lead/validator sah dengan bukti dan versi terkini. Di desain uji P0A, Team Lead yang juga PIC boleh menutup jika hak verifikasi pada antrean tiket masih aktif; PIC-only tidak boleh. | Penutupan eksplisit dengan bukti dan dasar izin sesuai kebijakan; catat aktor dan dasar izin akun rangkap dalam audit. Tidak ada penutupan otomatis atau penggantian waktu penyelesaian pertama. |
| Resolved | In Progress / Manual Triage | P0A, Q-09: verifikator berizin meminta perbaikan dengan alasan. Cek versi dan kelayakan PIC saat commit. | Jika PIC tetap sah: `In Progress` dengan PIC sama. Jika tidak: `Manual Triage` tanpa PIC aktif; assignment baru adalah keputusan terpisah. Histori, bukti dan waktu pertama tetap. |
| Closed | Manual Triage | Lead membuka kembali dengan alasan dan otorisasi | Reset work routing bila perlu; preserve event historis, first_assigned_at dan SLA snapshot pertama. Tidak reuse PIC tanpa verifikasi. |
| New / Pending Review / Manual Triage / Assigned / In Progress / Waiting | Cancelled | Lead scoped, alasan wajib | Terminal; tidak ada reassign/reopen otomatis. |
| Assigned / In Progress / Waiting | State sama + reassign event | Reviewer/lead with source-and-target grants, active pair & PIC, reason | Reassignment bukan state. Explicit human; tidak reset first assignment/SLA atau Waiting history. |

Pada P0A, tidak ada perpindahan otomatis dari New. Di P0B, policy backend (bukan model) dapat mengatur readiness, tetapi tidak memilih PIC. Transisi/reassign memeriksa versi dan izin otorisasi terkini; aktor, role, guide/queue/PIC yang relevan, dan tenant harus sah. Mutasi domain atomik dengan event, audit dan receipt; versi lama tidak menimpa data. Scope staf dan pemisahan tugas verifikasi tetap untuk review Security/Ops.

Desain penugasan Q-06 hanya berlaku dalam satu antrean sintetis P0A. Tinjauan Team Lead tidak memberi bypass dan bukan pemindahan lintas tim. Izin triase, penugasan dan verifikasi diperiksa terpisah. Verifikasi akun rangkap (Q-03) dan Return (Q-09) hanya berlaku pada batas ini; P0B dan reassign tidak berubah.

Menurut [Q-04](../decisions/2026-12-17-q04-p0a-receipt-first.md), bila hasil pengiriman belum pasti, cek receipt intent yang sama dengan izin terkini sebelum mempertimbangkan pengiriman ulang. Jika commit terkonfirmasi, gunakan receipt yang sudah ada. Jika belum, jangan membuat kunci atau mutasi baru otomatis. Jendela replay dan rincian retensi masih terbuka.

## 6. Handoff Frontend dan Backend

- **FE:** [alur](user-flows.md) dan [UI/UX](ui-ux-spec.md) mendefinisikan peran, state kosong/loading/error serta outcome belum terkonfirmasi.
- **BE:** [arsitektur](../technical-specs/02-architecture.md), [data](../technical-specs/06-data-model.md), dan [kontrak](../api-specs/_index.md) menempatkan policy, persistensi dan bukti di server.
- **QA:** [strategi dan RTM](../qa/_index.md) berlaku untuk bukti yang direncanakan, bukan status lulus.

## 7. Functional, non-functional dan security requirements

Namespace baseline mempertahankan FR/NFR/Security pack; perubahan FR-02 (web), FR-09 (P1) dan FR-10 (Telegram) dicatat. IDs acceptance baru diberi prefix NXAC agar tidak mengganti arti AC eksplisit L rev 0.2 terdahulu; semua alias historis dilacak di REVISION_MAP. Angka batas respons, SLA, RPO/RTO, biaya, traffic, retention dan pilot target belum disahkan; nilai diuji hanya setelah ditetapkan owner. Semua AC **proposed, belum diuji**.

### FR-01 · Identitas, membership dan izin workspace

**P0A** · Bisnis: BR-05 BR-07 · Story: US-01 US-02 US-18 · Verifikasi: T-01 T-02 · Tasks: NX-004 NX-005 · Kontrol terkait: SEC-01 SEC-02 SEC-03.

- **NXAC-FR-01-A**: Sesi invalid, undangan kedaluwarsa/terpakai atau member nonaktif tidak mendapat data/aksi privat. User aktif hanya membuka workspace dan objek yang diberikan secara eksplisit.
- **NXAC-FR-01-B**: Matriks role×tenant×objek dan revocation lulus secara sintetis. Mutasi yang belum commit wajib mengecek ulang membership, queue dan role sebelum commit; tab lama tidak boleh memulihkan akses.

### FR-02 · Intake web manual dan receipt

**P0A** · Bisnis: BR-01 · Story: US-03 US-20 · Verifikasi: T-03 T-18 · Tasks: NX-008 · Kontrol terkait: SEC-02 SEC-06 SEC-08.

- **NXAC-FR-02-A**: Submit web sah menyimpan satu tiket New dengan tenant server, source web, received_at UTC, event, audit dan receipt; menerima title/description, priority opsional yang sah, bukan file attachment.
- **NXAC-FR-02-B**: Kunci intent dan payload yang identik mengembalikan receipt yang sama selama kebijakan memungkinkan dan otorisasi saat ini sah; hash beda konflik. Respons hilang tidak membuat tiket baru otomatis; cek ulang receipt read-only.

### FR-03 · Lifecycle, komentar, bukti minimum

**P0A** · Bisnis: BR-04 · Story: US-10 US-11 US-12 · Verifikasi: T-05 T-10 T-11 · Tasks: NX-009 NX-010 · Kontrol terkait: SEC-02 SEC-03 SEC-08.

- **NXAC-FR-03-A**: Hanya role yang sah dapat mengeksekusi tabel state; alasan wajib untuk Waiting/reopen/reassign/cancel, bukti ringkas untuk Resolved. Closed→Manual Triage oleh lead; Cancelled terminal. Mutasi ilegal tidak mengubah keadaan bisnis.
- **NXAC-FR-03-B**: PIC tidak menutup otomatis; To Close oleh lead/validator dan aturan pemisahan tugas disahkan. Simpan first_assigned_at dan SLA snapshot pada reassign/reopen, cek date/state/event pada dataset referensi.

### FR-04 · Routing guide dan katalog versi

**P0A** · Bisnis: BR-02 BR-04 · Story: US-05 US-17 · Verifikasi: T-06 T-10 · Tasks: NX-007 · Kontrol terkait: SEC-02 SEC-03 SEC-08.

- **NXAC-FR-04-A**: Admin sah mempublikasikan versi panduan immutable dengan kategori/queue dan pasangan routing aktif; opaque ID dan tenant diverifikasi. Versi lama masih dapat diaudit hingga batas retensi.
- **NXAC-FR-04-B**: Guide berubah atau queue disable tidak mengesahkan saran lama; keputusan pada data stale ditolak dan reviewer melihat jalur manual. Rule/candidate domain revalidated sebelum commit.

### FR-05 · Structured AI recommendation, abstain dan manual

**P0B** · Bisnis: BR-02 BR-03 · Story: US-06 US-07 US-17 · Verifikasi: T-07 T-08 T-15 T-21 · Tasks: NX-014 NX-015 NX-021 · Kontrol terkait: SEC-07 SEC-09.

- **NXAC-FR-05-A**: Saran in-scope memuat category, queue, alasan singkat dan rule reference yang bisa dicek, missing info, outcome dan versi model/prompt/guide. Saran tidak menentukan PIC, assignment, atau aksi/tool eksternal.
- **NXAC-FR-05-B**: Missing/low-confidence sesuai kebijakan, invalid/stale, timeout, budget cap, provider down atau approval revoked menahan saran; reviewer tetap dapat mengerjakan manual dan alasan aman dicatat.

### FR-06 · Human decision: assign/review/reassign

**P0A+P0B** · Bisnis: BR-02 BR-03 BR-04 · Story: US-08 US-09 US-12 US-16 US-20 · Verifikasi: T-09 T-10 T-18 · Tasks: NX-011 NX-016 · Kontrol terkait: SEC-01 SEC-02 SEC-03 SEC-08.

- **NXAC-FR-06-A**: Satu human policy memvalidasi allowed action, actor granting scope, active category/queue/PIC, optimistic version dan approval context saat mutasi. Hanya keputusan eksplisit menciptakan assignment; commit ticket/decision/event/audit/receipt atomik.
- **NXAC-FR-06-B**: Dua reviewer pada versi sama atau retry menghasilkan satu effect sah; stale/revoked, illegal state, source revoked atau beda payload tidak menang diam-diam. Reject memindah ke Manual Triage, bukan Closed.

### FR-07 · Metrik operasional dan evaluasi cohort

**P0A+P0V** · Bisnis: BR-04 BR-06 · Story: US-13 · Verifikasi: T-11 T-17 · Tasks: NX-017 NX-022 NX-023 · Kontrol terkait: SEC-02 SEC-09.

- **NXAC-FR-07-A**: Event eligible, intake, first assignment, reassign dengan reason code, status, first Resolved, confirmed Close/reopen, review, AI usage dan unknown dapat direkonsiliasi terhadap fixture. UI agregat saja dan denominator visible.
- **NXAC-FR-07-B**: Definisi M01–M13 dan cohort/durasi dikunci setelah baseline tetapi sebelum hasil trial. SLA N/A jika belum disetujui. Unknown/data hilang dan unassigned/open tidak dianggap nol atau disembunyikan.

### FR-08 · Audit dan keputusan yang dapat ditelusuri

**P0A** · Bisnis: BR-05 · Story: US-14 US-18 · Verifikasi: T-12 T-19 · Tasks: NX-010 · Kontrol terkait: SEC-03 SEC-08 SEC-09.

- **NXAC-FR-08-A**: Domain mutation material dan audit committed atomik atau ditolak bersama; actor, tenant, event/decision ID, waktu, tipe, outcome dan diff minimum tanpa payload rahasia. Role biasa tidak dapat mengedit audit.
- **NXAC-FR-08-B**: Audit read-only scoped dan retensi/deletion exceptions berizin; test forced rollback tanpa partial audit/business receipt. Setelah restore, audit, data deletion dan role scope direkonsiliasi sebelum akses dibuka.

### FR-09 · Marketing publik dan tautan Sign In

**P1** · Bisnis: BR-07 · Story: US-15 · Verifikasi: T-13 · Tasks: NX-006 · Kontrol terkait: SEC-01 SEC-06.

- **NXAC-FR-09-A**: Setelah approval brand/audience, public hanya statis produk yang diizinkan dan tautan sign-in resmi; tidak ada form intake, tenant data, testimoni atau claim yang tidak dibuktikan.
- **NXAC-FR-09-B**: Visitor tanpa sesi hanya memperoleh public copy; route privat, cache dan telemetry tidak membocorkan data/konteks privat. Landing tidak memblokir alur P0.

### FR-10 · Telegram opt-in bersyarat

**P1** · Bisnis: BR-01 · Story: US-04 · Verifikasi: T-04 · Tasks: NX-012 · Kontrol terkait: SEC-05 SEC-06 SEC-09.

- **NXAC-FR-10-A**: Jika owner menyetujui kanal dan sandbox, only verified connector/approved chat opt-in explicit event becomes ticket; duplicate source event menjadi satu hasil dan tidak ada import histori atau outbound.
- **NXAC-FR-10-B**: Cabut izin dan hentikan ingestion secara terukur; uji duplicate/missed delivery/commit failure secara sintetis; web manual tetap tersedia. Aktivasi memerlukan keputusan tersendiri.

### NFR-01 · Security, isolation dan privacy

**P0A+P0B** · Bisnis: BR-05 · Story: US-02 US-18 · Verifikasi: T-01 T-02 T-15 T-19 · Tasks: NX-004 NX-019 · Kontrol terkait: SEC-01 SEC-02 SEC-03 SEC-04 SEC-06 SEC-07 SEC-08 SEC-09 SEC-10.

- **NXAC-NFR-01-A**: Seluruh permukaan in-scope (API/DB/worker/cache/search/report/audit/export bila aktif/model context/restore) punya owner dan synthetic proof tidak ada baca/tulis/metadata antartenant tanpa izin.
- **NXAC-NFR-01-B**: Tidak ada Critical/High kontrol terbuka pada gate terkait, data minim dengan izin, dan tidak ada secret/raw prompt di logs. Temuan tidak ditutup hanya karena dokumen diperbarui.

### NFR-02 · Reliability, idempotency dan recovery

**P0A+P0B** · Bisnis: BR-03 BR-05 · Story: US-03 US-07 US-16 US-20 · Verifikasi: T-03 T-08 T-10 T-16 T-18 · Tasks: NX-013 NX-020 · Kontrol terkait: SEC-08 SEC-09 SEC-11.

- **NXAC-NFR-02-A**: Pada outage AI/opsional connector, manual workflow masih dapat berfungsi jika auth/DB/audit sehat; DB outage tidak memberi false success. Retry bounded, event/effect idempotent, partial atomic outcome tidak diterima sebagai konfirmasi.
- **NXAC-NFR-02-B**: Drill restore dan rollback sintetis cocok dengan target RPO/RTO yang baru ditetapkan dari kebutuhan; verifikasi tenant/audit/deletion/receipt and approved rollback, bukan hanya menjalankan backup.

### NFR-03 · Kinerja, kapasitas dan batas biaya

**P0A+P0B** · Bisnis: BR-02 BR-04 BR-06 · Story: US-13 US-19 · Verifikasi: T-14 T-21 · Tasks: NX-019 NX-021 · Kontrol terkait: SEC-11 SEC-07.

- **NXAC-NFR-03-A**: Load test p95/error/backlog dan capacity menggunakan data sintetis sesuai profil yang disahkan; uji browser/API core dan batas payload/lease/cost. Target numeric belum disahkan, tidak ada klaim lulus.
- **NXAC-NFR-03-B**: Plafon biaya/panggilan dan timeouts membatasi AI ketika tercapai; laporan memisahkan biaya infra, provider, manusia, rework dan biaya awal, dibanding baseline dan aturan operasional yang disetujui.

### NFR-04 · Aksesibilitas dan kegunaan inti

**P0A+P0B** · Bisnis: BR-07 BR-03 · Story: US-02 US-07 US-08 US-10 US-11 · Verifikasi: T-13 · Tasks: NX-006 NX-018 · Kontrol terkait: SEC-06.

- **NXAC-NFR-04-A**: Keyboard, focus dan announced states, label/error/form/fallback pada alur privat reporter/reviewer/PIC/lead diverifikasi dengan AT/reflow/zoom secara manual pada environment yang disetujui.
- **NXAC-NFR-04-B**: Tidak ada blocker alur inti; UI membedakan saran, keputusan dan permission scope. Kandidat target WCAG AA bukan sertifikasi atau bukti otomatis.

### NFR-05 · Observability dan data lifecycle

**P0A+P0B** · Bisnis: BR-05 BR-06 · Story: US-13 US-14 · Verifikasi: T-11 T-12 T-14 T-16 T-19 · Tasks: NX-010 NX-017 NX-019 NX-020 · Kontrol terkait: SEC-04 SEC-08 SEC-09 SEC-11.

- **NXAC-NFR-05-A**: Alert health/backlog/cost/audit mempunyai owner, data minim dan runbook; agregat bisa direkonsiliasi dengan event, tanpa leak konteks raw.
- **NXAC-NFR-05-B**: Retention/delete/export dan backup/hold approved untuk tiap store termasuk provider/telemetry; drill retensi/restore tidak mengembalikan data terhapus secara liar. Owner documented dan no export umum P0.

### NFR-06 · AI safety, evaluation dan governance

**P0B** · Bisnis: BR-03 BR-05 BR-06 · Story: US-06 US-07 US-19 · Verifikasi: T-07 T-08 T-15 T-21 · Tasks: NX-014 NX-021 · Kontrol terkait: SEC-07 SEC-09.

- **NXAC-NFR-06-A**: Test lexical data controls/structured output/rule relevance, no action rights, unauthorized context denied, refusal/abstain path dan generation fences mengikat scope dan consent saat dispatch/finalize.
- **NXAC-NFR-06-B**: Independent holdout and blind labels; coverage + error/accuracy, thresholds setelah baseline, cost cap, kill switch/re-enable approvals, documented per-model/guide version dan rollback.

### SEC-01 · Identity, session dan revocation

**P0A** · Bisnis: BR-05 BR-07 · Story: US-01 US-02 US-18 · Verifikasi: T-01 T-02 · Tasks: NX-004 NX-005 · Kontrol terkait: SEC-03.

- **NXAC-SEC-01-A**: Trusted IdP binds issuer+subject, signed/session policy, callback destinations terbatas, invite single-use/expiry & email bound; CSRF mutasi dan auth/admin MFA sesuai approval policy.
- **NXAC-SEC-01-B**: Test stale session, retired membership, tenant switch dan action in-flight recheck server-side; unauthorized response no private data, no root leak.

### SEC-02 · Tenant data isolation dan permission objek

**P0A+P0B** · Bisnis: BR-05 · Story: US-02 US-14 US-18 · Verifikasi: T-02 T-19 · Tasks: NX-004 NX-019 · Kontrol terkait: SEC-01 SEC-03.

- **NXAC-SEC-02-A**: Matriks actor×surface×tenant×aksi diuji A/B sintetis untuk API, data, jobs, cache, metrics/search/audit/export, restore dan AI context yang diaktifkan. Inactive plane N/A hanya dengan bukti tidak aktif.
- **NXAC-SEC-02-B**: Composite tenant FKs, RLS dan least-privilege roles diverifikasi saat pooled transaction/error. Dequeue metadata terbatas terpisah dari akses isi, tanpa akses antartenant atau global bypass.

### SEC-03 · Least privilege, segregation dan support

**P0A** · Bisnis: BR-05 · Story: US-01 US-02 US-14 US-18 · Verifikasi: T-01 T-02 T-10 · Tasks: NX-004 NX-005 NX-019 · Kontrol terkait: SEC-01 SEC-02.

- **NXAC-SEC-03-A**: Default deny, reporter own, reviewer/lead granted queue/triage pool, assigned PIC mutations, admin config ≠ ticket, auditor access bounded. Platform ops metadata only.
- **NXAC-SEC-03-B**: Jalur akses darurat P0 tidak aktif kecuali disetujui; jika ditambahkan, limited scope/duration dua peran sesuai policy dan verified audit/revocation. Tidak ada persistent admin gratis.

### SEC-04 · Transport, at-rest dan secrets

**P0A** · Bisnis: BR-05 · Story: US-18 · Verifikasi: T-16 T-19 T-20 · Tasks: NX-019 NX-020 · Kontrol terkait: SEC-01 SEC-09.

- **NXAC-SEC-04-A**: Review konfigurasi enkripsi transport/storage/backup, environment split, secret refs, ACL & least privilege. Real credentials tidak ada pada repo/log/provider input.
- **NXAC-SEC-04-B**: Rotasi/revoke dan restore sintetis tidak menyerahkan secret atau memperluas role; verify stale credential denied; logs redacted.

### SEC-05 · Telegram scope/provenance dan lifecycle

**P1** · Bisnis: BR-01 BR-05 · Story: US-04 · Verifikasi: T-04 · Tasks: NX-012 · Kontrol terkait: SEC-02 SEC-04 SEC-06 SEC-09.

- **NXAC-SEC-05-A**: Pemilik data/channel plus Privacy/Security menyetujui opt-in, group notice jika berlaku, allowlist, connector authenticity, body/rate bounds, sumber dan dedupe; tanpa import histori.
- **NXAC-SEC-05-B**: Replay/failed commit/revoke/rotation sandbox sintetis sesuai approved path, health/incident owner dan authorized web fallback; disabled default dan tidak P0.

### SEC-06 · Validasi input dan web data boundary

**P0A** · Bisnis: BR-01 BR-05 BR-07 · Story: US-03 US-15 US-20 · Verifikasi: T-03 T-13 T-20 · Tasks: NX-006 NX-008 NX-019 · Kontrol terkait: SEC-01 SEC-02.

- **NXAC-SEC-06-A**: Runtime input validations dan safe render Dto, parameterized store, field/size limits, secure headers dan no prefetch of private content, no raw links/URL fetch/files P0.
- **NXAC-SEC-06-B**: Synthetic mismatched types and untrusted content rejected or rendered as text; safety controls do not depend on menu hiding or raw executable content from ticket.

### SEC-07 · AI data minimization, no authority dan consent epoch

**P0B** · Bisnis: BR-03 BR-05 · Story: US-06 US-07 US-19 · Verifikasi: T-08 T-15 T-21 · Tasks: NX-014 NX-015 NX-021 · Kontrol terkait: SEC-02 SEC-04 SEC-09.

- **NXAC-SEC-07-A**: Approved dataset/provider/region/retention-purpose before dispatch; redacted/minimal bounded payload by server, model has no credentials, tools or mutation. Eligible state/ticket/guide/model/consent checked again at finalize.
- **NXAC-SEC-07-B**: AI disable/revocation advances generation; no new processing under old authority, in-flight output cannot surface or mutate business data; record minimal audit and manual fallback.

### SEC-08 · Audit integrity dan event attribution

**P0A+P0B** · Bisnis: BR-05 · Story: US-14 US-16 US-18 · Verifikasi: T-10 T-12 T-16 · Tasks: NX-010 NX-019 NX-020 · Kontrol terkait: SEC-02 SEC-03 SEC-09.

- **NXAC-SEC-08-A**: Material action atomic domain + audit/outbox/receipt with redacted metadata, scoped read-only. Denied acts do not commit business state; record only approved minimal incident evidence.
- **NXAC-SEC-08-B**: Enforce ordinary actor cannot mutate audit. Drill rollback/no partial record and after restore reconcile event clauses before access.

### SEC-09 · Privacy/retention/delete/restore

**P0A+P0B** · Bisnis: BR-05 BR-06 · Story: US-13 US-14 US-19 · Verifikasi: T-15 T-16 T-19 · Tasks: NX-002 NX-019 NX-020 NX-021 · Kontrol terkait: SEC-02 SEC-04 SEC-08.

- **NXAC-SEC-09-A**: Approved purpose/owner allowed fields/site/region/providers, classification & data minimization, TTL/backup/archive/legal hold/export/delete separately for tickets/receipts/audit/logs/AI datasets. No real collection without authorization.
- **NXAC-SEC-09-B**: Deletion/restore and audit tombstone reconcile across surfaces; confirm no raw prompt/secret/unauthorized operator export. Minimize retained evidence & report restrictions even when result uncertain.

### SEC-10 · Supply chain dan promovable artifact

**P0A** · Bisnis: BR-05 · Story: US-18 · Verifikasi: T-20 · Tasks: NX-003 NX-019 NX-020 · Kontrol terkait: SEC-04 SEC-08.

- **NXAC-SEC-10-A**: Pinned dependencies/runtime/actions and integrity gates (review/secrets/SCA/SAST/SBOM/sign), least-privileges CI. CI synthetic; no unapproved prod secret use.
- **NXAC-SEC-10-B**: Verify deployable build exact digest provenance, environment/gate compatibility, approved risk/evidence and restore rollback before stage promotion; no fabricated CI pass.

### SEC-11 · Ops, alerts dan incident recovery

**P0A+P0B** · Bisnis: BR-03 BR-05 BR-06 · Story: US-07 US-19 · Verifikasi: T-08 T-14 T-16 T-21 · Tasks: NX-013 NX-019 NX-020 · Kontrol terkait: SEC-04 SEC-08 SEC-09.

- **NXAC-SEC-11-A**: Owner, bounded retry/limits, manual grace path, health/alert and stop runbook proven in safe fixture; failure mode DB inaccessible never says durable success.
- **NXAC-SEC-11-B**: Rehearse isolate → preserve minimal evidence → recover verified prior artifact/restore only if authorized → retest → approval before restart. Manual may continue only if unaffected auth/data/audit remain valid.

## 8. Cerita dan acceptance criteria BA

Baca [User Stories](user-story.md) dan [Acceptance Criteria per fase](acceptance-criteria.md). Jangan memasukkan saran AI P0B sebagai bukti P0A atau menimpa ID BA/NXAC.

## 9. Pertanyaan yang belum diputus

Bawa [agenda grooming](../decisions/2026-12-17-grooming-p0a.md), [paket keputusan P0A](../decisions/2026-12-17-p0a-recommendations-for-review.md) dan [keputusan teknis terbuka](../decisions/sprint-0-open-gates.md). Rincian role/grant, jendela receipt, batas field/retensi, kontrak Q-08, IdP/provider/region, biaya/volume/threshold dan persetujuan formal PO/BA/Security/SRE belum dikonfirmasi. Cakupan marketing dan Telegram terpisah.

## 10. Risiko

[Risk register](../technical-specs/risk-register.md) menyimpan risiko, pemilik dan bukti yang diperlukan. Jangan dianggap closed dari perubahan dokumen.

## 11. Keputusan dan gate

[Log keputusan](../decisions/_index.md) membedakan keputusan lokal dari pilihan produk. [Gate G0–G6](../deployment-plan/02-release-gates-rollback.md) mengatur persetujuan dan bukti. Scaffold Sprint 0 lokal bukan kelulusan G2/G3.

## 12. Referensi metrik dan protokol

| ID | Definisi | Caveat |
|---|---|---|
| M01 | Triage elapsed: received_at server → first human assignment sah; median utama dan p90/tail, jumlah unassigned/censored. | Primary effect, threshold TBD dari baseline; jangan buang open. |
| M02 | Routing accuracy: category+queue benar / eligible suggestion yang valid dan berlabel independen; kualitas assignment manusia menurut label terlihat untuk kedua arm. | Coverage M05 dan critical error M13 berdampingan; acceptance bukan akurasi. |
| M03 | Salah rute: tiket assigned yang reassign karena first routing salah / assigned dengan follow-up comparable; satu tiket sekali. | Pisahkan load balancing/context change, tapi simpan reason code. |
| M04 | Accept/correct/reject / rekomendasi benar-benar direview; missing/outstanding terpisah. | Diagnostik, bukan ground truth. |
| M05 | Valid coverage / eligible assisted; abstentions & causes / eligible assisted; manual fallback / eligible assisted ditriage. | Laporkan not-triaged dan alasan, jangan keluarkan timeout dari outcome utama. |
| M06 | State duration Waiting vs In Progress per event/reason/window; independent active time study bila berizin. | State bukan jam kerja manusia. |
| M07 | First Resolved dan lead-confirmed Closed dilaporkan terpisah; SLA sesuai kebijakan disahkan, overdue open dan reopen terlihat. | Default SLA N/A sampai approval; proposed calendar/no auto pause jika cocok, jangan pakai sebagai policy existing. |
| M08 | Biaya provider/infra/retry dan review/work/rework/support per tiket eligible; biaya setup/training terpisah. | Cost cap dan improvement minimal agreed sebelum trial. |
| M09 | Task completion/adoption per role yang eligible, waktu pelatihan, friction dan accessibility blockers. | Pelengkap outcome primer. |
| M10 | Confirmed/suspected privacy/security, unauthorized assignment/action, tenant bypass; audit coverage dan sample scope. | Hard stop bila terdampak; zero observed tidak membuktikan aman. |
| M11 | Manual fallback, errors/backlog/SLO, restore measured RPO/RTO, integrity checks dan on-call. | SLO/RPO/RTO TBD sampai scope disetujui; kontrol keras tetap wajib. |
| M12 | Denominator eligibility, labeled/sample/missing/censoring/range, cohort balance/drift, interval/uncertainty. | Sampel/kualitas minimum TBD dan dipraregistrasi. |
| M13 | Kegagalan output/schema/references, error material/kategori, biaya dan degradasi per model/prompt/guide. | Version pinned/re-evaluated, threshold & quality guardrail TBD. |

Baseline as-is dan flow manual harus diukur dalam scope sah. Trial manual vs assisted dengan eligibility dikunci, pembanding random/matched bila layak, label independen/blind dan kelompok awal untuk outcome utama (termasuk abstain dan timeout). Statistik/censoring/perbandingan biaya dan signal perubahan per cohort dilaporkan. Target/waktu/volume dari bukti baseline sebelum hasil trial terlihat. Hard gate untuk akses lintas tenant, unauthorized assignment/actions, audit integrity, fallback and restore. Menahan jalur terdampak ketika ada dugaan; manual hanya bila auth/data/audit aman; restart berizin serta retest.
