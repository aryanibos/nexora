# NEXORA · Critical Findings and Issue Register

**Status:** review independen; seluruh requirement/keputusan yang dirujuk masih usulan. “Kandidat” berarti untuk ditimbang, bukan disetujui atau sudah diuji. ID F-xx menaut ke [register temuan](CRITICAL_FINDINGS.md). `Pxx` = dokumen bernomor dalam ZIP asli v0.1, `L` = PRD lokal tak bernomor rev 0.2, `A-RTM/A-RISK/A-OAS` = tiga appendix ZIP. Lokasi/revisi/hash ada pada [inventaris bukti](DEVELOPMENT_READINESS_REPORT.md). Bagian “§” dan nomor baris mengacu ke artefak sumber, bukan salinan aktif baru.

**Definisi severity (dampak apabila asumsinya salah):** Critical menutup gate yang memengaruhi kerahasiaan tenant, kewenangan, atau integritas/pemulihan material; High menutup keputusan scope/desain/pilot atau bukti yang bersangkutan; Medium menambah risiko usability/evidence/rework yang dapat dijadwalkan, kecuali berubah menjadi blocker kontrol; Low dokumentasi/konsistensi tanpa dampak langsung material. Ini bukan probabilitas terukur, severity produksi, atau equivalence ke status S0/S1; belum ada defect yang direproduksi pada runtime. Critical/High harus ditutup sebelum gate bersangkutan; tidak boleh lolos karena PRD dinyatakan rapi. Semua temuan **Open**.

| ID | Severity | Ringkas | Pemilik usulan |
|---|---|---|---|
| F-01 | Critical | Isolasi tenant belum tertutup untuk jalur non-HTTP | Tech/DB + Security + QA |
| F-02 | Critical | Otorisasi dan pencabutan pemrosesan data AI belum menjadi kontrol end-to-end | Security/Privacy + AI Lead/SRE |
| F-03 | Critical | Kewenangan human assignment perlu kontrak commit tunggal | Ops + Tech/DB + Security |
| F-04 | Critical | Recovery/retensi dan audit durable belum terbukti | SRE + DB + Privacy/Security |
| F-05 | High | Dua PRD draft memakai ID yang sama untuk arti berbeda | PO + Product/BA + QA/Security |
| F-06 | High | Problem, pilihan segmen dan system of record belum divalidasi | PO/sponsor + Ops/BA |
| F-07 | High | Telegram dan situs publik membebani jalur inti tanpa bukti kebutuhan | PO + Ops + Security + Tech |
| F-08 | High | API kontrak parsial dan perilaku state tidak konsisten | API Lead + Domain/UX + QA |
| F-09 | High | Revokasi sesi dan visibilitas turunan belum didefinisikan ujung-ke-ujung | Security/IT + UX + Backend |
| F-10 | High | Definisi outcome pilot, cohort dan event bisnis belum satu versi | PO/Ops + Data/QA + Finance |
| F-11 | High | Traceability belum meliputi kontrol sampai bukti dan dependencies yang tepat | QA/Security + PO/Tech |
| F-12 | High | Target kinerja, cost cap dan operasional masih angka kandidat | SRE/Tech + PO/Finance + QA |
| F-13 | High | Integrasi Telegram memerlukan kontrak izin, provenance dan operasi berumur | Privacy/Security + Ops + Integration Lead |
| F-14 | High | Evaluasi AI dan persetujuan perubahan model belum siap menghasilkan bukti | AI Lead + Ops independent labeler + QA |
| F-15 | High | Persetujuan rilis dan runtime/infra belum dapat diaudit | Tech/SRE + Security/Privacy + PO/QA |
| F-16 | High | Retry, replay & hasil transaksi tak pasti belum punya aturan kasus lengkap | API/Backend + QA/Ops |
| F-17 | Medium | IA/UX berpotensi memperluas MVP dan menyisakan exception states | UX + Ops/QA |
| F-18 | Medium | Kesiapan aksesibilitas belum dibuktikan pada alur inti | UX/A11y QA + Ops |
| F-19 | Medium | Commercialization/GA masih hipotesis terpisah | PO/Finance/Legal |
| F-20 | Low | Konvensi lintas file dan status dapat dibuat lebih jelas | Product Docs + Tech |

