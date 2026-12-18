# Grooming P0A | Keputusan untuk PO dan BA

> **Status:** Draf pembahasan. Tidak ada keputusan baru dari pemindahan dokumen.

> **Pembaruan 18 Desember 2026:** sisa Q-04/Q-05/Q-06/Q-08 bergerak lewat [keputusan pondasi uji lokal](2026-12-18-p0a-local-foundation-decisions.md), [draft perilaku intake](2026-12-18-p0a-intake-behavior-draft.md), [matriks respons intake](2026-12-18-p0a-intake-response-matrix.md), dan [paket review TL-S1-01](../task-breakdown/tl-s1-01-p0a-review.md). Isi di bawah mempertahankan status saat grooming 17 Des; status terkini ada di [register pertanyaan terbuka](open-questions.md).

## 2. Sumber dan aturan penggunaan

| Sumber | Dipakai untuk |
| --- | --- |
| [NEXORA_BA_UserStory_AC_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx) | Otoritas skenario untuk grooming: `User Story`, `Acceptance Criteria`, `Kriteria PRD`, `BA Approval!B5 = Draft`. Fase di baris AC menjadi filter, bukan judul story atau fase parent. |
| [NEXORA_UAT_P0A_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_UAT_P0A_v0.2.xlsx) | `Test Case P0A` dan `Hasil Uji`; 89 pasangan BA↔UAT cocok: 39 UAT Bisnis, 28 UAT + QA, 22 QA Teknis. Seluruh 89 berstatus **Belum diuji**. |
| [Master PRD 04](../business/prd.md), [RTM](../qa/requirements-traceability.md) | Cek lifecycle, namespace `NXAC-*`, hipotesis dan gate; bukan bukti persetujuan. `NX-*` tetap ID backlog induk, bukan kartu baru. |
| [API 10](../api-specs/01-conventions.md), [OpenAPI usulan](../api-specs/openapi-p0.yaml), [Security 12](../technical-specs/07-security.md) | Kontrak status/error/receipt, role/scope dan batas pertahanan. Ketidaksesuaian dibawa ke BA/PO dan Tech/Security, bukan diselesaikan diam-diam. |
| [QA 14](../qa/strategy.md), [Roadmap 15](../task-breakdown/roadmap.md), [Backlog 16](../task-breakdown/backlog.md), [Deployment 17](../deployment-plan/01-environments-operations.md), [Release 18](../deployment-plan/02-release-gates-rollback.md) | Cek dependensi G2/G3, pemisahan lane FE/BE, serta bukti yang diperlukan. Rencana deploy tetap di dokumen 17/18. |

**Metode:** Snowfluke `grooming` mode handoff BA/PO (*blast*, pertanyaan dikelompokkan INVEST), `us-ac-formatter` untuk menjaga ID dan menulis revisi sebagai Given/When/Then, `task-breakdown` untuk pemisahan FE/BE dan kartu integrasi eksplisit. Ini usulan grooming dalam satu file, bukan board engineering resmi. Kapasitas, nama pemilik, tanggal, teknologi dan estimasi belum disetujui. Risiko dan alternatif dicatat; tidak ada patch pada BA, PRD, RTM atau workbook UAT.

## 4. Pertanyaan dan rekomendasi untuk PO/BA (INVEST)

Q-02, Q-01, bagian penugasan Q-06 dan verifikasi Q-03 sudah diputuskan untuk desain uji sintetis saja. John juga menyetujui arah Return Q-09, cek receipt sebelum kirim ulang Q-04, serta teks sintetis dan grant terpisah Q-05/Q-06. Rincian yang tidak tercakup masih **TERBUKA**. Lihat [paket rekomendasi dan batas persetujuan](2026-12-17-p0a-recommendations-for-review.md).

### I | Independent

