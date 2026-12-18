# PROPOSED-AC-P0A-Q03 | Penutupan oleh Team Lead yang juga PIC

**Status:** skenario pendamping untuk review BA/QA; belum diuji, tidak menambah ID atau baris resmi pada workbook BA/UAT. Gunakan satu antrean sintetis dan identitas penguji terpisah untuk pembanding; tidak menggunakan data pelanggan.

### A. Team Lead berwenang menutup hasil sendiri

```gherkin
Given tiket Resolved memiliki versi terkini dan bukti penyelesaian yang sah
  And aktor yang mengerjakan tiket sebagai PIC juga memiliki izin verifikasi Team Lead yang masih aktif untuk tiket pada antrean tersebut
When aktor secara eksplisit memverifikasi bukti dan mengonfirmasi penutupan
Then tiket berubah menjadi Closed satu kali
  And event, audit dan receipt tersimpan bersama dengan actor dan dasar izin penutupan sesuai kebijakan
  And bukti penyelesaian serta waktu penyelesaian pertama tidak ditimpa
```

### B. PIC-only maupun Team Lead tanpa grant tidak menutup

Ulangi percobaan penutupan dengan fixture **PIC-only**, label Team Lead tanpa grant verifikasi, atau grant yang hanya berlaku pada scope kontrol lain. UI tidak menawarkan penutupan dari hak PIC saja; backend menolak. Tiket tidak keluar dari `Resolved`; tidak ada event/audit/receipt sukses. Jangan mengungkap tiket di luar scope.

### C. Izin, versi dan bukti divalidasi saat commit

Pada fixture terpisah, cabut izin verifikasi sebelum mutasi, kirim versi lama, atau uji state/bukti yang belum memenuhi syarat. Penutupan ditolak tanpa perubahan. Gunakan penanda percobaan dan jejak aman yang sudah diizinkan untuk membedakan penolakan dari commit; jangan menyatakan ada penutupan jika receipt belum terkonfirmasi.

**Jejak:** [Q-03](../../decisions/2026-12-17-q03-p0a-team-lead-verification.md) · [delta API](../../api-specs/q03-team-lead-verification-delta.md) · [BA P0A](../acceptance-criteria-breakdown/p0a.md) `AC-11.01/.07/.10`, `AC-18.03`, `NXAC-FR-03-B`, `NXAC-SEC-03-A`, `NXAC-SEC-08-A`; kartu calon `BE-S1-08`, `FE-S1-07`, `FE-S1-08` dan `TL-S1-02`. Tidak mencakup keputusan return Q-09 atau keharusan mencatat alasan tambahan khusus untuk setiap tiket.
