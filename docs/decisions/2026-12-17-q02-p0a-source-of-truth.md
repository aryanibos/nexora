# Q-02 | Sumber resmi tiket uji P0A

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek, untuk desain uji sintetis |
| Status | Diputuskan untuk lingkup ini saja |
| Rujukan | [Agenda grooming Q-02](2026-12-17-grooming-p0a.md), [PRD §1 dan §3](../business/prd.md), [AD-01](../technical-specs/02-architecture.md) |

**Keputusan:** untuk **satu antrean sintetis P0A**, NEXORA sendiri menjadi sumber resmi status tiket dan penugasan. ITSM yang sudah dipakai tetap menjadi sumber resmi aktivitas operasional nyata. Tidak ada integrasi, sinkronisasi, atau penulisan ganda. Tidak ada pilot live, akses ITSM, atau data pelanggan.

**Alasan:** desain uji perlu satu jawaban yang dapat dibuktikan saat tim membandingkan status, penugasan dan bukti transaksi. Dua sistem yang bisa mengubah tiket akan membuat kepastian itu hilang. Pilihan mempertahankan ITSM sebagai pencatat tiket uji tidak diambil untuk lingkup ini karena akan menambah kebutuhan kontrak akses/integrasi dan peninjauan scope. ITSM tetap tidak berubah di dunia nyata.

**Dampak pada rencana:** `NX-027` tetap bersyarat dan bukan dependensi uji P0A. Isolasi lintas tenant boleh diverifikasi memakai fixture sintetis terpisah; itu tidak menambah jumlah antrean operasional yang dimodelkan. Pemicu triase (Q-01), role, data, receipt, dan persetujuan pihak terkait masih terbuka.

**Bukan persetujuan lain:** catatan ini bukan pengesahan formal PO/BA, tidak membuka G1/G2/G3, tidak memulai implementasi atau uji, dan tidak mengubah BA/UAT. Jika kelak ITSM perlu terlibat dalam scope uji, kembali ke review G1/G2 dan buat keputusan baru.
