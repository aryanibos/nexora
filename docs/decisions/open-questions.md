# Pertanyaan terbuka | Register Q P0A

> **Status:** register turunan untuk review; bukan keputusan dan bukan persetujuan gate. Nomor `Q-NN` mengikuti [grooming 17 Desember 2026](2026-12-17-grooming-p0a.md) dan tidak diubah.

Register ini merangkum sisa pertanyaan yang belum ditutup setelah keputusan 17–18 Desember 2026. Jawaban yang sudah ada tetap tinggal di file keputusan bertanggal; jangan menyalin ulang keputusannya ke sini.

| ID | Sisa yang belum ditutup | Status | Pemilik fungsi | Penahan | Sumber |
| --- | --- | --- | --- | --- | --- |
| Q-01 | Rincian grant triase dan review BA atas AC usulan manual triage | Sebagian | BA/QA, PO/Ops | Review AC dan matriks akses | [Q-01](2026-12-17-q01-p0a-manual-triage.md) |
| Q-02 | Tidak ada sisa desain; formalisasi SoR saat G2 | Terjawab untuk desain uji | PO/Ops | Persetujuan G2 | [Q-02](2026-12-17-q02-p0a-source-of-truth.md) |
| Q-03 | Review BA atas skenario Q-03 dan pemetaan kontrak | Sebagian | BA/QA, Tech | Kontrak dan bukti uji | [Q-03](2026-12-17-q03-p0a-team-lead-verification.md) |
| Q-04 | Bentuk final respons setelah jendela 24 jam, waktu awal jendela, status replay POST, pemetaan 410/429/503, cara memulihkan pengenal kiriman setelah login ulang, mekanisme purge | Sebagian | Tech/QA, Privacy, PO/Ops | Kontrak Q-08 dan bukti runtime | [Q-04](2026-12-17-q04-p0a-receipt-first.md), [matriks respons](2026-12-18-p0a-intake-response-matrix.md) |
| Q-05 | Cara menghitung batas 120/2.000 karakter (trim, multibyte), batas bukti teks, enum prioritas, kelas data lain, mekanisme retensi/penghapusan; batas uji lokal perlu selaras BA | Sebagian | PO/Ops/Privacy, BA | Skema validasi dan kontrak | [Q-05/Q-06](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md), [keputusan lokal](2026-12-18-p0a-local-foundation-decisions.md) |
| Q-06 | Matriks aktor-tenant-objek-aksi lengkap, provisioning/undangan, MFA peran istimewa, pencabutan akses, SLA pengosongan tampilan | Sebagian | PO/Ops/Security | Review Security dan kontrak | [Q-06](2026-12-17-q06-p0a-manual-assignment.md) |
| Q-07 | Bukti apa yang cukup untuk PO menerima demo internal | Terbuka | PO/Ops/QA | `TL-S1-02` | [Grooming](2026-12-17-grooming-p0a.md) |
| Q-08 | Bentuk JSON final varian receipt intake pada GET, skema `field_errors` 400 khusus intake, prioritas 401/403/404, semantik replay, awal waktu jendela 24 jam, nama field/kode error; OpenAPI belum diubah | Sebagian (dalam review) | FE/BE, Tech/QA, Security, BA/PO | `TL-S1-01`; belum boleh mulai coding | [Delta kontrak](../task-breakdown/tl-s1-01-p0a-intake-contract-delta.md), [paket review](../task-breakdown/tl-s1-01-p0a-review.md) |
| Q-09 | Penyelarasan BA atas dua cabang Return dan pemetaan UI/kontrak | Sebagian | BA/QA, Tech | Kontrak dan bukti uji | [Q-09](2026-12-17-q09-p0a-return.md) |
| Q-10 | Ketersediaan peran/owner, batas load/retry, RTO/RPO, kriteria berhenti, profil kapasitas | Terbuka | Tech Lead/PO/SRE | `TL-S1-03` dan G3 | [Grooming](2026-12-17-grooming-p0a.md), [rencana bukti kontrol](../task-breakdown/tl-s1-03-p0a-control-evidence-plan.md) |
| Q-11 | Katalog fixture versi sintetis vs editor panduan pada irisan pertama | Terbuka | PO/Ops | Garis potong sprint | [Grooming](2026-12-17-grooming-p0a.md) |
| Q-12 | Fitur P0A di luar alur close/return untuk demo pertama | Terbuka | PO | Prioritas backlog | [Grooming](2026-12-17-grooming-p0a.md) |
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
