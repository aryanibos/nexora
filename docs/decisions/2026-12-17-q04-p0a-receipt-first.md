# Q-04 | Cek receipt sebelum kirim ulang

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Prinsip rekonsiliasi disetujui untuk satu antrean sintetis P0A; pembaruan 18 Des: jendela uji lokal 24 jam dan retensi sintetis 7 hari ditetapkan. Sebagian: bentuk kontrak, pemilik rekonsiliasi dan kode respons masih terbuka |
| Sumber | Persetujuan John atas butir receipt dalam [paket rekomendasi](2026-12-17-p0a-recommendations-for-review.md); [BA P0A](../business/acceptance-criteria-breakdown/p0a.md) AC-03.07 dan AC-20.01–.07 |

**Keputusan:** jika timeout atau respons rusak, periksa receipt intent yang sudah ada sebelum mempertimbangkan pengiriman ulang. Lookup mengikuti izin saat ini dan terikat aktor, tenant, operasi, objek serta kunci intent; payload awal dipertahankan untuk mencocokkan replay. Bila satu commit terkonfirmasi, tampilkan hasil itu, tanpa membuat mutasi baru. Bila belum terkonfirmasi, jangan mengklaim sukses atau memulai intent/kunci baru otomatis. `404` saja bukan bukti bahwa commit tidak terjadi.

**Bukti dan trade-off:** pengiriman ulang hanya eksplisit, sama persis pada intent/kunci/payload semula, jika masih diizinkan dalam jendela yang kelak disetujui. Di luar jendela atau ketika izin hilang, jangan replay; arahkan hasil tak pasti ke rekonsiliasi berizin sesuai kebijakan yang perlu disepakati. Ini mencegah efek ganda tetapi masih dapat memerlukan penanganan manual.

**Pembaruan 18 Desember 2026:** [keputusan uji P0A lokal](2026-12-18-p0a-local-foundation-decisions.md) menetapkan jendela 24 jam untuk cek receipt dan retry identik, tanpa retry otomatis setelah batas. Batas 7 hari terpisah dan berlaku untuk tiket dan audit sintetis. Setelah batas, User cek daftar laporannya dan bisa meminta bantuan Team Lead yang sudah berizin di antrean itu. Penelusuran tidak mengizinkan mutasi atau perluasan akses. Detail kontrak masih terbuka; pilihan perilaku dan kode respons dicatat di [draft perilaku intake](2026-12-18-p0a-intake-behavior-draft.md) dan [matriks respons intake](2026-12-18-p0a-intake-response-matrix.md).

**Batas keputusan awal (17 Desember):** tidak menetapkan TTL, retensi, kode penolakan, SLA atau pemilik rekonsiliasi. Tidak mengubah OpenAPI atau status persetujuan BA/PO/Security/G1/G2/G3. [Skenario calon](../business/proposed-acceptance-criteria/p0a-return-receipt-data.md#q-04-receipt).
