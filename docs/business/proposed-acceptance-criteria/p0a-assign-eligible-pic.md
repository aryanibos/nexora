# PROPOSED-AC-P0A-Q06 | Wewenang penugasan dan PIC yang layak

**Status:** usulan untuk review BA/PO/QA, belum diuji. Tidak menambah ID atau baris resmi pada workbook BA/UAT. Gunakan satu antrean uji sintetis, tiket `Manual Triage` tanpa PIC, dan receipt intake awal `New`.

### A. User berizin menetapkan PIC dari antrean yang sama

```gherkin
Given User memiliki izin penugasan yang berlaku pada antrean tiket
  And kategori dan rute sah dan ada PIC aktif yang memenuhi syarat di antrean tersebut
When User memilih PIC itu, mengisi alasan, dan mengonfirmasi pada versi tiket terkini
Then hanya satu keputusan mengubah tiket menjadi Assigned dengan PIC yang dipilih
  And keputusan, event, audit, dan receipt penugasan tersimpan bersama
  And receipt intake awal tetap New
```

### B. Izin triase saja tidak mengizinkan penugasan

```gherkin
Given User di antrean yang sama hanya berhak mulai triase, bukan menetapkan PIC
When User mencoba menetapkan PIC yang sebenarnya layak untuk tiket tersebut
Then UI tidak menawarkan aksi penugasan dan server menolak permintaan itu
  And status, versi, dan PIC tetap sama tanpa keputusan atau bukti sukses penugasan baru
```

### C. Tidak ada PIC yang memenuhi syarat

```gherkin
Given User berhak menetapkan PIC tetapi tidak ada kandidat sah di antrean tiket
When User membuka pilihan penugasan untuk tiket
Then User melihat arahan meminta tinjauan Team Lead tanpa opsi memindahkan tiket
  And tiket tetap Manual Triage, tanpa PIC, penugasan baru, atau notifikasi otomatis
```

Uji varian commit: kandidat yang tadinya sah menjadi tidak layak sebelum mutasi. Server menolak tanpa mengubah status, versi atau PIC; FE memuat ulang keadaan berizin, tidak mengirim ulang otomatis, dan hanya memberi arahan tinjauan jika daftar terkini memang kosong. Tidak boleh memilih kandidat dari antrean lain.

### D. Rujukan tidak memberi Team Lead bypass

```gherkin
Given tiket masih Manual Triage dan belum ada PIC yang layak
  And akun dengan sebutan Team Lead tidak memiliki izin penugasan untuk tiket
When akun itu mencoba menetapkan PIC dengan memakai rujukan tersebut
Then sistem tidak memberi akses atau izin baru dan tidak menyimpan penugasan
```

**Bukti yang dicatat saat uji nanti:** status/versi/PIC sebelum dan sesudah, keputusan dan receipt yang terlingkup bila sukses, serta tidak adanya event/audit sukses penugasan dan receipt baru bila ditolak. Catat audit penolakan sesuai kebijakan yang disetujui tanpa membuka data privat. Satu antrean kedua tidak dibangun; kandidat di luar scope dapat diwakili fixture tidak eligible/tenant kontrol.

**Jejak:** [Q-06](../../decisions/2026-12-17-q06-p0a-manual-assignment.md) · [delta kontrak](../../api-specs/q06-manual-assignment-delta.md) · [AC resmi P0A](../acceptance-criteria-breakdown/p0a.md) `AC-09.02/.03/.05`, `AC-16.01`, `AC-18.03`; `NXAC-FR-06-A/B`, `NXAC-SEC-03-A`. Kartu calon: `BE-S1-06`, `FE-S1-04`, `FE-S1-05`, `TL-S1-02`.