- **Q-02 · Sumber status dan penugasan untuk satu antrean.** [Diputuskan untuk uji sintetis](2026-12-17-q02-p0a-source-of-truth.md): NEXORA menyimpan status dan penugasan resmi untuk satu antrean uji P0A. ITSM tetap sumber operasional nyata, tanpa integrasi, sinkronisasi, penulisan ganda, atau pilot live. `TL-S1-01` tetap terbuka karena role, kontrak dan persetujuan formal belum ditutup.
- **Q-06 · Siapa boleh menerima/tarik akses, memilih PIC, dan melihat data per antrean?** [Bagian penugasan](2026-12-17-q06-p0a-manual-assignment.md): User dengan izin penugasan dalam antrean yang sama dapat memilih PIC yang layak, setelah triase. Bila tidak ada PIC yang layak, pertahankan tiket tanpa PIC di `Manual Triage` dan minta tinjauan Team Lead tanpa pelimpahan akses. **Masih terbuka:** matriks aktor–tenant–objek–aksi lengkap, undangan/provisioning, MFA peran istimewa, serta SLA/pemicu pengosongan tampilan privat setelah pencabutan akses. Admin konfigurasi tidak otomatis membaca tiket; operator metadata saja; jalur darurat nonaktif. Persetujuan Ops/Security/PO dan implementasi tetap tertahan. Acuan AC-01.01, AC-01.07, AC-02.04, AC-02.07, AC-02.08, AC-09.05, AC-14.04, AC-18.03, AC-18.04.
- **Q-08 · Keputusan teknis apa yang harus dikunci sebelum FE dan BE berjalan paralel?** Rekomendasi Tech/Security/QA: setujui kontrak bertipe dengan state/role, error, version dan receipt; review pilihan stack FE/BE secara terpisah, identity provider, penyimpanan/isolasi, lingkungan sintetis, model migrasi serta pemulihan dengan ADR. Pilihan lain diterima bila menghasilkan isolasi dan bukti setara. Jangan adopsi template skill sebagai arsitektur proyek. **Dampak:** scaffold dan integrasi nyata ditahan. Acuan PRD G2, API 10, SEC-01/02/08.

### N | Negotiable

- **Q-01 · Pemicu triase P0A tanpa AI.** [Keputusan owner untuk uji sintetis](2026-12-17-q01-p0a-manual-triage.md): receipt awal mencatat New. Petugas yang berwenang memilih Mulai triase untuk memindahkan New menjadi Manual Triage tanpa PIC; penugasan perlu izin tersendiri. Rincian grant dan [AC baru yang diusulkan](../business/proposed-acceptance-criteria/p0a-manual-triage.md) masih harus ditinjau. Tidak memakai AC P0B sebagai bukti P0A.
- **Q-03 · Bolehkah Team Lead memverifikasi tiket yang ia kerjakan sebagai PIC?** [Diputuskan untuk desain uji](2026-12-17-q03-p0a-team-lead-verification.md): boleh, sepanjang orang itu punya izin verifikasi yang aktif pada antrean tiket dan state, versi serta bukti sah. `AC-11.07` tetap menolak PIC-only; `AC-11.10` menjaga audit aktor dan dasar izin pada keputusan rangkap. Tidak perlu validator kedua dalam kasus ini. Persetujuan produk dan review policy produksi tidak tercakup.
- **Q-09 · Saat lead mengembalikan hasil, bukti dan akses apa dipertahankan?** [Desain sintetis dipilih](2026-12-17-q09-p0a-return.md): alasan wajib; PIC yang masih sah tetap ditugaskan dan tiket kembali ke `In Progress`. Jika PIC tak lagi sah, tiket ke `Manual Triage` tanpa PIC aktif; tidak ada reassign otomatis. Riwayat, receipt dan waktu awal tetap. Pemetaan kontrak dan review formal tetap terbuka.

### V | Valuable

