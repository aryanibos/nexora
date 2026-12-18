# NEXORA · Independent Product Review

**Putusan: layak direview Product Owner dan menjalani discovery terpandu. Belum layak untuk mengunci arsitektur, memulai pembangunan, atau menjalankan pilot data riil.**

**Batas bukti.** [S] = hal tertulis pada `NEXORA_Product_Documentation_v0.1.docx` (8 halaman) atau brief pengguna tentang lingkup review; “tertulis” tidak berarti terverifikasi di lapangan atau disetujui. [P] = rekomendasi/requirement kandidat. [H] = hipotesis yang dapat dipatahkan. [O] = keputusan atau bukti yang belum tersedia. S hlm.1 menyebut respons informal positif dan scope belum disetujui; identitas PO/approver, hasil wawancara atau data perusahaan tidak disediakan. Kami mengevaluasi konsep sebagai produk mandiri; tak ada inspeksi sistem produksi, riset pasar eksternal, hasil tes, atau bukti adopsi.

## 1. Yang didukung sumber, dan yang belum

- [S] Konsep membedakan intake, triage, human review, execution, resolution dan measurement (S §02 hlm.3). Pemisahan saran AI dari kewenangan penugasan layak dipertahankan.
- [H] Informasi terfragmentasi, laporan tenggelam, duplikasi dan salah penugasan mungkin terjadi; satu percakapan Telegram hanya inspirasi, bukan temuan audit (hlm.1–2). Tidak diketahui volume, biaya masalah, kanal paling dominan, proses eskalasi, SLA, atau apakah ticketing yang ada sudah menyelesaikannya (hlm.2).
- [H] R&D, Infrastructure, IT Ops dan Security memiliki alur/risiko berbeda. Pilih satu queue dengan kesalahan routing yang bisa diamati, taksonomi cukup stabil, volume memadai dan owner bersedia mengukur. Queue advisory keamanan bukan default karena sensitivitas dan keahlian review dapat menghambat pilot.
- [P] Petakan current state dari sebuah laporan hingga closure maupun kegagalan: aktor, sistem, titik tunggu, rework, waktu triage/approval, reassign, manual fallback, data yang berpindah, dan handoff antar tim. Bandingkan observasi/wawancara per role dengan sampel yang disahkan dan data event bila tersedia. Bila hambatan dominan ada pada persetujuan kapasitas/pelaksanaan sesudah assignment, routing AI bukan intervensi utama.
- [P] Wedge yang dapat diuji: **triage yang dapat diaudit di atas workflow yang sah**, bukan klaim “platform intelligence” sejak hari pertama. Komparasi minimum: perbaikan SOP manual tanpa produk baru, aturan deterministik pada tool yang ada, AI assisted pada tool yang ada, dan NEXORA sempit. Bandingkan re-entry/duplikasi status, biaya migrasi dan pengelolaan dua sistem, kemudahan audit, alasan rekomendasi, fallback serta biaya operasional.
- [O] Bukti komersial tidak ada: tidak ada segmen pembeli/pemilik budget yang ditetapkan, willingness-to-pay, harga, biaya implementasi, procurement, kebutuhan residensi, kompetitor spesifik atau kontrak. [H] Nilai internal bisa nyata tanpa SaaS layak. PO perlu memilih hipotesis internal vs SaaS dan pengujian yang berbeda: owner manfaat dan biaya untuk internal; wawancara buyer/procurement serta pembanding alternatif/total cost untuk SaaS. Jangan jadikan pujian konsep sebagai sinyal Product-Market Fit.
- [P] Bila ada ITSM, tetapkan satu sumber kebenaran dan mekanisme handoff terlebih dahulu. Jangan mewajibkan migrasi; hindari dual write status dan data pelanggan. Jika workflow yang ada sudah mengukur jalur itu dan aturan ringan cukup, rekomendasinya bisa memilih alternatif tanpa NEXORA.

## 2. Tegangan scope dan perbaikan yang diusulkan

| Tegangan dari S | Efek bila dibiarkan | Rekomendasi independen |
|---|---|---|
| FR-02 mencampur intake manual dan Telegram sebagai P0 (§04 hlm.5), namun izin bot dan grup belum ada (§05 hlm.6). | Review privacy dan integrasi menahan pembuktian masalah; ingestion risk mendahului nilai. | FR-02 web manual P0; FR-10 Telegram P1 bersyarat. Jika sampel menunjukkan intervensi tanpa kanal utama tak representatif, revisi scope dan minta izin pilot; jangan diam-diam impor. |
| FR-09 menempatkan public website di P0 (§04 hlm.5), sedangkan trial satu queue (§06 hlm.7). | Waktu marketing dan onboarding luas membebani jalur eksperimen. | Pisahkan Sign In/akses kerja privat yang wajib dari situs publik (FR-09, P1). |
| Lintas tenant + manajemen platform diusulkan (§03–05), trial satu antrean (§06). | Terlalu dini membangun onboarding umum; sebaliknya satu tenant data riil tanpa tes isolasi tidak membuktikan kontrol. | Satu tenant pilot, dua tenant sintetis untuk verifikasi isolasi. Hanya provisioning dan role minimal; platform admin tidak boleh mengakses data rutin. |
| Human review dan resolusi disebut, tetapi kewenangan, konflik, dan sumber status belum disahkan (§02–05). | Assignment ganda, approval stale, tumpang tindih PIC/reviewer, audit tidak dapat direkonsiliasi. | State machine, versioning, izin objek dan matriks role × tindakan; pisahkan keputusan dan saran; sumber kebenaran tunggal. |
| S menyandingkan cepat, akurat, koreksi rendah dan fallback (§06). | Acceptance bisa disalahartikan sebagai akurasi; menahan semua saran membuat selective accuracy terlihat baik; kelompok tak setara membuat perbaikan palsu. | Independen label, lihat accuracy bersama coverage dan reassign, ukur cohort comparable, jangan ganti threshold setelah melihat hasil. |
| P2 SSO, tetapi semua data privat dan target enterprise (§03–05). | Metode identitas yang diwajibkan perusahaan mungkin menjadi penghambat, bukan fitur nice-to-have. | Metode autentikasi pilot sebagai decision gate Security; kebutuhan IdP sungguhan memicu revisi scope atau pemilihan lingkungan yang sah. |
| Banyak modul dalam visi, tetapi target bisnis dan data belum ada (§05–07). | Fokus hilang, biaya/kebijakan data salah asumsi; “layak” sulit dinilai. | Tunda CVE/asset/SOP analytics; ukur operasi dan pembanding terlebih dahulu. Jadikan data life-cycle, fallback, audit dan kill switch bagian P0. |