## F-01 · Critical · Isolasi tenant belum tertutup untuk jalur non-HTTP

**Evidence:** P08 §Trust boundaries/critical transactions, l.25,37–40; P09 §Tenant and retention, l.49–52; P12 SEC-02/03; P14 T-02.

RLS, composite FK dan API scope sudah diusulkan, tetapi cara worker memperoleh baris lintas tenant untuk dequeue secara terbatas, beralih ke scope transaksi, dan memverifikasi referensi job tidak menjadi daftar hak yang bisa direview. Jalur cache/search/analytics/export dan pemulihan belum mempunyai invariant yang diturunkan per permukaan.

**Dampak potensial:** Data tenant lain berpotensi ikut terbaca atau diteruskan oleh worker, laporan, ekspor, atau shared state bila implementasi salah. Ini eksposur desain yang belum ditutup, bukan kebocoran yang terjadi.

**Owner dan prasyarat usulan:** Tech/DB + Security + QA. DEC-04; P12 SEC-02/03; P14 T-02 perlu diperinci.

**Bukti/tindakan penutupan:** Approved matrix permukaan × actor × org × aksi. Tunjukkan pemisahan hak dequeue minimal dari akses isi, composite FK, isolasi transaksi pool/rollback, dan tidak ada baca/tulis/metadata antartenant untuk dua tenant sintetis; termasuk job, aggregate/cache, revoke dan restore scope.

## F-02 · Critical · Otorisasi dan pencabutan pemrosesan data AI belum menjadi kontrol end-to-end

**Evidence:** P08 l.25,38; P11 §Pipeline, §Governance, l.8–10,32–34; P12 SEC-07/09 dan §Privacy; P18 l.18–23.

Tidak ada provider, DPA, region/retensi atau klasifikasi input yang disetujui. Finalisasi P08 menyebut lease/ticket/guide tetapi tidak menyatakan pemeriksaan ulang otorisasi pilot/model/tenant dan versi enable/disable. P11 mengusulkan input hash/summary tanpa aturan retensi/risk inference.

**Dampak potensial:** Data luar scope dapat diproses atau hasil lama tampil setelah approval/AI dicabut bila toggle hanya di UI atau hanya diperiksa saat enqueue. Mode manual dan rollback harus dipisahkan dari penerusan data.

**Owner dan prasyarat usulan:** Security/Privacy + AI Lead/SRE. DEC-03; prinsip P11/P12. F-01 dan F-14.

**Bukti/tindakan penutupan:** Catatan data-flow dan izin per tahap; fixtures menunjukkan setelah cabut approval, job baru tidak dikirim, yang sudah in-flight tidak membuka saran atau menyimpan isi, response tak digunakan, audit redacted lintas status, dan manual tetap berfungsi. Review kontrak, deletion & telemetry, no provider call saat belum disetujui.

## F-03 · Critical · Kewenangan human assignment perlu kontrak commit tunggal

**Evidence:** P04 §Persona/Lifecycle l.13–19,23–33; P05 US-08/09/12/16–18; P08 l.38; P10 l.18–22,46–48; P12 SEC-01/03/08.

Jalur review/assign/reassign harus berbagi validasi keputusan manusia yang sama. Dokumen menyebut versi tiket, guide, active PIC dan role, tetapi belum ada satu definisi siapa berhak setelah membership/queue/guide berubah di tengah proses; transisi reopen berbeda lintas versi.

**Dampak potensial:** Potensi assignment tanpa otorisasi, commit ganda atau reopening tanpa re-review; bukan hasil uji. UX tidak bisa menjadi boundary keputusan.

**Owner dan prasyarat usulan:** Ops + Tech/DB + Security. DEC-02, DEC-04; F-05, F-08, F-09, F-16.

**Bukti/tindakan penutupan:** Satu tabel aktor/state/guard dan invariant transaksi untuk mutation/audit. Kasus sintetis stale decision, dua reviewer, akun dicabut/queue dinonaktifkan selama operasi dan replay menghasilkan nol mutasi tak sah, satu keputusan/event/audit yang valid, dan penolakan yang dapat dipulihkan.