- **Q-07 · Bukti apa yang cukup untuk PO menerima demo internal?** Rekomendasi PO/Ops/QA: jalankan jalur positif dan kegagalan minimum di §1 dengan bukti committed, termasuk hak lintas A/B, PIC-only, dan outcome tak pasti. Untuk G3, bawa ringkasan event agregat tanpa raw export dan batas kapasitas/safety yang telah disahkan. Jika hanya presentasi UI, tandai review prototipe dan jangan catat AC sebagai Lulus. Tidak menetapkan target kinerja/ROI dari fixture. **Dampak:** verifikasi `TL-S1-02` dan kesiapan G3 tertahan. Acuan FR-07/08, QA T-11/T-12/T-13, Release G3.

### E | Estimable

- **Q-04 · Berapa lama hasil kirim aman dicek ulang, dan siapa menangani hasil yang belum pasti setelah batas itu?** [Desain sintetis dipilih](2026-12-17-q04-p0a-receipt-first.md): cek receipt intent yang sama dengan izin terkini sebelum kirim ulang; commit terkonfirmasi berarti tidak perlu replay. Tidak ada kunci baru otomatis. Masih perlu keputusan PO/Ops/Tech/Privacy untuk jendela, retensi, expiry/failure policy dan pemilik rekonsiliasi, sebelum kontrak dinyatakan siap. Acuan AC-03.07, AC-20.01–.07.
- **Q-05 · Berapa batas field, bentuk bukti dan kelas data yang diizinkan?** [Desain sintetis dipilih](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md): hanya teks sintetis, judul/deskripsi dan prioritas opsional sesuai BA. Tanpa lampiran, secret dan fetch URL. Batas panjang, kategori prioritas, format rujukan, retensi/penghapusan dan kebijakan penolakan masih perlu persetujuan PO/Ops/Privacy. Acuan AC-03.02/.03/.08, AC-10.05/.06/.08, AC-14.08 dan SEC-06/09.
- **Q-10 · Peran mana yang benar-benar tersedia dan siapa pemilik pemulihan?** Rekomendasi Tech Lead/PO: isi pemilik FE, BE, QA, Security/Privacy, Ops/SRE, serta validator cadangan sebelum memberi estimasi; tetapkan volume sintetis, batas retry/load, RTO/RPO dan kriteria berhenti bersama pemilik. Jika kapasitas kurang, tarik bagian pertama dengan bukti yang jelas dan tinjau ulang target demo, bukan menyingkirkan kontrol. **Dampak:** sprint commitment dan klaim `AC-13.06`/`AC-14.06` belum sah.

### S | Small

- **Q-11 · Apakah desain satu antrean boleh memakai katalog versi sintetis sebelum editor lengkap?** Rekomendasi PO/Ops: gunakan fixture versi yang sudah direview dan tunjukkan pembatas pair/PIC sekarang; editor publish, histori dan administrasi lengkap mengikuti kartu G3. Alternatif editor pada irisan pertama mengurangi langkah manual tetapi memajukan versi/config conflict dan tes akses admin. Jika edit mandiri wajib, ubah garis potong secara eksplisit. **Dampak:** jalur intake/assignment atau penambahan ruang lingkup. Acuan AC-05.01 sampai AC-05.04, AC-09.02, AC-09.03 dan NX-007.
- **Q-12 · Fitur P0A apa yang harus masuk demo pertama di luar alur close/return?** Rekomendasi PO: jalankan satu irisan lengkap dan letakkan Waiting/Resume, reassign, reopen/cancel, proyeksi audit penuh dan ringkasan setelahnya. Jika satu di antaranya wajib untuk skenario operasi awal, tarik pasangan FE+BE dan QA yang relevan, lalu re-evaluasi kapasitas. Jangan menggunakan deferral untuk mencabut gate G3. **Dampak:** prioritas backlog dan ekspektasi demo.

### T | Testable

