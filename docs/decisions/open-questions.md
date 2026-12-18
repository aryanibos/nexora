# Pertanyaan terbuka | Register Q P0A

> **Status:** register turunan untuk review; bukan keputusan dan bukan persetujuan gate. Nomor `Q-NN` mengikuti [grooming 17 Desember 2026](2026-12-17-grooming-p0a.md) dan tidak diubah.

Register ini merangkum sisa pertanyaan yang belum ditutup setelah keputusan 17–19 Desember 2026. Jawaban yang sudah ada tetap tinggal di file keputusan bertanggal; jangan menyalin ulang keputusannya ke sini.

| ID | Sisa yang belum ditutup | Status | Pemilik fungsi | Penahan | Sumber |
| --- | --- | --- | --- | --- | --- |
| Q-01 | Rincian grant triase dan review BA atas AC usulan manual triage | Sebagian | BA/QA, PO/Ops | Review AC dan matriks akses | [Q-01](2026-12-17-q01-p0a-manual-triage.md) |
| Q-02 | SoR satu antrean sintetis disahkan John; ITSM tetap untuk tiket nyata | Diputuskan untuk scope produk | PO/Ops | Bukan penutupan G2 | [Batas sintetis](2026-12-19-p0a-demo-scope-and-input.md) |
| Q-03 | Review BA atas skenario Q-03 dan pemetaan kontrak | Sebagian | BA/QA, Tech | Kontrak dan bukti uji | [Q-03](2026-12-17-q03-p0a-team-lead-verification.md) |
| Q-04 | Pemetaan teknis 410/429, kode khusus 503, pemulihan pengenal setelah login ulang, mekanisme purge dan bukti bahwa tiket lama tidak terbentuk | Sebagian | Tech/QA, Privacy, PO/Ops | Kontrak Q-08 dan bukti runtime | [Q-04](2026-12-17-q04-p0a-receipt-first.md), [keputusan 19 Des](2026-12-19-p0a-intake-replay-and-recovery.md) |
| Q-05 | Batas input, spasi, prioritas opsional dan tanpa lampiran dipilih. Masih terbuka: definisi karakter Unicode, enum prioritas, batas bukti teks PIC, kelas data dan mekanisme retensi | Sebagian | PO/Ops/Privacy, BA | Skema validasi dan kontrak | [Aturan input](2026-12-19-p0a-demo-scope-and-input.md) · [Q-05/Q-06](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md) |
| Q-06 | Matriks aktor-tenant-objek-aksi lengkap, provisioning/undangan, MFA peran istimewa, pencabutan akses, SLA pengosongan tampilan | Sebagian | PO/Ops/Security | Review Security dan kontrak | [Q-06](2026-12-17-q06-p0a-manual-assignment.md) |
| Q-07 | Bukti minimum untuk demo disepakati; QA/Ops menyiapkan dan menilai bukti aktual | Diputuskan untuk batas demo | PO/Ops/QA | `TL-S1-02` | [Bukti demo](2026-12-19-p0a-demo-scope-and-input.md) |
| Q-08 | Bentuk JSON final varian receipt intake pada GET, skema `field_errors` 400 khusus intake, prioritas 401/403/404, bentuk dan contoh untuk replay/expiry/hasil belum pasti, nama field/kode error; OpenAPI belum diubah | Sebagian (dalam review) | FE/BE, Tech/QA, Security, BA/PO | `TL-S1-01`; belum boleh mulai coding | [Delta kontrak](../task-breakdown/tl-s1-01-p0a-intake-contract-delta.md), [paket review](../task-breakdown/tl-s1-01-p0a-review.md) |
| Q-09 | Penyelarasan BA atas dua cabang Return dan pemetaan UI/kontrak | Sebagian | BA/QA, Tech | Kontrak dan bukti uji | [Q-09](2026-12-17-q09-p0a-return.md) |
| Q-10 | Ketersediaan peran/owner, batas load/retry, RTO/RPO, kriteria berhenti, profil kapasitas | Terbuka | Tech Lead/PO/SRE | `TL-S1-03` dan G3 | [Grooming](2026-12-17-grooming-p0a.md), [rencana bukti kontrol](../task-breakdown/tl-s1-03-p0a-control-evidence-plan.md) |
| Q-11 | Katalog sintetis berversi; editor panduan menyusul | Diputuskan untuk demo pertama | PO/Ops | Catalog read dan fixture layak | [Garis potong demo](2026-12-19-p0a-demo-scope-and-input.md) |
| Q-12 | Reassign, reopen/cancel, dan laporan/audit lengkap menyusul | Diputuskan untuk demo pertama | PO | Audit mutasi tetap wajib sejak awal | [Garis potong demo](2026-12-19-p0a-demo-scope-and-input.md) |
| Q-13 | Oracle QA untuk membedakan "belum terkonfirmasi" dan "tidak commit"; kapan demo ditahan | Terbuka | QA/Security | Bukti runtime | [Grooming](2026-12-17-grooming-p0a.md) |
| Q-14 | Oracle aksesibilitas, penolakan, konflik; copy pembeda "hasil belum diketahui", "izin berubah", "muat ulang untuk memutus ulang" (`[COPY-TBD Q-14]`) | Terbuka | BA/QA/UX | `FE-S1-01` dan acceptance e2e | [Grooming](2026-12-17-grooming-p0a.md) |