## F-04 · Critical · Recovery/retensi dan audit durable belum terbukti

**Evidence:** P04 FR-08, NFR-02/05, l.30,38–41; P09 l.44–52; P12 SEC-08/09/11; P14 T-12/16; P17 l.19–26; P18 l.18–23.

Ada prinsip audit append-only, backup/PITR, expand-contract dan tombstone. Belum ada kebijakan retensi/hold, approval data loss, kompatibilitas schema per artefak, owner recovery, atau rekonsiliasi restore per tenant dan log/backup/vendor setelah penghapusan.

**Dampak potensial:** Data, audit, atau consent state dapat hilang/terpulihkan keliru selama rollback. Tidak boleh menganggap rencana restore dan angka kandidat sebagai bukti.

**Owner dan prasyarat usulan:** SRE + DB + Privacy/Security. DEC-03, DEC-04; F-01 dan F-15.

**Bukti/tindakan penutupan:** Setujui data lifecycle dan RPO/RTO; drill sintetis restore/rollback berlapis di isolasi. Cocokkan event dan decision receipts, RLS/identitas/grant/queue, approved deletion tombstone, validasi kompatibilitas dan rekam kehilangan/waktu aktual sebelum promote.

## F-05 · High · Dua PRD draft memakai ID yang sama untuk arti berbeda

**Evidence:** README l.8; P04 §Functional/Nonfunctional; P12 SEC-01–03; L §§3,4,7 l.34–36,61,188–238,278–307; A-RTM l.7–21.

P04 ditunjuk sebagai calon baseline pack, sementara L rev 0.2 final untuk review juga belum disetujui. Contoh: P12 SEC-01 auth tetapi L SEC-01 isolasi; P04 NFR-01 security tetapi L NFR-01 reliability. Keduanya juga berbeda pada FR-02/09 dan reopen.

**Dampak potensial:** PRD dapat terlihat lengkap sambil menghubungkan story, API dan QA ke kontrol yang salah. Mengganti nama file saja tidak menyelesaikan dependency.

**Owner dan prasyarat usulan:** PO + Product/BA + QA/Security. DEC-01/02/04; silang versi di CROSS_DOCUMENT_CONSISTENCY.md.

**Bukti/tindakan penutupan:** Sepakati satu baseline versi/pinned digest; crosswalk dokumentasikan split/supersede/keep dengan approved change record. Tidak mengubah ID historis; jalankan cek tiap FR/BR/SEC/US/T/NX dan referensi harus resolve ke arti dan versi benar.

## F-06 · High · Problem, pilihan segmen dan system of record belum divalidasi

**Evidence:** P01 §§01,06–07; P02 §Segmen/Positioning/Gate; P03 l.7–8,34–38; P15 l.11,22–23; P16 NX-001/027; L §§1–2.

Ada desk research dan daftar alternatif, tetapi tidak ada observasi organisasi, proporsi salah-rute, waktu/beban aktual, behavior consent atau pembanding di alat yang sudah ada. ITSM P1 bisa menjadi dependency P0 jika status resmi eksternal.

**Dampak potensial:** Bisa membangun kategori atau workflow untuk problem yang tidak penting, atau membuat dual recording. Produk internal layak tidak membuktikan SaaS layak.

**Owner dan prasyarat usulan:** PO/sponsor + Ops/BA. DEC-01/02; prerequisite semua keputusan build.

**Bukti/tindakan penutupan:** Current-state map dan sampel yang sah menutup pertanyaan sistem/owner, pangsa bottleneck, kelayakan manual/SOP/aturan existing. Pilih satu sistem status, satu queue dan hipotesis yang bisa gagal. Catat keputusan lanjut/revisi/tidak lanjut, bukan demo marketing.

## F-07 · High · Telegram dan situs publik membebani jalur inti tanpa bukti kebutuhan

**Evidence:** P03 BR-07; P04 FR-02/09; P05 US-04/15; P15 S1/S3 l.12,14,23; P16 NX-006/012/019–022; P18 beta/entry l.13,19; L §3 l.34–36.