- **Q-13 · Bagaimana QA membedakan “belum terkonfirmasi” dari “tidak commit”, dan kapan harus menahan demo?** Rekomendasi QA/Security: catat bukti before/after untuk tiket/event/audit/receipt, lakukan uji gagal yang disetujui di data sintetis, dan pahami 404 lookup tak memastikan rollback. Tahan alur jika core auth, penyimpanan atau audit gagal; tidak aktifkan mode manual yang melewati guard. Bila rollback dan retensi belum terbukti, jangan buka G3. **Dampak:** AC-03.06, AC-07.04, AC-07.06, AC-14.03, AC-14.09 dan AC-20.02 belum bisa dinyatakan lulus.
- **Q-14 · Apa oracle aksesibilitas, penolakan dan konflik yang ditandatangani?** Rekomendasi BA/QA/UX: tetapkan browser/device/AT yang disetujui dan cek label, fokus, error, keyboard serta state baca yang nyata; map denial, stale dan revoked pada kontrak tanpa melaporkan isi privat. [COPY-TBD Q-14] BA menulis string yang membedakan “hasil belum diketahui”, “izin berubah”, dan “muat ulang untuk memutus ulang”. Bukan sekadar tombol tersembunyi atau screenshot. **Dampak:** acceptance e2e UI dan akses belum siap. Acuan AC-03.09, AC-07.05, AC-16.01, AC-18.04.

## 5. Perubahan AC yang diusulkan, belum diterapkan

Gherkin berikut bahan rapat. Label `P-` adalah usulan penyempurnaan, **bukan ID AC baru**. BA mencatat hasil keputusan, memberi ID bila dibutuhkan, memperbarui trace/UAT secara eksplisit dan mempertahankan nomor yang sudah ada.

### P-01 (Rujukan grooming lama, bukan ID BA)

Cakupan positif dan penolakannya kini ada di [PROPOSED-AC-P0A-Q01](../business/proposed-acceptance-criteria/p0a-manual-triage.md), satu usulan untuk review BA. AC-07.01/AC-07.03 tetap P0B, dan workbook BA/UAT belum diubah.

### P-02 (Verifikasi Q-03 dan cabang Return Q-09)

Untuk verifikasi, [skenario Q-03](../business/proposed-acceptance-criteria/p0a-team-lead-verification.md) mengikuti pilihan akun rangkap yang berizin (AC-11.01/.07/.10), bukan keharusan memakai validator kedua.

Untuk Return, [Q-09](2026-12-17-q09-p0a-return.md) dipilih untuk desain sintetis (AC-11.02/.03). Rancang dua fixture: PIC masih sah → `In Progress` dengan PIC sama; PIC tak lagi sah → `Manual Triage` tanpa PIC aktif. Pada keduanya, first_resolved_at dan first_assigned_at tidak ditimpa.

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

## 8. Penutupan grooming

Bawa sisa Q-06, detail Q-04/Q-05 dan kontrak Q-08 ke PO/BA/Tech/Security. BA meninjau skenario kandidat, termasuk [Return, receipt dan data/grant](../business/proposed-acceptance-criteria/p0a-return-receipt-data.md), sebelum ada perubahan pada workbook. Pemilik produk memutus garis potong, lalu Tech Lead mengikat pemilik, dependensi, estimasi dan rencana pembuktian. Tidak ada perubahan persetujuan formal, kode, lingkungan atau status tes.

Sidik jari sumber:

- BA v0.2 SHA-256: `1b7f7b10780eabfe2f106e4ffab008097b394015a4caec7574d8148520d161ab`.
- UAT P0A v0.2 SHA-256: `a0d0be612274770021324b9b722baa5ecf65bcf8e511896614a398f1981ade0b`.
- PRD usulan rev 0.2 SHA-256: `9d46ef3d111304ffd2dabd9d033465faaddb921b0496452418535c238fd03c09`.
- RTM rev 0.2 SHA-256: `d653cbe8e4acb07716437c1dc7aa93ce2e518bfe3beea38598f7b568ac9c58d2`.

[Lihat scope dan kartu Sprint 01](../task-breakdown/sprint-1.md) · [Pemetaan UAT](../qa/p0a-traceability.md).
