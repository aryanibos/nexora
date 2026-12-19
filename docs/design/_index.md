# Desain | Alur dan layar P0A

**Alur inti:** User mengirim laporan → menerima bukti dengan status awal `New` → User berizin memulai triase → User berizin menugaskan PIC → PIC mengerjakan tiket → Team Lead memverifikasi atau mengembalikan hasil.

| Bagian | Acuan |
| --- | --- |
| Navigasi, layar, dan interaksi | [Alur pengguna](../business/user-flows.md) · [Spesifikasi UI/UX](../business/ui-ux-spec.md) |
| Form, validasi, dan hasil pengiriman tak pasti | [Draft intake dan receipt](../decisions/2026-12-18-p0a-intake-behavior-draft.md) |
| Triase dan penugasan | [Triase manual](../decisions/2026-12-17-q01-p0a-manual-triage.md) · [Penugasan PIC](../decisions/2026-12-17-q06-p0a-manual-assignment.md) |
| Verifikasi dan Return | [Verifikasi Team Lead](../decisions/2026-12-17-q03-p0a-team-lead-verification.md) · [Return](../decisions/2026-12-17-q09-p0a-return.md) |
| Bukti dan kasus uji | [Matriks P0A](../qa/p0a-traceability.md) · [Workbook UAT](../uat/README.md) |

Mockup dan spesifikasi menjelaskan desain yang ditinjau, bukan fitur yang sudah berjalan. Hak akses mengikuti grant, bukan label pada UI.