Pack P0 mencakup landing dan Telegram; critical path S3 serta dependency NX-019 menahan hingga gate pilot dan NX-022. L memisahkan sign-in privat dan web manual dari portal marketing/Telegram P1. Consent kanal dan feasibility belum tersedia.

**Dampak potensial:** Pembangunan external-facing/connector bisa menghabiskan waktu atau menahan pembuktian hipotesis sempit. Memotong kanal tanpa cek representativitas juga dapat merusak trial.

**Owner dan prasyarat usulan:** PO + Ops + Security + Tech. DEC-01/02/03/05; F-05 dan F-06.

**Bukti/tindakan penutupan:** Setujui P0A manual lalu P0B AI pada satu queue. Pecah NX-006 dan NX-002, nonaktifkan dependency NX-012 pada readiness bila Telegram opsional, selaraskan 03–07, 14–18 dan RTM. Bila kanal wajib, buktikan nilai/consent dan re-plan sebelum implementasi.

## F-08 · High · API kontrak parsial dan perilaku state tidak konsisten

**Evidence:** P04 l.32–33; P05 US-03/07/11 l.13,17,21; P06 flow l.25–44; P10 l.12–33,47–50; A-OAS `paths` l.10–336; L §4.

YAML hanya 4 operasi starter, bukan kontrak fitur P0. Create 201 New/Manual Triage di P10 vs US-03 New dan state machine P04. Pemilik response, latest version, error mapping, permission scoped list dan async semantics lintas katalog belum dapat divalidasi sebagai satu kontrak.

**Dampak potensial:** Client/mock bisa mengklaim berhasil dengan state yang beda, menampilkan tindakan tak sah, atau menyulitkan retry. Dokumentasi parsial sudah diakui, jadi gap kesiapan, bukan bug live.

**Owner dan prasyarat usulan:** API Lead + Domain/UX + QA. DEC-02, DEC-04; F-03/F-05/F-16.

**Bukti/tindakan penutupan:** Pilih state dan response create/receipt deterministik, kontrak lengkap satu slice termasuk `/me`, invite, list/events/comments, transitions/reassign/settings/audit yang in-scope, role, headers, errors/pagination. Lint/validate OpenAPI di CI kelak, contract tests sintetis client/API; endpoint opsional jelas flag/phase.

## F-09 · High · Revokasi sesi dan visibilitas turunan belum didefinisikan ujung-ke-ujung

**Evidence:** P04 FR-01 dan persona l.12–23; P06 l.24,44,48–50; P07 l.24,29,38; P09 l.33–35,50; P12 SEC-01/03 dan l.25; P14 T-01/02.

Email-bound invite, OIDC dan revoke next request sudah diusulkan; issuer/subject binding, sesi ganda, in-flight commit, Tab/cache/PIC berubah, desain IdP wajib dan scope field komentar/bukti untuk own/queue/auditor perlu matriks normatif. ‘Lihat queue’ tidak sama dengan boleh melihat semua detail.

**Dampak potensial:** Role/UI yang terlalu luas atau revocation gap dapat menampilkan data privat/aksi stale. Draft tidak membuktikan kebocoran.

**Owner dan prasyarat usulan:** Security/IT + UX + Backend. DEC-02/03/04; F-01/F-03.

**Bukti/tindakan penutupan:** Approval IAM dan data visibility matrix; synthetic walkthrough multi-session/role switch/revoke (pending/tabs/cache), daftar aksi/fields, IdP validation/return URI policy, scope no-store, proof privileged scopes tidak diwarisi admin tanpa grant.

## F-10 · High · Definisi outcome pilot, cohort dan event bisnis belum satu versi

**Evidence:** P03 l.22,34; P04 §Metrik l.43–54; P14 l.29–34; P15 S5–Pilot; P16 NX-017/022; L §6 l.78–101 dan A/local pilot §2.

P04 mengukur first Resolved, sedangkan local pilot M07 confirmed Close. Mode manual lalu assisted saja tidak menghilangkan learning, volume dan staffing drift. Kebijakan waiting/SLA, open/censored, salah routing vs rebalancing, eligible dan biaya penuh belum mempunyai satu protokol yang locked.

**Dampak potensial:** Optimasi waktu assignment dapat menyembunyikan kualitas atau backlog; hasil tidak kausal dan tidak dapat mengarahkan go/no-go.

