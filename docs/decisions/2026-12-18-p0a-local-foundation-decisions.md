# P0A | Keputusan pondasi uji lokal

| Catatan | Nilai |
| --- | --- |
| Tanggal | 18 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Desain untuk uji P0A lokal dengan data sintetis disetujui. Belum diimplementasikan atau diuji. |
| Cakupan | Satu antrean sintetis. React/Vite + Fastify tetap; sistem tiket operasional tidak diubah. |

| Keputusan | Pilihan dan alasannya |
| --- | --- |
| Penyimpanan (F-03) | **PostgreSQL lokal**, bukan SQLite. Uji pemisahan data antar-workspace dan buktikan tiket, receipt, serta audit tersimpan bersama atau batal bersama. Versi dan skema belum diputuskan. |
| Login | **OIDC lokal** dengan akun sintetis. Tidak memakai akun kantor atau membuat sistem password sendiri. Produk/provider OIDC belum dipilih. |
| Sesi | **Sesi di server**. Browser memegang cookie sesi `HttpOnly`, bukan token OIDC yang dapat dibaca JavaScript. Backend tetap memeriksa keanggotaan dan izin saat tindakan diminta. Umur sesi serta detail penyimpanan masih terbuka. |
| Keanggotaan | **Undangan privat sekali pakai per workspace**, tanpa email sungguhan. Login tidak otomatis memberi akses workspace; izin tiap tindakan tetap terpisah. |
| Receipt (Q-04) | **24 jam** untuk cek bukti dan retry eksplisit dengan intent, kunci dan payload yang sama jika izin masih sah. Receipt dicek dulu; jika sudah commit, tampilkan tiket yang sama. `404` bukan bukti gagal commit. Setelah batas, jangan replay atau otomatis membuat tiket; arahkan User ke daftar laporannya. Ini bukan masa simpan tiket atau audit. |
| Retensi | Tiket dan audit sintetis lokal **maksimal 7 hari**. Basis data uji dapat direset; ringkasan hasil tanpa isi laporan dapat dipertahankan. Mekanisme pembersihan belum diputuskan. Ini bukan aturan produksi. |

## Keputusan lanjutan | 14.30–14.35 WIB

| Butir | Pilihan John untuk uji P0A lokal |
| --- | --- |
| Alamat browser (F-02) | **Satu origin lokal.** React tetap di `apps/web`, Fastify di `apps/api`; permintaan `/api` diteruskan ke Fastify. Ini belum menentukan deployment produksi, dan proxy bisnis belum diimplementasikan. |
| Urutan kontrak (Q-08) | **Sepakati OpenAPI untuk kirim laporan dan cek receipt sebelum implementasi.** FE/BE perlu meninjau respons sukses, penolakan dan hasil belum terkonfirmasi. [Kontrak tiket](../api-specs/04-tickets.md) masih usulan; operasi lain tidak ikut disahkan. |
| Setelah 24 jam (Q-04) | **User cek daftar laporannya dulu.** Bila belum ketemu, minta bantuan Team Lead yang sudah berizin di antrean itu. Penelusuran saja: tanpa izin tambahan, tiket baru, retry atau notifikasi otomatis. |
| Batas teks intake (Q-05) | **Judul maksimal 120 karakter, deskripsi maksimal 2.000 karakter**, keduanya wajib, tanpa lampiran. Bila BA menetapkan batas berbeda, selaraskan sebelum mengunci kontrak. Cara menghitung karakter dan kode validasi belum diputuskan. |

**Alasan dan alternatif yang ditolak (tercatat):** PostgreSQL dipilih daripada SQLite untuk menguji pemisahan workspace dan commit atomik; OIDC lokal dipilih daripada akun kantor atau kata sandi buatan sendiri; sesi di server dengan cookie `HttpOnly` dipilih daripada token OIDC yang dapat dibaca JavaScript; undangan privat sekali pakai per workspace dipilih daripada akses otomatis setelah login; jendela receipt 24 jam dan retensi sintetis 7 hari dipilih untuk membatasi replay dan masa simpan data uji. Angka ini bukan aturan produksi.

[Draft perilaku intake dan receipt](2026-12-18-p0a-intake-behavior-draft.md) mencatat keputusan UX tambahan; [matriks respons intake](2026-12-18-p0a-intake-response-matrix.md) mencatat pilihan kode dan bentuk respons; [delta kontrak usulan](../task-breakdown/tl-s1-01-p0a-intake-contract-delta.md) mencatat keputusan label **ID tiket** = `ticket_id` (UUID, tanpa `ticket_number`; 16.42 WIB). Kontrak API dan OpenAPI tetap usulan.

## Yang masih terbuka

- Review FE/BE/BA/PO/Security/QA atas paket `TL-S1-01`: bentuk JSON final varian receipt intake, skema `field_errors`, prioritas 401/403/404, semantik replay, awal jendela 24 jam, dan cara menghitung karakter.
- Matriks izin lengkap, batas data lain, mekanisme retensi/pembersihan 7 hari, dan peninjauan BA untuk AC usulan.
- Pemilihan produk OIDC, konfigurasi sesi/undangan, skema dan migrasi PostgreSQL, pembuktian isolasi, dan opsi produksi.
- `TL-S1-01` **dalam review** ([paket review](../task-breakdown/tl-s1-01-p0a-review.md)); sisa pertanyaan ada di [register pertanyaan terbuka](open-questions.md). BA, OpenAPI dan status UAT tidak berubah. Tidak ada persetujuan G1/G2/G3, pilot, instalasi atau deployment.

Acuan: [ADR-0001](2026-12-17-adr-0001-local-foundation-stack.md), [keputusan teknis terbuka](sprint-0-open-gates.md), [Q-02](2026-12-17-q02-p0a-source-of-truth.md), [Q-04](2026-12-17-q04-p0a-receipt-first.md), [Q-05/Q-06](2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md), dan [status Sprint](../task-breakdown/status.md). Sumber keputusan: tanya jawab John pada 18 Desember 2026, 14.10–14.13 WIB.