## 3. Perspektif fungsional dan kelayakan

| Perspektif | Temuan / bukti sebelum maju |
|---|---|
| Product / Business Analyst | Outcome harus berangkat dari masalah pada antrean tertentu. Petakan workflow/as-is, pemilik, baseline, dan opsi tanpa produk. Catat kasus yang membantah hipotesis. |
| UX | Pelapor tidak perlu tahu organisasi internal; reviewer perlu bukti, queue yang sah, dan pilihan “manual” setara; PIC perlu status dan alasan tunggu yang jelas. Uji keyboard, error/fallback, konflik versi, permission dan beban waktu reviewer. |
| Arsitektur / solusi enterprise | Rancang batas sistem dan source of truth sebelum stack. Pisahkan otorisasi objek, manusia yang menyetujui, audit/event, dan AI tidak berwenang. Tentukan boundary data untuk tenant, job, cache, search, export, logs dan recovery. Kajian alternatif boleh dilakukan setelah mandat discovery; arsitektur final tidak. |
| Security / Privacy | RBAC UI saja tidak memadai. Rancang least privilege dan cek pada data access paths, enkripsi, penanganan secrets, pemulihan terisolasi dan kebijakan data/vendor. Jangan memasukkan teks sensitif atau akses alat ke AI. Channel authorization, retention/residency dan incident owner TBD. |
| AI | Model menghasilkan struktur yang divalidasi aplikasi (kategori/queue dari allowlist, alasan dengan referensi), abstain jika ambiguity, stale guide atau hasil tidak valid. Jangan menggunakan raw confidence tanpa kalibrasi, reasoning privat, autonomous tools atau teks tiket sebagai instruksi. Bandingkan aturan deterministik dan manual; audit kualitas dan biaya per versi. |
| QA | Uji per role/tenant, concurrency, idempotency, jalur koneksi/AI gagal dan rollback/revokasi, “tidak ada efek” pada tindakan tanpa izin, dan acuan data sintetis; trace setiap AC sebelum approval. |
| SRE | Volume dan variasi belum diketahui. Definisikan profil beban, kuota/alert, backup/restore, RPO/RTO & siapa on-call. Uji degradasi manual dan recovery sebelum menyentuh data riil. |
| Strategi SaaS | Wedge yang dapat dipertahankan harus menang terhadap alur eksisting dan alternatif lebih sederhana. Harga, margin, SSO/procurement, biaya pilot, waktu onboarding dan market demand belum terbukti; tidak layak menyimpulkan monetisasi. |

## 4. Tahapan dan keputusan

**Sekarang:** minta PO mengizinkan discovery, memilih queue/sponsor dan pemilik kontrol, menetapkan calon sumber bukti, dan menegaskan scope web-first. **Sesudah:** bandingkan baseline, pilih intervensi/alternatif; bila terbukti cukup, masuk kajian arsitektur terbatas dan siapkan gate uji sintetis; lanjut shadow/pilot hanya setelah tanda tangan pemilik kontrol. Pertahankan manusia yang memegang otorisasi dan jalur manual, terutama saat AI gagal.

**Material yang belum diterima:** riset pengguna/wawancara, current-state/process map atau SOP, inventaris sistem/kontrak dan pola volume, dataset event/handoff yang diizinkan, kebijakan role, evidence sensitif, tata kelola legal/hosting, budget/kapasitas, target/threshold dengan sign-off, owner yang dinamai, bukti komersial, serta empat visual rujukan dan percakapan yang disebut S hlm.1 tetapi tidak dilampirkan. Contoh advisory bukan bukti audit. Ketiadaan bukti tidak membuktikan produk gagal; ketiadaan tersebut membatasi keputusan.

Lanjutan: [Executive summary](EXECUTIVE_SUMMARY.md) · [Gap analysis](GAP_ANALYSIS.md) · [PRD](MASTER_PRD_v0.1.md) · [MVP](MVP_SCOPE.md) · [Matriks](REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Risiko](RISK_REGISTER.md) · [Pertanyaan PO](OPEN_QUESTIONS_FOR_PRODUCT_OWNER.md) · [Protokol pilot](PILOT_AND_SUCCESS_METRICS.md).