**Owner dan prasyarat usulan:** PO/Ops + Data/QA + Finance. DEC-02/04; F-06, F-14.

**Bukti/tindakan penutupan:** Pilih dua metrik resolusi terpisah bila diperlukan, denominator & source event, tabel eligibility, sampling, pembanding matched atau randomized, indipenden label, censoring/uncertainty, baseline quality + threshold locked. Reconcile known event fixtures sebelum trial.

## F-11 · High · Traceability belum meliputi kontrol sampai bukti dan dependencies yang tepat

**Evidence:** A-RTM l.5–21; P12 SEC-01–11; P14 T-01–17; P15 S1–S6; P16 NX-009/010/017/019–023, l.39–42.

RTM dapat dipakai mengawali, namun hanya FR/NFR menjadi baris; tidak ada row per SEC dan evidensi belum ditulis. T-13 dipakai S1 walau mencakup flow penuh yang baru ada kemudian. NX-010 completion setelah NX-009 perlu commit audit minimum sejak mutasi pertama. NX-017 menunggu AI UI meski event baseline diperlukan awal.

**Dampak potensial:** Kriteria ‘all P0 passed’ bisa menyembunyikan backlog tidak case-ready, persyaratan ijin/retensi terlewat atau evidence palsu karena cutoff stage.

**Owner dan prasyarat usulan:** QA/Security + PO/Tech. DEC-02/04, F-05/F-07/F-10.

**Bukti/tindakan penutupan:** Trace per BR/FR/NFR/SEC → US/AC → T → NX → gate dan artefak; periksa semua ID valid, no orphan, draf status = belum diuji, pecah phase-specific acceptance dan tandai N/A hanya dengan alasan serta approval.

## F-12 · High · Target kinerja, cost cap dan operasional masih angka kandidat

**Evidence:** P04 NFR-03 l.39; P13 l.39–41; P14 T-14; P17 l.21–26; L §§5–6.

p95 read 500 ms/write 1 s pada 20 pengguna, 99,5%/RPO/RTO dan alert P17 berlabel kandidat, tanpa distribusi beban/ukuran data, retry, tier, duty/on-call dan biaya reviewer. Candidate coverage line bukan bukti risiko tertutup.

**Dampak potensial:** Angka ilustratif berisiko menjadi janji SLA, atau cost model membuat keputusan palsu. Tidak ada SLO/availability claim yang sah.

**Owner dan prasyarat usulan:** SRE/Tech + PO/Finance + QA. DEC-04; F-04/F-10.

**Bukti/tindakan penutupan:** Setujui load profile, p95/tail/error/backlog, window SLO, expense/queue caps, alert routing/cutoff, SRE duty, ukur staging sintetis dan pisahkan biaya setup/berulang. Kaitkan budget ± per cohort dan M08; angka yang belum sah tetap TBD.

## F-13 · High · Integrasi Telegram memerlukan kontrak izin, provenance dan operasi berumur

**Evidence:** P03 l.20–23; P05 US-04; P06 l.46; P08 l.38–42; P10 webhook/l.48,53; P12 SEC-05; P17 l.24; P18 l.18–23.

Opt-in command/allowlist dan durable ACK disiapkan sebagai rancangan. Belum ada scope/approval pemilik kanal dan peserta, lifecycle konfigurasi/rotasi/cabut, penanganan source provenance forward, receipt konflik dan missed-delivery reconciliation. Distingsi ignored vs denied perlu kontrak (T-04).

**Dampak potensial:** Risiko pemrosesan pesan bukan untuk tiket, status duplikat/hilang, atau notifikasi di luar izin; tidak ada bukti integrasi live dan tidak diaktifkan.

**Owner dan prasyarat usulan:** Privacy/Security + Ops + Integration Lead. DEC-03; F-07 memilih apakah perlu; F-16.

**Bukti/tindakan penutupan:** Hanya jika dipilih: scoped consent record, allowed event policy, sandbox sintetis misroute/duplicate/revoke/commit failure, penerimaan eksplisit source, logging minimal, dukung web fallback tanpa aktivitas atau webhook nyata untuk review ini.

