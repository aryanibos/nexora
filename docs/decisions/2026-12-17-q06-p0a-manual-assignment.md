# Q-06 | Siapa boleh menetapkan PIC di P0A

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Arah desain untuk penugasan dalam satu antrean uji sintetis P0A; Q-06 hanya terjawab sebagian |
| Sumber | Pilihan owner “User berizin + eskalasi ke Team Lead”; [PRD §5](../business/prd.md#5-lifecycle-dan-guard-transisi), [Q-01](2026-12-17-q01-p0a-manual-triage.md), [BA P0A](../business/acceptance-criteria-breakdown/p0a.md) AC-09.02/.03/.05 dan AC-18.03 |

**Keputusan:** setelah tiket berada di `Manual Triage`, User yang memiliki izin **menetapkan PIC** di antrean tersebut boleh memilih PIC aktif yang memenuhi syarat di antrean yang sama dan mengonfirmasi. Izin **Mulai triase** saja tidak cukup. Backend wajib memeriksa kembali keanggotaan, scope, izin tindakan, versi, rute dan kelayakan PIC sebelum menyimpan keputusan.

**Bila tidak ada PIC yang memenuhi syarat:** tiket tetap `Manual Triage` tanpa PIC. Arahkan peninjau yang berwenang untuk meminta tinjauan Team Lead. Tinjauan tidak memindahkan tiket, tidak menetapkan PIC, dan tidak memberi Team Lead akses tambahan atau bypass. Ini adalah arahan kerja manusia, bukan keputusan membuat fitur notifikasi, eskalasi otomatis, endpoint, atau alur transfer.

**Trade-off:** User berizin dapat menangani penugasan rutin tanpa menunggu Team Lead pada setiap tiket. Pemisahan izin triase dan penugasan mencegah hak triase berubah menjadi hak menetapkan PIC. Bila tidak ada kandidat yang memenuhi syarat, tiket menunggu tinjauan daripada memperluas izin, menugaskan otomatis, atau memindahkan tiket lintas tim.

**Di luar keputusan:** undangan, provisioning, pencabutan akses, MFA, rincian grant, dan hak akses di luar antrean uji tetap terbuka. HOD tidak menjadi bagian dari alur ini. Q-03 (verifikasi) dan Q-09 (return) terpisah. [Delta kontrak](../api-specs/q06-manual-assignment-delta.md) dan [skenario QA](../business/proposed-acceptance-criteria/p0a-assign-eligible-pic.md) masih usulan; kode, BA/UAT dan persetujuan PO/BA/Security serta G1/G2/G3 tidak berubah.
