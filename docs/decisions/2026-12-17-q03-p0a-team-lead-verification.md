# Q-03 | Team Lead merangkap PIC

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Ditetapkan untuk desain satu antrean uji sintetis P0A saja |
| Sumber | Pilihan owner “Team Lead boleh verifikasi hasil sendiri”; [PRD §5](../business/prd.md#5-lifecycle-dan-guard-transisi) dan [BA P0A](../business/acceptance-criteria-breakdown/p0a.md) AC-11.01/.07/.10, AC-18.03 |

**Keputusan:** Team Lead yang juga bertindak sebagai PIC pada tiket boleh memverifikasi hasilnya sendiri dan menutup tiket `Resolved`, selama orang yang sama memiliki izin verifikasi yang masih aktif untuk antrean dan tiket itu. State, versi dan bukti yang sah tetap diperiksa; penutupan perlu tindakan manusia eksplisit. PIC-only, jabatan tanpa izin, scope berbeda, grant yang dicabut, atau tiket yang belum memenuhi syarat tidak boleh menutup.

**Bukti dan trade-off:** audit penutupan tetap mencatat aktor dan dasar izin menurut kebijakan yang berlaku, termasuk jalur akun rangkap, dengan bukti minimum sesuai kontrak. Validator kedua tidak diwajibkan untuk kasus ini. Keputusan ini menghindari tunggu pada shift yang hanya memiliki satu Team Lead berwenang; konsekuensinya pemeriksaan tidak independen pada kasus rangkap, sehingga jejak aktor dan dasar keputusan perlu dapat diperiksa.

**Batas:** tanpa akses baru, bypass, penutupan otomatis, kolom alasan baru, atau perubahan audit/data policy. Tidak mengubah aturan return Q-09, peran HOD, izin penugasan Q-06, BA/UAT, atau persetujuan PO/BA/Security/G1/G2/G3. [Delta kontrak](../api-specs/q03-team-lead-verification-delta.md) dan [skenario QA](../business/proposed-acceptance-criteria/p0a-team-lead-verification.md) belum diimplementasikan atau diuji.
