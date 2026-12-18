# P0A | Intake manual privat

> **Status:** Proyeksi BA Draft; belum disetujui atau diuji.

Sumber: [Workbook BA v0.2](../../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx), sheet Acceptance Criteria. Isi Given/When/Then mengutip sel sumber. [Daftar User Stories](../user-story.md).

## AC-01.01 | Menerima undangan

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-01-A.

```gherkin
Given Saya menerima undangan yang masih berlaku.
  And Saya masuk dengan akun terverifikasi yang dituju.
When Saya menerima undangan.
Then Saya menjadi anggota ruang kerja yang tertera di undangan.
  And Saya memperoleh peran yang disetujui admin.
```

## AC-01.02 | Undangan sudah digunakan

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-01-A.

```gherkin
Given Saya sudah menerima undangan tersebut satu kali.
When Saya membuka kembali tautan undangan.
Then Sistem menolak penggunaan ulang. Keanggotaan dan peran saya tidak berubah.
```

## AC-01.03 | Undangan kedaluwarsa

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-01-A.

```gherkin
Given Masa berlaku undangan sudah habis.
When Saya mencoba menerima undangan.
Then Sistem menolak aktivasi dan tidak memberikan akses baru.
```

## AC-01.04 | Akun penerima berbeda

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-SEC-01-A.

```gherkin
Given Saya masuk dengan akun yang berbeda dari penerima undangan.
When Saya mencoba menerima undangan.
Then Sistem menolak permintaan tanpa mengungkap identitas akun tujuan.
```

## AC-01.05 | Undangan tidak sesuai organisasi atau identitas

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-01-A.

```gherkin
Given Undangan ditujukan untuk organisasi A dan identitas terverifikasi tertentu.
When Penerima membuka undangan dari konteks B, atau akun dengan email sama memiliki issuer atau subject berbeda dan terjadi benturan identitas.
Then Undangan tidak membuat atau menghubungkan keanggotaan pada identitas atau organisasi yang salah. Pesan penolakan tidak mengungkap keberadaan akun.
```

## AC-01.06 | Alamat kembali tidak diizinkan

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-SEC-01-A.

```gherkin
Given Pengguna membuka tautan masuk dengan tujuan kembali di luar daftar resmi.
When Pengguna menyelesaikan autentikasi.
Then Sistem menolak tujuan tersebut atau memakai tujuan aman yang disetujui. Token dan informasi sesi tidak dikirim ke alamat luar.
```

## AC-01.07 | Perubahan tanpa perlindungan sesi

**Cerita:** [US-01](../user-story.md) · **Kriteria PRD:** NXAC-SEC-01-A.

```gherkin
Given Sesi valid tetapi permintaan perubahan tidak memiliki token CSRF yang sah. Kebijakan MFA untuk peran istimewa sudah ditetapkan.
When Pengguna mengirim perubahan atau mencoba memakai peran istimewa tanpa verifikasi yang diwajibkan.
Then Perubahan tanpa CSRF ditolak. Akses istimewa mengikuti kebijakan MFA. Tidak ada perubahan hak tanpa verifikasi.
```

## AC-02.01 | Memilih ruang kerja aktif

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-03-A.

```gherkin
Given Saya anggota aktif di dua organisasi.
When Saya membuka daftar ruang kerja dan memilih salah satunya.
Then Hanya ruang kerja yang boleh saya akses yang tampil. Daftar tiket mengikuti organisasi dan peran yang saya pilih.
```

## AC-02.02 | Beralih organisasi

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-SEC-01-B, NXAC-SEC-02-A.

```gherkin
Given Saya sedang membuka tiket dan memiliki draf di ruang kerja A.
When Saya beralih ke ruang kerja B.
Then Isi tiket dan draf A hilang dari tampilan. Draf A tidak dapat terkirim atas nama B.
```

## AC-02.03 | Membuka tautan tanpa izin

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-02-A.

```gherkin
Given Saya tidak memiliki akses ke ruang kerja B.
When Saya membuka alamat langsung tiket di B.
Then Sistem menolak akses tanpa mengungkap judul, isi, atau keberadaan tiket.
```

## AC-02.04 | Sesi berakhir

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-SEC-01-B.

```gherkin
Given Sesi saya sudah kedaluwarsa.
When Saya memuat ulang halaman privat.
Then Sistem meminta saya masuk kembali. Halaman tidak menampilkan salinan data privat dari sesi lama.
```

## AC-02.05 | Pemisahan dua organisasi

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-NFR-01-A, NXAC-SEC-02-A.