## F-14 · High · Evaluasi AI dan persetujuan perubahan model belum siap menghasilkan bukti

**Evidence:** P11 §Output/Evaluation/Governance l.11–34; P04 l.27,43–54; P14 l.29–34; P18 l.13–21.

Schema abstain dan related rule IDs adalah awal baik. Candidate thresholds, kelompok evaluator, pemisahan case duplicates/data tuning, error severity, hasil perubahan model dan policy re-approval belum dibekukan; ‘accuracy on all eligible’ perlu nama/definisi agar abstention tidak disalahartikan.

**Dampak potensial:** Hasil sempit/bias dapat terlihat bagus, hallucinated reason dapat lolos dengan rule ID yang eksis tetapi tidak relevan. Merusak kepercayaan meski final assignment tetap manusia.

**Owner dan prasyarat usulan:** AI Lead + Ops independent labeler + QA. DEC-02/03/04; F-02/F-10.

**Bukti/tindakan penutupan:** Pre-register dataset/holdout, blind label, rule referent + relevance, exact-match vs coverage/utility, regression per class/version & budget/injection non-action fixtures. Reapprove material changes dan buktikan disable/resume aman; tidak menyebut uji sintetik sebagai efektivitas live.

## F-15 · High · Persetujuan rilis dan runtime/infra belum dapat diaudit

**Evidence:** P08 ADR-001–003 l.7–8,41–42; P13 §Workflow l.23–27; P17 §Environments/Release l.7–20; P18 §Release l.9–25.

Dokumen menyebut build once/promote dan role envir terpisah, namun tidak menunjuk approver bernama, attestation/provenance gate, pin artefak/DB compatibility bukti, environment access/runbook atau acceptance kontrak vendor/region. Nama milestone bukan tanda rilis.

**Dampak potensial:** Rilis bisa dipromosikan tanpa cek scope atau owner rollback; belum ada sistem, review tidak mengklaim deploy.

**Owner dan prasyarat usulan:** Tech/SRE + Security/Privacy + PO/QA. DEC-03/04/05; F-02/F-04/F-07/F-12.

**Bukti/tindakan penutupan:** ADR dan keputusan region/data/repo signed; setelah setup diotorisasi, bukti build digest/SBOM, provenance approval, gates synthetic/staging, no secret, rehearsal prior digest+schema, incident owner and promotion record. Tidak ada GA sebelum keberhasilan pilot plus bisnis/security approval.

## F-16 · High · Retry, replay & hasil transaksi tak pasti belum punya aturan kasus lengkap

**Evidence:** P04 NFR-02; P05 US-03/16; P08 l.38–40; P09 l.44–48; P10 l.46–50; A-OAS Idempotency-Key repeated l.21–27,175–181,262–268.

Scope/hashing/repeat dan 24 jam kandidat disebut, tapi ketentuan canonical payload, TTL vs lost response, replay setelah role berubah, receipt pemeriksaan tanpa mutasi, conflict ‘in-progress’, auth dan worker timeout/lease DB-commit belum eksplisit. Reuse tidak boleh muncul sebagai task baru tanpa keputusan sadar.

**Dampak potensial:** Duplicate atau data stale dapat terjadi setelah hasil tidak pasti; retry contract berpengaruh pada audit dan UX.

**Owner dan prasyarat usulan:** API/Backend + QA/Ops. DEC-02/04; F-03/F-08.

**Bukti/tindakan penutupan:** Definisikan rescope dan receipt bounded, retry/reconcile no leaked data, contoh sintetis response hilang pasca commit, idempotency expiry/revoke/concurrent, lease stale. Bukti satu mutation tiap intent valid; no blind retry/new key.

## F-17 · Medium · IA/UX berpotensi memperluas MVP dan menyisakan exception states

**Evidence:** P06 §Sitemap l.7–22,48–50; P07 §Layout/Decision Center; P04 persona; P10 route catalog; L §3.

Inbox, Decision Center, Overview, Tickets, My Tasks, and Reports dapat menduplikasi navigation/filter untuk satu queue. Route UI detail ditulis singkat sementara tenant routing wajib. Kebijakan draft saat switch/logout/error, approved partial evidence dan alert manual fallback perlu single screen behavior.

