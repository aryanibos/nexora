# 09 | Identitas dan otorisasi

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

Pondasi tidak memiliki login, provider identitas, cookie sesi produk atau data tenant.

PRD FR-01, SEC-01/02/03 mengusulkan keanggotaan dan hak terikat objek/tenant. Peninjau/lead perlu grant, PIC beraksi hanya sesuai penugasan, admin konfigurasi bukan pembaca tiket otomatis dan operator metadata saja. Konflik lead/PIC diputuskan di [Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md); provider produk, umur/penyimpanan sesi produk, matriks peran lengkap, MFA dan revoke belum disetujui. Lihat [security](07-security.md) dan [keputusan terbuka](../decisions/sprint-0-open-gates.md).

**Pembaruan uji lokal (18 Desember 2026):** untuk uji P0A lokal sintetis disetujui OIDC lokal dengan akun sintetis, sesi di server (cookie `HttpOnly`), undangan privat sekali pakai per workspace, dan pemeriksaan keanggotaan/izin saat tindakan diminta. Belum diimplementasikan. Lihat [keputusan pondasi uji lokal](../decisions/2026-12-18-p0a-local-foundation-decisions.md) dan [register pertanyaan terbuka](../decisions/open-questions.md).

## Label UI dan pemeriksaan akses

[Glosarium desain P0A](../business/ui-ux-spec.md#istilah-tampilan-p0a) mencatat **User** sebagai label netral dan **PIC** sebagai label pelaksana, sesuai istilah BA. **Assigned to** hanya label informasi bila nama pelaksana ditampilkan. Pengenal Reviewer dan PIC tetap; label tidak memberi grant.

## Batas akses penugasan dalam satu antrean P0A

| Aksi / konteks | Pemeriksaan dan hasil yang ditetapkan |
| --- | --- |
| Mulai triase | Peninjau perlu izin tindakan dan scope tiket saat itu. Mengubah `New` menjadi `Manual Triage`, tanpa menetapkan PIC. |
| Tetapkan PIC | Perlu izin penugasan yang terpisah, keanggotaan aktif, cakupan pada tenant/tiket/antrean tersebut, versi terkini, kategori/rute aktif yang sah, dan PIC aktif yang layak pada antrean yang sama. Periksa ulang sebelum commit; label User, hak membaca, atau grant triase saja tidak cukup. |
| Tidak ada PIC yang layak | Pertahankan `Manual Triage` tanpa PIC. Beri arahan tinjauan Team Lead dalam cakupan yang sah. Rujukan tidak memberi bypass, tidak memindahkan tiket dan tidak mengubah keanggotaan atau izin. |

[Keputusan Q-06](../decisions/2026-12-17-q06-p0a-manual-assignment.md) hanya menetapkan aturan desain penugasan di atas. Matriks aktor/grant di luar cakupan ini, undangan, provisioning, MFA dan revoke masih memerlukan persetujuan. HOD tidak ditambahkan sebagai jalur akses harian.

## Penutupan oleh Team Lead yang juga PIC

[Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md) mengizinkan akun rangkap untuk menutup `Resolved` pada satu antrean sintetis bila akses verifikasi sudah ada dan masih sah. Server memvalidasi identitas, tenant, tiket, antrean, izin terkini, state, versi dan bukti; hak PIC tidak dapat menggantikan hak verifikasi. Jejak audit tetap memuat aktor dan dasar izin akun rangkap sesuai kebijakan. [Q-05/Q-06](../decisions/2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md) menjaga pemeriksaan triase, penugasan dan verifikasi terpisah, termasuk untuk akun yang memiliki lebih dari satu grant. [Return Q-09](../decisions/2026-12-17-q09-p0a-return.md) memerlukan verifikator berizin dan validasi ulang PIC, tanpa memberi grant baru atau izin produksi.