```gherkin
Given Organisasi A dan B memakai data simulasi dengan ID objek dan peran yang dapat dibedakan. Jalur aktif sudah didata bersama pemiliknya.
When QA memeriksa izin baca dan tulis API, database, cache, laporan, dan audit dengan identitas A dan B. Periksa pencarian dan ekspor bila aktif, atau buktikan keduanya dinonaktifkan.
Then Hak sah hanya berlaku pada organisasi dan objek yang dituju. Isi, metadata, dan catatan lintas organisasi tidak dapat dibaca atau diubah tanpa izin.
```

## AC-02.06 | Koneksi basis data dipakai ulang

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-SEC-02-B.

```gherkin
Given Organisasi A dan B memakai kumpulan koneksi yang sama dengan ID lokal yang sebanding.
When Jalankan transaksi organisasi A, termasuk yang gagal, lalu gunakan koneksi itu untuk B. Uji relasi objek yang merujuk organisasi berbeda.
Then Konteks organisasi terdahulu hilang setelah transaksi atau kegagalan. Kontrol akses baris tidak dapat dilewati oleh peran aplikasi. Relasi lintas organisasi ditolak.
```

## AC-02.07 | Akses operator platform

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-SEC-03-A.

```gherkin
Given Operator platform hanya berhak melihat metadata operasional.
When Operator membuka pemantauan proses lalu mencoba membaca isi tiket.
Then Tampilan hanya memuat metadata yang diizinkan. Isi laporan, bukti dan catatan pengguna tidak dapat dibuka.
```

## AC-02.08 | Akses darurat tidak aktif tanpa izin

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-SEC-03-B.

```gherkin
Given Tidak ada persetujuan akses darurat P0. Jika kebijakan menyetujuinya, tersedia batas cakupan, waktu, dan pemisahan peran yang ditetapkan.
When Periksa status akses darurat. Bila diaktifkan dalam uji yang disetujui, gunakan akses terbatas, lalu cabut atau tunggu kedaluwarsa.
Then Tanpa persetujuan, akses tetap mati. Bila disetujui, penggunaan dibatasi dan diaudit. Akses lama ditolak setelah dicabut atau kedaluwarsa.
```

## AC-03.01 | Membuat tiket baru

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-A.

```gherkin
Given Saya pelapor aktif yang berwenang. Pemrosesan AI dinonaktifkan.
When Saya mengirim judul dan deskripsi tanpa prioritas.
Then Respons awal 201 memuat bukti untuk satu tiket New dengan sumber web, waktu penerimaan UTC, dan PIC kosong. Server menetapkan organisasi dari konteks akses. Tiket, event, audit, dan bukti tersimpan dalam satu transaksi.
```

## AC-03.02 | Mengirim formulir yang belum lengkap

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-A, NXAC-SEC-06-A.

```gherkin
Given Saya telah mengisi judul tetapi deskripsi masih kosong.
When Saya mengirim laporan.
Then Sistem menandai isian yang perlu dilengkapi. Tidak ada tiket baru.
```

## AC-03.03 | Menyertakan lampiran

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-A, NXAC-SEC-06-A.

```gherkin
Given Saya berada pada tahap pelaporan web P0A.
When Saya mencoba mengirim berkas bersama laporan.
Then Sistem menolak lampiran dan tidak menyimpan berkas. Saya tetap dapat mengirim laporan berupa teks.
```

## AC-03.04 | Membaca status terbaru

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-A.

```gherkin
Given Saya memegang bukti penerimaan berstatus New.
  And Peninjau sudah mengambil alih tiket.
When Saya membuka detail tiket.
Then Detail menampilkan Manual Triage. Bukti penerimaan awal tetap menunjukkan New.
```

## AC-03.05 | Membaca tiket milik orang lain

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-SEC-03-A.

```gherkin
Given Saya hanya memiliki peran pelapor dan tiket dibuat oleh rekan saya.
When Saya mencoba membuka tiket rekan melalui tautan langsung.
Then Sistem tidak menampilkan isi tiket atau riwayat rekan saya.
```

## AC-03.06 | Audit penerimaan gagal disimpan

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-A, NXAC-SEC-08-A.

```gherkin
Given Pelapor berwenang mengirim laporan valid dan basis data simulasi dapat membuat kegagalan audit.
When Kegagalan terjadi sebelum transaksi tiket New selesai.
Then Tiket, event, audit, dan bukti ikut dibatalkan. Pelapor tidak menerima konfirmasi 201. Pemeriksaan ulang mengikuti aturan hasil belum terkonfirmasi.
```

## AC-03.07 | Kunci sama dengan isi laporan berbeda

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B, NXAC-NFR-02-A.

```gherkin
Given Satu laporan berhasil disimpan dan izin pelapor masih berlaku.
When Pelapor mengirim judul atau deskripsi berbeda dengan kunci transaksi semula.
Then Sistem menolak karena konflik. Hanya tiket awal beserta event, audit, dan bukti yang tetap tercatat.
```

