# 05 | Modul dan batas FE/BE

> **Status:** Desain usulan kecuali bagian yang eksplisit terbukti lokal.

| Batas | FE usulan | BE usulan | Jejak |
| --- | --- | --- | --- |
| Akses | Masuk, workspace, state revoke. | Identity/scope tenant dan grant. | FR-01; US-01/02/18. |
| Intake | Form dan hasil belum pasti. | Validasi, commit satu intent, lookup receipt. | FR-02; US-03/20. |
| Routing dan pekerjaan | Inbox, status, tindakan dan bukti. | Guard, keputusan manusia, lifecycle, audit atomik. | FR-03/04/06; US-05/07/09/10/11/12/16. |
| Audit dan agregat | Jejak dan laporan scoped. | Proyeksi dari event, tanpa ekspor data mentah. | FR-07/08; US-13/14. |

Rancangan belum disetujui. Scaffold aktual hanya [liveness](12-operational-endpoints.md). Lihat [AC asli](../business/acceptance-criteria.md) sebelum membuat kontrak per modul.
