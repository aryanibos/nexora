# Q-05/Q-06 | Teks sintetis dan izin per tindakan

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Batas data dan pemisahan izin disetujui untuk desain satu antrean sintetis P0A |
| Sumber | Persetujuan John atas butir “hanya teks sintetis” dan “izin triase, penugasan, verifikasi terpisah”; [PRD §3](../business/prd.md#3-tujuan-non-tujuan-dan-scope) dan [BA P0A](../business/acceptance-criteria-breakdown/p0a.md) AC-03.02/.03/.08, AC-09.05, AC-11.07/.10, AC-18.03 |

**Data:** isi laporan dan ringkasan bukti menggunakan teks sintetis saja: judul/deskripsi dan prioritas opsional yang sudah tercantum di BA. Tanpa lampiran, secret, data nyata, atau mengambil isi tautan. Contoh “hasil fixture sintetis A sudah diverifikasi” cukup untuk menjelaskan rencana uji. Isi kosong atau masukan di luar batas yang disahkan harus ditolak menurut kontrak; kebijakan ukuran, rujukan dan retensi belum dipilih.

**Izin:** membaca, mulai triase, menetapkan PIC dan memverifikasi bukan izin yang saling mewarisi. Tiga tindakan mutasi memerlukan pemeriksaan izin masing-masing, pada scope dan versi yang masih sah. Role/jabatan atau label UI tidak memberi fallback. Satu akun dapat memiliki grant yang memang diberikan secara terpisah; karena itu Q-03 tetap mengizinkan Team Lead/PIC menutup hasil sendiri dengan grant verifikasi aktif. [Q-06 penugasan](2026-12-17-q06-p0a-manual-assignment.md) tetap membatasi scope ke antrean yang sama.

**Trade-off dan batas:** bukti berkas dan penggunaan tim nyata ditunda; grant terpisah menambah kerja administrasi. Undangan, provisioning, akses tenant di luar antrean, revoke/MFA, provider, audit/retensi dan detail kontrak Q-08 tetap belum diputuskan. Tidak mengubah BA/UAT, memberi akses HOD atau menutup G1/G2/G3.

**Pembaruan 18 Desember 2026:** [keputusan uji P0A lokal](2026-12-18-p0a-local-foundation-decisions.md) menetapkan PostgreSQL lokal, OIDC lokal, sesi server, undangan privat sekali pakai, batas teks uji lokal 120/2.000 karakter (perlu selaras BA), dan retensi sintetis 7 hari. Cara menghitung karakter, batas data lain, dan mekanisme pembersihan masih terbuka; lihat [register pertanyaan terbuka](open-questions.md).