## AC-03.08 | Validasi dan tampilan isi laporan

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-SEC-06-A, NXAC-SEC-06-B.

```gherkin
Given Ditetapkan batas ukuran serta tipe data. Data simulasi memuat teks seperti markup dan URL eksternal.
When Pelapor mengirim data bertipe salah atau melebihi batas. Pada pengujian lain, kirim teks yang masih sah dan buka detail tiket.
Then Data yang tidak sah ditolak. Teks sah ditampilkan sebagai teks tanpa menjalankan markup atau mengambil isi URL. Pemeriksaan izin berlaku pada tautan langsung.
```

## AC-03.09 | Aksesibilitas alur privat

**Cerita:** [US-03](../user-story.md) · **Kriteria PRD:** NXAC-NFR-04-A, NXAC-NFR-04-B.

```gherkin
Given Tersedia akun pelapor, peninjau, PIC, dan lead pada lingkungan uji yang disetujui.
When Selesaikan intake, triase, penugasan, penyelesaian, dan verifikasi dengan keyboard dan pembaca layar. Uji juga pembesaran, penyesuaian layar, serta kesalahan formulir.
Then Judul, label, fokus, dan status terbaca. Pesan kesalahan diumumkan. Tindakan sesuai izin dapat diselesaikan tanpa bergantung pada warna atau tetikus.
```

## AC-05.01 | Menerbitkan versi baru

