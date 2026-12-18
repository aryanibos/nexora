# Q-01 | Delta usulan kontrak triase P0A

> Status: interpretasi rancangan yang harus direview BA/Tech/Security/QA. Bukan route baru, implementasi, atau versi OpenAPI baru.

- **Intake tidak berubah.** `createTicket` mengembalikan 201 dengan receipt awal `initial_state=new` hanya setelah data/event/audit tersimpan. Tidak memulai triase atau menetapkan PIC.
- **Aksi triase:** proposal memakai operasi `transitionTicket` yang sudah ada (POST `/orgs/{orgId}/tickets/{ticketId}/transitions`), dengan `target: manual_triage`, `expected_version` dan `reason_code` sebagaimana schema usulan. Sekadar memilih target tidak memberi izin. [Q-06](q06-manual-assignment-delta.md) memisahkan izin penugasan dari izin ini; rincian role/grant, reason/copy dan pemetaan error final tetap menunggu Q-06/Q-08 dan review kontrak. Header CSRF dan kunci idempotensi tetap mengikuti operasi.
- **Guard dan hasil:** khusus transisi P0A ini, cek state `New` dan versi/otorisasi terkini bagi petugas berwenang; keberhasilan menyimpan `Manual Triage` tanpa PIC, dengan event/audit/bukti sesuai kontrak. Receipt intake awal tetap `New`. Jika izin/version/commit tidak sah, tidak ada perubahan atau bukti sukses. `decideTicket` untuk assignment tetap tindakan terpisah.
- **Batas:** tidak ada AI, transisi sistem otomatis, grant baru, atau kebijakan receipt/replay baru. [OpenAPI](openapi-p0.yaml) dan inventaris 19 operasi tetap byte tidak berubah. Ini bukan pengubahan output HTTP live.

[Lihat Q-01](../decisions/2026-12-17-q01-p0a-manual-triage.md) · [AC usulan](../business/proposed-acceptance-criteria/p0a-manual-triage.md) · [Tracker](./_index.md)