**Dampak potensial:** Onboarding dan effort meningkat; label AI/manual mungkin ambigu, data privat berisiko tersisa bila cache/draft salah, dinaikkan ke F-09 bila memengaruhi boundary.

**Owner dan prasyarat usulan:** UX + Ops/QA. DEC-02/05; F-07/F-08/F-09.

**Bukti/tindakan penutupan:** Prototype satu secure vertical slice, beri route canonical dan role/action states (401/403/404, stale, offline no mutation, expired invite, revoked, no AI); usability walkthrough pada peserta berizin dan synthetic race. Tunda visual polish/sitemap yang tidak perlu.

## F-18 · Medium · Kesiapan aksesibilitas belum dibuktikan pada alur inti

**Evidence:** P04 NFR-04; P07 l.19,45–46; P14 T-13; A-RTM l.19; P15 l.12,16; P16 NX-018.

Target keyboard, screen reader, zoom, contrast, responsif masuk draft; US-15 public entry saja tidak menutup flow privat dan tahap S1 tidak punya seluruh UI. Belum ada role/device/AT matrix dan hasil tes manual.

**Dampak potensial:** A11y dan ease-of-use tidak dapat diklaim; reviewer manual dapat terhambat. Blocker alur inti tetap menahan gate, bukan diringankan menjadi polish.

**Owner dan prasyarat usulan:** UX/A11y QA + Ops. DEC-02/04; F-11/F-17.

**Bukti/tindakan penutupan:** Pecah T-13 per fase; catat evidence real keyboard, AT, focus/error, zoom dan reflow pada private reporter/reviewer/PIC/lead workflows, tanpa claim sertifikasi; cek critical UX blockers sebelum trial.

## F-19 · Medium · Commercialization/GA masih hipotesis terpisah

**Evidence:** P02 §Peta/Monetisasi l.17–35; P03 BR-07; P18 l.15–25.

Peta vendor/alternatif berguna sebagai desk research yang dilaporkan, bukan verifikasi fitur saat ini atau bukti willingness-to-pay. Tidak ada wawancara buyer, COGS terukur, brand legal, SLA/support, pricing, NPS atau pasar yang dapat ditanggung.

**Dampak potensial:** Jika landing/GA dianggap outcome MVP, scope bias dan risiko klaim ROI/branding. PMF/market sizing tidak dapat disimpulkan.

**Owner dan prasyarat usulan:** PO/Finance/Legal. DEC-01/05; F-06/F-07.

**Bukti/tindakan penutupan:** Pisahkan keputusan pilot internal dari commercial track; hanya pertimbangkan GA setelah bukti buyer/alternatif, cost economics, trademark/domain/legal/terms, support dan security sign-off; jangan mengaktifkan public launch.

## F-20 · Low · Konvensi lintas file dan status dapat dibuat lebih jelas

**Evidence:** README §Decision register; P06 l.16,22; P10 l.7–10,49–53; P13 l.7–24; P15 l.8,25; P18 l.17.

Qualifier sumber berbeda, contoh UI dan API tidak selalu punya namespace yang sama, dan doc/software v0.1 bisa membingungkan meski sudah diperingatkan P18. Wording ‘canonical until PO approves change’ tidak berarti sudah ada approval.

**Dampak potensial:** Dapat menimbulkan salah referensi/delivery, tetapi bukan temuan keamanan. Tangani bersama baseline versioning F-05.

**Owner dan prasyarat usulan:** Product Docs + Tech. DEC-04; F-05.

**Bukti/tindakan penutupan:** Tambahkan glossary dan rule UI vs API path serta source manifest versioned; label drafts, illustrative targets, software labels, expected vs actual evidence; cek semua tautan dan ID di pack baru.

**Tata kelola:** setiap penutupan memerlukan versi dokumen atau bukti uji yang benar, tanggal, orang berwenang, status dan validasi independen. Security dapat menahan gate data/kontrol; PO tidak mengambil alih otorisasi Security/Privacy. Risiko tersisa yang diizinkan harus punya scope, fallback, expiry dan owner; tidak untuk kegagalan kontrol keras (F-01–F-04).