**Cerita:** [US-05](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-A.

```gherkin
Given Saya admin yang boleh mengelola panduan.
  And Kategori dan antrean tujuan masih aktif.
When Saya menerbitkan aturan dengan pasangan tujuan yang sah.
Then Versi baru menjadi acuan. Riwayat versi lama tetap dapat dibaca oleh pihak berwenang tanpa bisa ditimpa.
```

## AC-05.02 | Tujuan tidak berlaku

**Cerita:** [US-05](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-A, NXAC-SEC-02-A.

```gherkin
Given Antrean sudah dinonaktifkan atau berasal dari organisasi lain.
When Saya menerbitkan panduan dengan antrean tersebut.
Then Sistem menolak aturan. Versi panduan yang berlaku tidak berubah.
```

## AC-05.03 | Konfigurasi berubah saat disunting

**Cerita:** [US-05](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-A.

```gherkin
Given Admin lain telah menerbitkan perubahan sejak saya membuka panduan.
When Saya menyimpan aturan dari tampilan lama.
Then Sistem menolak versi lama dan meminta saya memeriksa konfigurasi terbaru.
```

## AC-05.04 | Terbitkan panduan tanpa wewenang

**Cerita:** [US-05](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-A, NXAC-SEC-03-A.

```gherkin
Given Anggota aktif dapat melihat katalog, tetapi tidak punya hak konfigurasi.
When Anggota mencoba menerbitkan versi panduan baru.
Then Sistem menolak penerbitan. Versi aktif, aturan, dan pasangan tujuan lama tetap berlaku.
```

## AC-07.04 | Penyimpanan atau audit gagal

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-NFR-02-A, NXAC-SEC-08-A.

```gherkin
Given Saya masih dapat membuka formulir tetapi penyimpanan atau audit bermasalah.
When Saya mengonfirmasi keputusan manual.
Then Sistem tidak memberi konfirmasi berhasil tanpa bukti penyimpanan. Data bisnis dan catatan audit tidak tersimpan sebagian.
```

## AC-07.05 | Meninjau dengan papan ketik

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-NFR-04-A.

```gherkin
Given Saya membuka kotak masuk menggunakan papan ketik.
When Saya memilih tiket dan memulai triase manual tanpa tetikus.
Then Fokus mengikuti urutan tindakan. Saya dapat memilih jalur manual dan mengenali kesalahan tanpa bergantung pada warna.
```

## AC-07.06 | Layanan inti gagal

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-NFR-02-A, NXAC-SEC-11-A.

```gherkin
Given Pengujian mensimulasikan autentikasi, basis data, atau audit tidak sehat.
When Peninjau mencoba melanjutkan triase manual.
Then Sistem menahan perubahan yang tidak dapat diotorisasi atau disimpan secara utuh dan tidak memberi bukti sukses palsu. Percobaan ulang mengikuti batas yang disetujui.
```

## AC-09.02 | Menugaskan secara manual

**Cerita:** [US-09](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given Tiket berada di Manual Triage dan saya mempunyai hak penugasan.
When Saya memilih kategori, antrean, dan PIC aktif dari versi tiket terkini, melengkapi alasan, lalu mengonfirmasi.
Then Sistem memeriksa ulang versi dan izin. Keputusan eksplisit mengubah tiket menjadi Assigned. Tiket, keputusan, event, audit, dan bukti tersimpan bersama.
```

## AC-09.03 | Memilih kombinasi yang dilarang

**Cerita:** [US-09](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given Kategori dan antrean aktif tetapi pasangannya tidak tercantum di panduan.
When Saya mencoba menugaskan tiket.
Then Sistem menolak kombinasi tersebut. Tiket tetap Manual Triage.
```

## AC-09.05 | Penugasan oleh pihak tanpa hak

**Cerita:** [US-09](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A, NXAC-SEC-03-A.

```gherkin
Given Saya dapat membaca tiket tetapi tidak mempunyai izin penugasan.
When Saya mencoba memilih PIC dan menyimpan penugasan.
Then Sistem menolak tindakan. Status dan penanggung jawab tidak berubah.
```

## AC-10.01 | Memulai pekerjaan

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Tiket Assigned ditugaskan kepada saya sebagai PIC aktif.
When Saya memulai pekerjaan.
Then Status menjadi In Progress. Riwayat mencatat waktu mulai dan pelakunya.
```

## AC-10.02 | Menunggu informasi

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Saya sedang mengerjakan tiket In Progress dan membutuhkan informasi tambahan.
When Saya memilih Waiting dan mengisi alasan.
Then Status menjadi Waiting. Sistem mencatat alasan dan awal waktu tunggu.
```

## AC-10.03 | Menunggu tanpa alasan

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Tiket saya berstatus In Progress.
When Saya memilih Waiting tanpa alasan.
Then Sistem meminta alasan. Status tetap In Progress.
```

## AC-10.04 | Melanjutkan pekerjaan

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Tiket saya berstatus Waiting dan informasi sudah tersedia.
When Saya melanjutkan pekerjaan.
Then Status kembali ke In Progress. Riwayat waktu tunggu tetap tersimpan.
```

## AC-10.05 | Menyerahkan hasil

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A, NXAC-FR-03-B.

```gherkin
Given Saya PIC tiket In Progress.
When Saya menyertakan ringkasan bukti dan menandai pekerjaan selesai.
Then Tiket menjadi Resolved. Sistem mencatat waktu penyelesaian pertama dan menunggu verifikasi lead.
```

## AC-10.06 | Menyelesaikan tanpa bukti

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Saya sedang mengerjakan tiket In Progress.
When Saya memilih Resolved tanpa ringkasan bukti.
Then Sistem meminta bukti dan mempertahankan status In Progress.
```

## AC-10.07 | Mengubah tiket PIC lain

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A, NXAC-SEC-03-A.

```gherkin
Given Tiket Assigned menjadi tanggung jawab PIC lain.
When Saya mencoba memulai pekerjaan pada tiket tersebut.
Then Sistem menolak perubahan. PIC dan status tiket tetap sama.
```

## AC-10.08 | Menambahkan catatan

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A, NXAC-SEC-06-A.

```gherkin
Given Saya PIC yang ditugaskan pada tiket aktif.
When Saya menambahkan catatan teks yang diizinkan.
Then Catatan muncul pada riwayat pihak yang berhak. Sistem mempertahankan catatan sebelumnya dan tidak membuka tautan secara otomatis.
```

## AC-10.09 | Perubahan status melewati tahap

**Cerita:** [US-10](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given PIC berwenang atas tiket Assigned atau Waiting.
When PIC mencoba langsung mengubah status menjadi Resolved.
Then Sistem menolak perpindahan yang tidak diizinkan. Status, waktu penyelesaian dan peristiwa bisnis tetap sama.
```

## AC-11.01 | Memverifikasi penyelesaian

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-B.

```gherkin
Given Saya lead atau validator yang berwenang. Tiket Resolved memiliki bukti dan saya memenuhi aturan pemisahan tugas yang berlaku.
When Saya memeriksa hasil dan mencatat alasan atau referensi verifikasi.
Then Tiket menjadi Closed. Waktu penutupan tercatat terpisah dari waktu penyelesaian pertama.
```

## AC-11.02 | Meminta perbaikan kepada PIC

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Tiket berstatus Resolved dan PIC lama masih berhak mengerjakannya.
When Saya mengembalikan tiket dengan alasan perbaikan.
Then Tiket kembali ke In Progress dengan PIC yang sama. Riwayat penyelesaian pertama tetap ada.
```

## AC-11.03 | PIC lama kehilangan akses

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Hasil perlu diperbaiki dan PIC lama tidak lagi berwenang.
When Saya mengembalikan tiket Resolved disertai alasan.
Then Tiket kembali ke Manual Triage dan memerlukan keputusan penugasan baru.
```

## AC-11.04 | Membuka kembali tiket

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A, NXAC-FR-03-B.

```gherkin
Given Saya lead yang berhak membuka tiket Closed.
When Saya mencantumkan alasan dan membuka kembali tiket.
Then Tiket menjadi Manual Triage. Riwayat, waktu penugasan pertama, dan ketentuan SLA awal tetap ada.
```

## AC-11.05 | Membatalkan tiket aktif

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Saya lead yang berwenang. Tiket belum Resolved, Closed, atau Cancelled.
When Saya mengisi alasan pembatalan dan mengonfirmasi.
Then Tiket menjadi Cancelled dan alasan pembatalan tercatat.
```

## AC-11.06 | Membuka tiket yang dibatalkan

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Tiket sudah berstatus Cancelled.
When Saya mencoba membuka atau menugaskan tiket kembali.
Then Sistem menolak tindakan. Cancelled adalah status akhir.
```

## AC-11.07 | PIC menutup hasil sendiri

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-B.

```gherkin
Given Saya hanya memiliki peran PIC dan sudah menyerahkan hasil.
When Saya mencoba menutup tiket Resolved.
Then Sistem menolak penutupan. Tiket tetap menunggu verifikasi lead yang berwenang.
```

## AC-11.08 | Membuka kembali tanpa alasan

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Saya lead dan tiket sudah Closed.
When Saya mencoba membuka kembali tiket tanpa alasan.
Then Sistem meminta alasan dan mempertahankan status Closed.
```

## AC-11.09 | Membatalkan tiket tanpa alasan

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A.

```gherkin
Given Lead berwenang dan tiket dalam status yang bisa dibatalkan.
When Lead mengonfirmasi pembatalan tanpa alasan.
Then Sistem menolak pembatalan. Status awal dan penugasan tetap berlaku. Tidak ada event pembatalan sukses.
```

## AC-11.10 | Satu akun merangkap PIC dan lead

**Cerita:** [US-11](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-B, NXAC-SEC-03-A.

```gherkin
Given PIC juga memiliki peran lead. Aturan pemisahan tugas yang berlaku untuk antrean sudah ditetapkan.
When Akun tersebut mencoba memverifikasi tiket yang ia kerjakan sendiri.
Then Sistem menerapkan kebijakan yang disetujui. Bila verifikasi sendiri dilarang, tiket tetap Resolved untuk validator lain. Bila diizinkan, aktor dan dasar izin tercatat pada penutupan.
```

## AC-12.01 | Mengalihkan penugasan aktif

**Cerita:** [US-12](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-B, NXAC-FR-06-A.

```gherkin
Given Tiket berstatus Assigned atau In Progress. Saya berwenang di antrean asal dan tujuan.
When Saya memilih tujuan yang sah, PIC aktif, dan alasan pengalihan.
Then PIC berubah tetapi status kerja, waktu penugasan pertama, dan ketentuan SLA awal tetap sama.
```

## AC-12.02 | Mengalihkan tiket yang menunggu

**Cerita:** [US-12](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-B, NXAC-FR-06-A.

```gherkin
Given Tiket Waiting belum berubah dan saya berhak di antrean asal dan tujuan.
When Saya memilih tujuan yang sah, PIC aktif, dan alasan pengalihan.
Then Status tetap Waiting. Waktu penugasan pertama, ketentuan SLA awal, dan riwayat menunggu tidak berubah.
```

## AC-12.03 | Tidak berhak di antrean tujuan

**Cerita:** [US-12](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A, NXAC-SEC-03-A.

```gherkin
Given Saya hanya berwenang di antrean asal.
When Saya mencoba mengalihkan tiket ke antrean lain.
Then Sistem menolak pengalihan. Penugasan dan status lama tetap berlaku.
```

## AC-12.04 | Mengalihkan tanpa alasan

**Cerita:** [US-12](../user-story.md) · **Kriteria PRD:** NXAC-FR-03-A, NXAC-FR-06-A.

```gherkin
Given Tiket sedang dikerjakan dan PIC pengganti memenuhi syarat.
When Saya mengonfirmasi pengalihan tanpa alasan.
Then Sistem meminta alasan dan mempertahankan PIC saat ini.
```

## AC-12.05 | Mengalihkan dari versi lama

**Cerita:** [US-12](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B, NXAC-FR-03-B.

```gherkin
Given Peninjau berwenang. Tiket sudah berubah setelah ia membuka halaman.
When Peninjau mengirim pengalihan menggunakan versi lama.
Then Sistem menolak karena konflik. Status, PIC dan waktu penugasan pertama yang terkini tetap berlaku. Tidak ada pengalihan atau audit sukses kedua.
```

## AC-13.01 | Mengukur waktu penugasan

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A.

```gherkin
Given Saya memiliki izin laporan. Sebagian tiket sudah ditugaskan dan sebagian masih terbuka.
When Saya membuka laporan waktu penugasan pertama.
Then Laporan memuat median dan persentil ke-90 waktu penugasan serta jumlah tiket yang belum ditugaskan. Tiket terbuka tidak dihitung sebagai nol.
```

## AC-13.03 | Membedakan penyelesaian dan penutupan

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A, NXAC-FR-07-B.

```gherkin
Given PIC sudah menyelesaikan pekerjaan tetapi lead belum memverifikasinya.
When Saya meninjau metrik penyelesaian.
Then Laporan membedakan Resolved dari Closed. Jika kebijakan SLA belum disetujui, laporan menampilkan N/A.
```

## AC-13.04 | Mengakses rincian di luar izin

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-SEC-02-A, NXAC-SEC-09-A.

```gherkin
Given Saya hanya berhak melihat ringkasan satu antrean.
When Saya mencoba mengunduh data mentah atau membaca antrean lain.
Then Sistem membatasi laporan pada ringkasan yang diizinkan dan tidak menyediakan ekspor data mentah.
```

## AC-13.05 | Ringkasan cocok dengan riwayat acuan

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A, NXAC-NFR-05-A.

```gherkin
Given Data simulasi mencakup peristiwa kelayakan, penerimaan, penugasan, pengalihan beralasan, perubahan status, penyelesaian dan pembukaan kembali.
When Bandingkan ringkasan per periode dengan peristiwa sumber dan hitungan manual.
Then Jumlah boleh ditelusuri ke peristiwa unik tanpa duplikasi dan tetap agregat. Tiket terbuka atau hasil belum pasti ditampilkan terpisah.
```

## AC-13.06 | Uji beban alur manual

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-NFR-03-A.

```gherkin
Given Profil beban dan batas data untuk P0A telah ditetapkan. Data simulasi mewakili peran dan antrean yang diuji.
When Jalankan alur privat melalui browser dan API pada profil itu. Ukur waktu respons p95, kesalahan, kapasitas dan pekerjaan tertunda.
Then Hasil dan batas payload terdokumentasi serta dibandingkan dengan ambang yang disetujui. Jika ambang masih terbuka, laporan belum menyatakan lulus.
```

## AC-14.01 | Membaca jejak keputusan

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-FR-08-A, NXAC-SEC-08-A.

```gherkin
Given Saya auditor dengan izin pada organisasi terkait.
When Saya meninjau penugasan yang sudah tersimpan.
Then Saya melihat informasi pelaku, waktu, tindakan, hasil, dan referensi bukti sesuai kewenangan. Data rahasia tidak ditampilkan.
```

## AC-14.02 | Mengubah catatan audit

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-FR-08-A, NXAC-SEC-08-B.

```gherkin
Given Saya hanya memiliki hak baca audit.
When Saya mencoba menyunting atau menghapus catatan.
Then Sistem menolak perubahan dan mempertahankan riwayat.
```

## AC-14.03 | Memeriksa transaksi yang gagal

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-FR-08-B, NXAC-SEC-08-B.

```gherkin
Given Penyimpanan keputusan dibatalkan sebelum transaksi selesai.
When Saya memeriksa tiket, jejak audit, dan bukti transaksi.
Then Tidak ada perubahan bisnis sebagian, catatan sukses palsu, atau bukti keberhasilan.
```

## AC-14.04 | Membatasi akses admin

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-SEC-03-A.

```gherkin
Given Saya admin konfigurasi tanpa izin membaca isi tiket.
When Saya mencoba membuka isi laporan melalui menu pengelolaan.
Then Sistem tidak memberikan akses ke isi tiket atas dasar peran admin saja.
```

## AC-14.05 | Auditor membuka organisasi lain

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-FR-08-B, NXAC-SEC-02-A.

```gherkin
Given Auditor hanya memiliki izin audit pada organisasi A.
When Auditor membuka audit untuk organisasi B melalui tautan atau kueri langsung.
Then Sistem tidak mengungkap isi, identitas pelaku, referensi, atau jumlah catatan B.
```

## AC-14.06 | Memulihkan cadangan dengan data simulasi

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-FR-08-B, NXAC-NFR-02-B, NXAC-SEC-08-B, NXAC-SEC-09-B.

```gherkin
Given Cadangan memuat data sebelum penghapusan dan pencabutan peran. Target RPO dan RTO sudah disepakati untuk uji.
When Pulihkan ke lingkungan terisolasi dan cocokkan penanda penghapusan, cakupan peran serta organisasi, audit, dan bukti transaksi. Rehearsal juga memakai versi aplikasi yang kompatibel.
Then Data yang sudah dihapus tidak muncul kembali. Akses yang dicabut tetap tertutup. State, audit, dan bukti cocok. Waktu dan kehilangan data diukur terhadap RTO/RPO sebelum akses dibuka kembali.
```

## AC-14.07 | Peringatan untuk operasi manual

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-NFR-05-A, NXAC-SEC-11-A.

```gherkin
Given Simulasi menghasilkan pekerjaan tertunda, kegagalan penyimpanan, atau audit tidak lengkap. Penanggung jawab sudah ditetapkan.
When Pantau sinyal dan jalankan panduan penanganan untuk tiap kondisi.
Then Peringatan sampai ke penanggung jawab, mencatat informasi minimum dan tindakan yang dapat dilakukan. Ringkasan dapat direkonsiliasi dengan peristiwa sumber tanpa detail tiket mentah.
```

## AC-14.08 | Kebijakan pengelolaan data

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-NFR-05-B, NXAC-SEC-09-A.

```gherkin
Given Tersedia daftar tempat penyimpanan untuk tiket, bukti, audit, log, dan cadangan serta tempat lain bila diaktifkan.
When Pemilik memeriksa tujuan, klasifikasi, lokasi, pihak yang boleh mengakses, masa simpan, penahanan, ekspor, penghapusan, dan pemulihan.
Then Aturan per tempat penyimpanan tercatat sesuai keputusan yang berwenang. Data nyata dan alur opsional mengikuti izin tujuan masing-masing.
```

## AC-14.09 | Penghentian dan pemulihan insiden

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-SEC-11-B, NXAC-NFR-01-B.

```gherkin
Given Latihan simulasi menunjukkan dugaan akses lintas organisasi atau gangguan audit.
When Hentikan jalur terdampak, simpan bukti minimum, pulihkan build yang sah, uji ulang, dan catat keputusan pembukaan kembali.
Then Jalur terdampak tetap ditahan sampai kontrol dan persetujuan dipenuhi. Jalur manual hanya berlanjut jika akses, data, dan audit tetap sehat. Temuan kontrol Critical atau High yang masih terbuka menahan tahap terkait.
```

## AC-15.03 | Situs publik belum tersedia

**Cerita:** [US-15](../user-story.md) · **Kriteria PRD:** NXAC-FR-09-B.

```gherkin
Given Tim belum menyetujui peluncuran situs publik.
When Saya membuka alamat masuk privat yang sah.
Then Saya dapat masuk melalui jalur privat tanpa harus mengunjungi situs publik.
```

## AC-16.01 | Dua keputusan pada versi sama

**Cerita:** [US-16](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B, NXAC-SEC-08-A.

```gherkin
Given Dua peninjau membuka versi tiket yang sama.
When Keduanya mengonfirmasi PIC berbeda secara bersamaan.
Then Satu penugasan sah tersimpan dengan event, audit, dan bukti. Keputusan yang kalah ditolak karena konflik tanpa event, audit, maupun bukti sukses. Peninjau memuat ulang sebelum memilih lagi.
```

## AC-16.02 | Mengulangi keputusan identik

**Cerita:** [US-16](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B, NXAC-NFR-02-A.

```gherkin
Given Keputusan sudah tersimpan dan izin saya masih berlaku.
When Saya mengirim ulang tindakan dengan kunci dan isi yang sama selama masa berlaku.
Then Sistem memberikan bukti semula tanpa membuat penugasan atau riwayat sukses kedua.
```

## AC-16.03 | Isi tindakan berubah

**Cerita:** [US-16](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B.

```gherkin
Given Kunci transaksi telah dipakai untuk menugaskan satu PIC.
When Saya memakai kunci yang sama untuk PIC berbeda.
Then Sistem menolak karena isi berbeda. Keputusan awal tetap berlaku.
```

## AC-18.01 | Mencabut keanggotaan

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-A, NXAC-SEC-01-B.

```gherkin
Given Saya admin yang berhak mengelola anggota.
When Saya menonaktifkan seorang anggota.
Then Anggota tersebut tidak dapat mengakses ruang kerja lagi. Perubahan izin tercatat dalam audit.
```

## AC-18.02 | Menolak tindakan dari tab lama

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-B, NXAC-SEC-01-B.

```gherkin
Given Peninjau masih membuka tiket saat hak penugasannya dicabut.
When Peninjau mengirim keputusan dari tab lama.
Then Sistem memeriksa izin terkini dan menolak keputusan. Data lama tidak memulihkan akses.
```

## AC-18.03 | Mencabut hak saat permintaan berjalan

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-B, NXAC-SEC-01-B.

```gherkin
Given Peninjau sudah mengirim keputusan tetapi sistem belum menyimpannya.
When Pencabutan keanggotaan, peran, atau hak antrean berlaku sebelum penyimpanan akhir.
Then Sistem memeriksa ulang ketiganya. Tidak ada pengubahan status atau PIC, event, audit sukses, maupun bukti transaksi bagi keputusan yang ditolak.
```

## AC-18.04 | Akses yang dicabut sudah terbuka di peramban

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-FR-01-B, NXAC-SEC-01-B.

```gherkin
Given Anggota masih melihat isi tiket dan data tersimpan pada peramban.
When Admin mencabut hak. Anggota memakai tab lama, tombol kembali, atau mencoba memuat data kembali.
Then Tampilan privat yang sudah kehilangan izin dikosongkan sesuai kebijakan sesi. Cache atau tab lama tidak memulihkan isi maupun aksi pada tiket.
```

## AC-18.05 | Enkripsi dan rotasi kredensial

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-SEC-04-A, NXAC-SEC-04-B.

```gherkin
Given Lingkungan uji terpisah memiliki kredensial simulasi dan cadangan yang dienkripsi.
When Periksa enkripsi saat pengiriman dan penyimpanan. Ganti atau cabut kredensial lama lalu lakukan pemulihan terisolasi.
Then Kredensial lama ditolak. Kredensial baru tidak terlihat di log atau data uji. Pemulihan tidak memperluas hak akses.
```

## AC-18.06 | Asal dan integritas build

**Cerita:** [US-18](../user-story.md) · **Kriteria PRD:** NXAC-SEC-10-A, NXAC-SEC-10-B.

```gherkin
Given Build uji menggunakan data simulasi, dependensi dan CI dengan versi terkunci, dan hak akses minimum.
When Periksa referensi build, pemindaian, daftar komponen, hasil uji, tanda tangan atau bukti asal, serta kecocokan versi dan rencana pemulihan.
Then Digest build dapat dicocokkan dengan hasil pemeriksaan dan bukti yang disetujui. Build yang belum memenuhi syarat tidak dipromosikan.
```

## AC-20.01 | Bukti ditemukan setelah koneksi putus

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B, NXAC-NFR-02-A.

```gherkin
Given Saya mengirim laporan tetapi tidak menerima respons. Izin saya masih aktif.
When Saya memeriksa bukti dengan akun, operasi, dan kunci transaksi yang sama.
Then Sistem menampilkan bukti transaksi yang sudah tersimpan. Tidak ada tiket kedua.
```

## AC-20.02 | Bukti belum ditemukan

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B.

```gherkin
Given Saya belum menerima konfirmasi pengiriman.
When Pemeriksaan bukti tidak menemukan hasil yang dapat saya lihat.
Then Hasil tetap belum terkonfirmasi. Sistem tidak menganggap transaksi gagal atau membuat tiket baru secara otomatis.
```

## AC-20.03 | Mengirim ulang secara aman

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B.

```gherkin
Given Pemeriksaan belum memberi kepastian. Kebijakan masih mengizinkan percobaan ulang.
When Saya mengirim isi yang sama dengan kunci semula.
Then Sistem menyimpan paling banyak satu tiket. Jika transaksi awal berhasil, saya menerima bukti semula.
```

## AC-20.04 | Hak melihat bukti dicabut

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B, NXAC-FR-01-B.

```gherkin
Given Saya pernah mengirim keputusan tetapi akses saya sudah dicabut.
When Saya memeriksa bukti dari sesi lama.
Then Sistem tidak mengungkap isi atau referensi yang sudah di luar izin saya.
```

## AC-20.05 | Batas pengiriman ulang berakhir

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B, NXAC-NFR-02-A.

```gherkin
Given Hasil belum terkonfirmasi dan masa percobaan ulang sudah habis.
When Saya mencoba mengirim tindakan lama lagi dengan kunci semula.
Then Sistem menahan percobaan ulang dan tidak membuat tiket atau penugasan baru. Hasil diperiksa melalui prosedur rekonsiliasi yang berlaku.
```

## AC-20.06 | Respons penugasan terputus setelah tersimpan

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B, NXAC-FR-02-B, NXAC-NFR-02-A.

```gherkin
Given Peninjau sah kehilangan respons setelah mengirim keputusan. Server telah menyelesaikan transaksi.
When Peninjau memeriksa bukti menggunakan akun, operasi, dan kunci semula. Bila perlu, ulangi isi identik dalam batas kebijakan.
Then Bukti menunjukkan keputusan yang sudah tersimpan. Status, PIC, event, dan audit sukses terjadi satu kali. Pemeriksaan bukti sendiri tidak mengubah data.
```

## AC-20.07 | Bukti transaksi lintas organisasi

**Cerita:** [US-20](../user-story.md) · **Kriteria PRD:** NXAC-FR-02-B, NXAC-SEC-02-A.

```gherkin
Given Kunci tindakan yang sama dipakai pada dua organisasi simulasi.
When Pelapor meminta bukti untuk operasi atau organisasi di luar haknya.
Then Bukti masing-masing tetap terikat kepada organisasi, pelaku, operasi, dan izin saat ini. Tidak ada hasil atau petunjuk objek dari organisasi lain.
```
