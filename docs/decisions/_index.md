# Decisions | Catatan keputusan dan agenda

> **Status:** ADR lokal terpisah dari pertanyaan bisnis yang belum diputus. Setiap keputusan dicatat satu file bertanggal; file yang digantikan tidak dihapus.

Format catatan: tanggal, pemutus, keputusan, alasan, alternatif yang ditolak, status (`Aktif`, `Sebagian`, `Digantikan`, `Usulan`). Sisa pertanyaan yang belum ditutup ada di [register pertanyaan terbuka](open-questions.md).

| Tanggal | Catatan | Status |
| --- | --- | --- |
| 2026-12-19 | [Batas produk, demo dan input P0A](2026-12-19-p0a-demo-scope-and-input.md) | John menyetujui batas sintetis, katalog, bukti minimum dan aturan input; G2 belum ditutup. |
| 2026-12-19 | [Replay, waktu, dan pemulihan intake](2026-12-19-p0a-intake-replay-and-recovery.md) | Empat pilihan perilaku disepakati untuk P0A sintetis; OpenAPI dan G2 masih terbuka. |
| 2026-12-18 | [Desain pondasi uji lokal P0A](2026-12-18-p0a-local-foundation-decisions.md) | PostgreSQL lokal, OIDC lokal, sesi server, undangan privat, receipt 24 jam dan retensi 7 hari dipilih untuk uji lokal; belum diimplementasikan. |
| 2026-12-18 | [Draft perilaku intake dan receipt](2026-12-18-p0a-intake-behavior-draft.md) | Perilaku layar intake/receipt untuk uji lokal. Sebagian: bentuk kontrak dan pemulihan sesi masih terbuka. |
| 2026-12-18 | [Matriks respons intake dan review OpenAPI](2026-12-18-p0a-intake-response-matrix.md) | Pilihan 201/200/400/401/403/404/409 untuk `createTicket` dan `getMutationReceipt`; OpenAPI belum diubah. Sebagian: skema final dalam review. |
| 2026-12-17 | [ADR-0001 · React/Vite + Fastify](2026-12-17-adr-0001-local-foundation-stack.md) | Diterima untuk pondasi lokal saja. |
| 2026-12-17 | [Q-02 · Sumber resmi tiket uji P0A](2026-12-17-q02-p0a-source-of-truth.md) | NEXORA untuk satu antrean sintetis; ITSM operasional tidak berubah. |
| 2026-12-17 | [Q-01 · Petugas memulai triase P0A](2026-12-17-q01-p0a-manual-triage.md) | Aksi manual oleh peninjau berwenang. PIC tetap kosong; izin triase berbeda dari izin penugasan. |
| 2026-12-17 | [Q-06 · Penugasan PIC dalam antrean uji P0A](2026-12-17-q06-p0a-manual-assignment.md) | User perlu izin penugasan terpisah; bila tidak ada PIC yang layak, minta tinjauan Team Lead tanpa mengubah tiket. Sisa kebijakan akses tetap terbuka. |
| 2026-12-17 | [Q-03 · Team Lead merangkap PIC](2026-12-17-q03-p0a-team-lead-verification.md) | Boleh memverifikasi dan menutup hasil sendiri hanya dengan izin verifikasi yang masih sah di antrean uji. PIC-only tidak boleh menutup. |
| 2026-12-17 | [Q-09 · Mengembalikan hasil](2026-12-17-q09-p0a-return.md) | Desain sintetis: pertahankan PIC yang masih sah; jika tidak, kembali ke Manual Triage tanpa PIC aktif. |
| 2026-12-17 | [Q-04 · Cek receipt sebelum kirim ulang](2026-12-17-q04-p0a-receipt-first.md) | Prinsip disetujui; jendela uji lokal 24 jam dan retensi 7 hari ditetapkan 18 Des. Sebagian: detail kontrak dan rekonsiliasi masih terbuka. |
| 2026-12-17 | [Q-05/Q-06 · Teks sintetis dan izin per tindakan](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md) | Batas data dan pemisahan izin disetujui; batas teks uji lokal 120/2.000 ditetapkan 18 Des (perlu selaras BA). Sebagian: rincian akses dan kontrak tetap terbuka. |
| 2026-12-17 | [Label User di UI P0A](2026-12-17-p0a-english-role-labels.md) | Label umum saja, bukan role. |
| 2026-12-17 | [Label PIC di UI P0A](2026-12-17-p0a-pic-label.md) | Sebutan pelaksana tiket saja; hak penugasan dirujuk terpisah di Q-06. |
| 2026-12-17 | [Riwayat pilihan awal label pelaksana](2026-12-17-p0a-resolver-label.md) | Digantikan oleh label PIC. |
| 2026-12-17 | [Grooming P0A](2026-12-17-grooming-p0a.md) | Agenda PO/BA; sebagian pertanyaan sudah terjawab, lihat register. |
| 2026-12-17 | [Paket rekomendasi P0A](2026-12-17-p0a-recommendations-for-review.md) | Sebagian arah desain disetujui; detail yang tidak dipilih tetap usulan. |
| — | [Keputusan teknis terbuka](sprint-0-open-gates.md) | Opsi historis sebelum pilihan stack; beberapa F-item diputuskan 18 Des untuk uji lokal. |

Keputusan baru dicatat terpisah: tanggal, pemutus, sumber, opsi, trade-off dan status. [Kartu yang menunggu keputusan](../task-breakdown/status.md) · [Pertanyaan terbuka](open-questions.md).