## Keputusan terbuka lain yang belum bernomor Q

Diambil dari [keputusan pondasi uji lokal](2026-12-18-p0a-local-foundation-decisions.md) dan [status Sprint 1](../task-breakdown/status.md); belum ada nomor Q untuk butir-butir ini.

| Butir | Status |
| --- | --- |
| Produk/provider OIDC lokal, umur sesi dan penyimpanan sesi/undangan | Terbuka; pemilik Security/Ops + Tech |
| Skema dan migrasi PostgreSQL lokal, pembuktian isolasi workspace A/B | Terbuka; pemilik BE + Security/QA |
| Mekanisme pembersihan/retensi 7 hari dan reset basis data uji | Terbuka; pemilik Privacy/SRE/QA |
| Hosting Git, CI, database dan IdP produksi, deployment, opsi produksi | Terbuka; bukan bagian Sprint 1 |
| Persetujuan formal G1/G2/G3 dan penutupan `TL-S1-01` | Terbuka; pemilik PO/Ops, Tech/Security, QA |

## Nilai TBD polos di dokumen sumber

Dokumen sumber rev 0.2 masih memuat kata `TBD` tanpa tag. Nilai ini tidak diberi `[ASSUMED Q-NN]` secara sepihak karena pemetaan pemiliknya belum diputuskan; jadikan bahan grooming/gate berikutnya.

| Lokasi | Isi | Calon pemetaan (bukan keputusan) |
| --- | --- | --- |
| [PRD M01](../business/prd.md), [Strategi QA M01](../qa/strategy.md) | Threshold triage elapsed dari baseline | Q-07 / Q-10 |
| [PRD M11](../business/prd.md), [Strategi QA M11](../qa/strategy.md) | SLO/RPO/RTO sampai scope disetujui | Q-10 |
| [PRD M12](../business/prd.md), [Strategi QA M12](../qa/strategy.md) | Sampel/kualitas minimum P0V | Belum ada Q; gate G5 |
| [PRD M13](../business/prd.md), [Strategi QA M13](../qa/strategy.md) | Threshold kualitas/guardrail AI | Belum ada Q; gate G4 |
| [Roadmap](../task-breakdown/roadmap.md) | Timeline dan headcount | Q-10 |
| [Security 07](../technical-specs/07-security.md) | Role/policy, tenant/residency, owner, hasil uji | Q-06 / Q-10 |
| [AI governance 13](../technical-specs/13-ai-governance.md) | Threshold rollout AI | Belum ada Q; gate G4 |

## Aturan tag

- `[ASSUMED Q-NN]`: asumsi teknis/struktural sementara; wajib menunjuk pertanyaan bernomor di register ini atau file keputusan.
- `[COPY-TBD Q-NN]`: hanya untuk copy yang belum diputuskan, bukan perilaku.
- Tag yang pertanyaannya sudah dijawab diganti tautan ke file keputusan; file lama tidak dihapus.

[Indeks keputusan](_index.md) · [Status kartu](../task-breakdown/status.md)
