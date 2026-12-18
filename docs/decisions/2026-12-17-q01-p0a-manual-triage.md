# Q-01 | Siapa memulai triase manual P0A

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek, untuk desain uji sintetis |
| Status | Trigger diputuskan untuk lingkup ini saja |
| Rujukan | [Grooming](2026-12-17-grooming-p0a.md), [PRD §5](../business/prd.md#5-lifecycle-dan-guard-transisi), [Q-02](2026-12-17-q02-p0a-source-of-truth.md) |

**Keputusan:** laporan web yang berhasil disimpan tetap membuat tiket `New` tanpa PIC dengan receipt awal yang durable. Pada satu antrean uji P0A, petugas atau peninjau **yang berwenang atas tindakan itu** memilih **Mulai triase** untuk memindahkan `New → Manual Triage`. PIC tetap kosong. Baru setelah itu penugasan dapat diproses sebagai keputusan manusia terpisah, tanpa AI atau penugasan otomatis.

**Alasan dan opsi yang tidak dipilih:** tindakan eksplisit membedakan siapa yang menerima laporan, memulai triase, dan kemudian menetapkan PIC. Perpindahan otomatis oleh sistem tidak dipilih untuk P0A; meski mempercepat masuk antrean, opsi tersebut memerlukan aturan readiness dan bukti timing yang berbeda. Petugas tidak otomatis memperoleh grant baru karena keputusan ini.

**Batas:** rincian actor/grant tetap menunggu Q-06; Q-03/04/08 dan persetujuan PO/BA/Security tetap terbuka. `AC-07.01` dan `AC-07.03` tetap P0B. [Satu AC usulan](../business/proposed-acceptance-criteria/p0a-manual-triage.md) diajukan terpisah untuk review BA, bukan tambahan di workbook. Tidak membuka G1/G2/G3 dan tidak mengotorisasi implementasi, data riil, atau pilot.

**Istilah UI:** [label User](../business/ui-ux-spec.md#istilah-tampilan-p0a) hanya sebutan umum. “Petugas atau peninjau” pada catatan ini tetap berarti aktor yang berwenang atas tindakan tersebut. Pemicu, tindakan **Mulai triase** dan syarat akses Q-01 tetap sama.

**Tindak lanjut:** [Q-06 untuk satu antrean P0A](2026-12-17-q06-p0a-manual-assignment.md) menetapkan bahwa izin triase saja tidak cukup untuk menetapkan PIC, tanpa mengubah keputusan Q-01.
