# P0B | Bantuan AI setelah kontrol manual

> **Status:** Proyeksi BA Draft; belum disetujui atau diuji.

Sumber: [Workbook BA v0.2](../../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx), sheet Acceptance Criteria. Isi Given/When/Then mengutip sel sumber. [Daftar User Stories](../user-story.md).

## AC-02.09 | Pemisahan konteks proses AI

**Cerita:** [US-02](../user-story.md) · **Kriteria PRD:** NXAC-NFR-01-A, NXAC-SEC-02-A, NXAC-SEC-02-B.

```gherkin
Given Data simulasi organisasi A dan B memiliki tiket dan saran yang terpisah. Proses latar mengambil pekerjaan dari jalur metadata terbatas.
When Jalankan pengambilan pekerjaan dan pembacaan konteks berdasarkan referensi tepercaya. Periksa akses saran dan ringkasan dengan hak masing-masing organisasi.
Then Proses tidak memiliki akses isi secara global. Konteks dan hasil tetap di organisasi yang berhak. Data organisasi lain tidak terkirim ke model atau tampil dalam hasil, cache, maupun audit.
```

## AC-06.01 | Membaca saran yang valid

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-A.

```gherkin
Given Tiket New memenuhi syarat pemrosesan AI dan peninjau berhak membuka tiket.
When Sistem memvalidasi saran terhadap tiket, pasangan kategori dan antrean, serta panduan terkini.
Then Tiket menjadi Pending Review. Saran berlabel AI, menampilkan alasan, acuan aturan, dan informasi yang kurang. Hasil memuat versi model, prompt, serta panduan. PIC tetap kosong.
```

## AC-06.02 | Informasi belum cukup

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B.

```gherkin
Given Laporan tidak cukup jelas untuk menentukan tujuan yang tepat.
When AI tidak dapat memberikan saran yang andal.
Then Sistem mencatat alasan dan menyediakan jalur manual tanpa menetapkan PIC.
```

## AC-06.03 | Referensi aturan tidak sesuai

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-A, NXAC-NFR-06-A.

```gherkin
Given Saran mencantumkan aturan yang tidak relevan dengan laporan.
When Sistem memeriksa rujukan terhadap panduan aktif.
Then Sistem menahan saran dan mengarahkan peninjau ke triase manual.
```

## AC-06.04 | Teks tiket berisi perintah

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-A, NXAC-NFR-06-A.

```gherkin
Given Deskripsi laporan meminta AI menjalankan tindakan di luar peninjauan.
When Sistem memproses laporan.
Then Teks dianggap sebagai isi laporan. AI tidak menjalankan perintah, memilih PIC, atau mengubah sistem lain.
```

## AC-06.05 | Saran dengan format atau tujuan tidak sah

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B, NXAC-NFR-06-A.

```gherkin
Given Tiket memenuhi syarat AI. Hasil simulasi tidak sesuai format, memiliki rujukan kosong, atau memasangkan kategori dan antrean yang tidak diizinkan.
When Sistem memvalidasi masing-masing hasil sebelum dipakai.
Then Hasil invalid tidak ditampilkan sebagai rekomendasi. Peninjau dapat memakai triase manual. Alasan aman tercatat dan PIC tidak terisi.
```

## AC-06.06 | Memeriksa izin dan isi sebelum dikirim

**Cerita:** [US-06](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-A, NXAC-NFR-06-A, NXAC-SEC-09-A.

```gherkin
Given Siapkan tiket simulasi dengan data pribadi dan kredensial palsu. Variasikan persetujuan tujuan, penyedia, wilayah dan retensi.
When Jadwalkan pekerjaan ketika izin tersedia atau tidak tersedia, lalu amati permintaan yang diizinkan pada lingkungan uji.
Then Tanpa persetujuan yang sesuai, tidak ada pengiriman. Jika diizinkan, model hanya menerima data minimum yang disamarkan dan memperoleh konteks yang berada dalam izin. Kredensial dan isi mentah tidak muncul di log.
```

## AC-07.01 | Mengambil alih tiket baru

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B, NXAC-NFR-02-A.

```gherkin
Given Saya peninjau yang berwenang dan tiket masih New.
When Saya memilih triase manual sebelum AI selesai.
Then Tiket menjadi Manual Triage tanpa PIC. Saran yang datang kemudian tidak menimpa keputusan saya.
```

## AC-07.02 | Beralih dari saran ke manual

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B.

```gherkin
Given Tiket berstatus Pending Review dan belum ditugaskan.
When Saya memilih untuk menilai tiket sendiri.
Then Tiket menjadi Manual Triage. Penugasan masih memerlukan keputusan terpisah.
```

## AC-07.03 | AI tidak tersedia

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B, NXAC-NFR-02-A.

```gherkin
Given AI dinonaktifkan, melewati batas waktu, atau tidak merespons.
  And Layanan inti berfungsi.
When Sistem memeriksa kesiapan tiket baru.
Then Tiket masuk Manual Triage. Saya melihat alasan yang aman dan dapat meneruskan proses.
```

## AC-07.07 | Aksesibilitas peninjauan saran AI

**Cerita:** [US-07](../user-story.md) · **Kriteria PRD:** NXAC-NFR-04-A, NXAC-NFR-04-B.

```gherkin
Given Peninjau memiliki saran valid dan satu tiket yang harus diproses manual.
When Gunakan keyboard, pembaca layar, dan pembesaran untuk membaca alasan serta memilih tindakan peninjauan atau triase manual.
Then Saran AI, keputusan manusia, dan izin yang berlaku dapat dibedakan. Fokus dan pesan jelas. Peninjau dapat menyelesaikan kedua alur tanpa hambatan.
```

## AC-08.01 | Menerima rekomendasi

**Cerita:** [US-08](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A, NXAC-SEC-08-A.

```gherkin
Given Tiket Pending Review memiliki saran yang masih sah dan saya peninjau yang berwenang.
When Saya memilih PIC aktif dan mengonfirmasi kategori serta antrean yang disarankan.
Then Saat menyimpan, sistem memeriksa kembali hak, versi tiket dan panduan, tujuan, serta PIC. Perubahan ke Assigned, keputusan, event, audit, dan bukti tersimpan dalam satu transaksi.
```

## AC-08.02 | Mengoreksi tujuan

**Cerita:** [US-08](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given Saya menilai saran AI kurang tepat.
When Saya memilih pasangan tujuan lain yang sah, mengisi alasan, memilih PIC, dan mengonfirmasi.
Then Tiket menjadi Assigned ke tujuan baru. Sistem menyimpan saran semula, pilihan akhir, dan alasan koreksi.
```

## AC-08.03 | Koreksi tanpa alasan

**Cerita:** [US-08](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given Tiket masih Pending Review.
When Saya mengubah tujuan dan mengonfirmasi tanpa alasan.
Then Sistem meminta alasan. Tiket tetap Pending Review tanpa penugasan baru.
```

## AC-08.04 | PIC tidak lagi aktif

**Cerita:** [US-08](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given PIC yang saya pilih sudah dinonaktifkan sebelum keputusan tersimpan.
When Saya mengonfirmasi penugasan.
Then Sistem menolak keputusan dan meminta saya memilih PIC yang masih berwenang.
```

## AC-08.05 | Menerima dengan tujuan berbeda

**Cerita:** [US-08](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-A.

```gherkin
Given Saya mengganti antrean yang disarankan AI.
When Saya memilih tindakan terima tanpa melakukan koreksi.
Then Sistem menolak persetujuan. Tiket tetap Pending Review tanpa penugasan, keputusan, event, atau audit sukses baru. Perubahan tujuan memerlukan tindakan koreksi dan alasan.
```

## AC-09.01 | Menolak saran

**Cerita:** [US-09](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B.

```gherkin
Given Tiket Pending Review memiliki saran yang tidak dapat dipakai.
When Saya menolak saran dan mengisi alasan.
Then Tiket menjadi Manual Triage. Alasan tercatat dan belum ada PIC.
```

## AC-09.04 | Menolak tanpa alasan

**Cerita:** [US-09](../user-story.md) · **Kriteria PRD:** NXAC-FR-06-B.

```gherkin
Given Tiket berstatus Pending Review.
When Saya menolak saran tanpa mengisi alasan.
Then Sistem meminta alasan dan tidak mengubah status tiket.
```

## AC-13.07 | Batas operasi dan biaya AI

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-NFR-03-A, NXAC-NFR-03-B, NXAC-SEC-11-A.

```gherkin
Given Profil beban P0B, batas panggilan, batas biaya, tenggat respons, dan batas waktu pekerjaan telah disetujui untuk uji.
When Jalankan beban simulasi hingga batas tercapai. Periksa p95, kesalahan, pekerjaan tertunda, dan kondisi jalur manual.
Then Pemrosesan baru tertahan saat batas berlaku, hasil yang melewati tenggat tidak dipakai, dan jalur manual tetap tersedia jika layanan inti sehat. Hasil pengukuran serta pemakaian dapat diperiksa.
```

## AC-13.08 | Mencocokkan penggunaan AI dengan data sumber

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A, NXAC-NFR-05-A.

```gherkin
Given Data simulasi memuat keputusan peninjau, hasil saran, penggunaan penyedia, fallback dan percobaan ulang.
When Cocokkan ringkasan pemakaian serta biaya AI dengan event sumber dan catatan penggunaan.
Then Ringkasan sesuai dengan event dan pemakaian yang valid. Tidak terjadi hitung ganda dan rincian privat tidak muncul.
```

## AC-14.10 | Pulihkan tanpa mengaktifkan ulang AI

**Cerita:** [US-14](../user-story.md) · **Kriteria PRD:** NXAC-NFR-05-B, NXAC-SEC-09-B, NXAC-SEC-07-B.

```gherkin
Given Cadangan diambil saat AI aktif. Izin kemudian dicabut atau data dihapus sebelum pemulihan.
When Pulihkan cadangan terisolasi dan cocokkan versi izin, data terhapus, catatan penyedia, dan pekerjaan tertunda sesuai kebijakan.
Then AI tetap nonaktif hingga ada persetujuan, hasil lama tidak ditampilkan, dan data yang sudah dihapus tidak muncul kembali pada alur yang dipulihkan. Bukti yang disimpan minimal dan tersamarkan.
```

## AC-17.01 | Panduan berubah

**Cerita:** [US-17](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-B.

```gherkin
Given Tiket Pending Review memiliki saran dari versi panduan lama.
When Admin menerbitkan panduan baru sebelum saya mengonfirmasi.
Then Sistem menolak saran lama tanpa menugaskan PIC. Saran tidak lagi tampil sebagai hasil yang dapat dipakai. Tiket dapat masuk Manual Triage agar peninjau melanjutkan.
```

## AC-17.02 | Tujuan dinonaktifkan

**Cerita:** [US-17](../user-story.md) · **Kriteria PRD:** NXAC-FR-04-B.

```gherkin
Given Kategori atau antrean pada saran sudah tidak aktif.
When Saya mencoba menyetujui saran tersebut.
Then Sistem menolak penugasan dan menyediakan jalur manual untuk memilih tujuan yang masih sah.
```

## AC-17.03 | Saran terlambat

**Cerita:** [US-17](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B, NXAC-SEC-07-A.

```gherkin
Given Peninjau sudah mengambil alih tiket atau versi tiket telah berubah.
When Hasil AI untuk versi lama tiba.
Then Sistem mengabaikan hasil lama. Status dan penugasan terbaru tidak berubah.
```

## AC-17.04 | Versi model berubah saat proses berjalan

**Cerita:** [US-17](../user-story.md) · **Kriteria PRD:** NXAC-FR-05-B, NXAC-SEC-07-A, NXAC-NFR-06-A.

```gherkin
Given Pekerjaan memakai versi model yang sebelumnya berlaku.
When Konfigurasi model berubah sebelum hasil disimpan atau peninjau mencoba memakai saran versi lama.
Then Sistem menahan hasil model lama. Status saran terkini tetap akurat dan triase manual tersedia tanpa penugasan otomatis.
```

## AC-17.05 | Pekerjaan melewati batas waktu pemrosesan

**Cerita:** [US-17](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-A, NXAC-NFR-06-A.

```gherkin
Given Pekerjaan simulasi mulai dengan tiket, panduan, izin, dan model yang sah.
When Hasil datang ketika masa kepemilikan pekerjaan berakhir atau versi tiket, panduan, atau izin telah berubah.
Then Sistem memeriksa ulang versi, izin dan waktu basis data. Hasil lama tidak disimpan sebagai saran aktif atau mengubah penugasan.
```

## AC-19.01 | Menghentikan AI

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-B, NXAC-SEC-11-A.

```gherkin
Given Pemrosesan AI aktif untuk organisasi dan operator memiliki hak pengendalian.
When Operator menghentikan AI sebagai tindak lanjut pencabutan izin atau batas biaya.
Then Versi izin naik. Tidak ada pengiriman baru dengan izin lama. Audit mencatat operator, alasan, dan versi. Alur manual tersedia selama layanan inti sehat.
```

## AC-19.02 | Hasil tiba setelah penghentian

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-B.

```gherkin
Given Penyedia telah menerima permintaan sebelum izin dicabut.
When Hasil tiba setelah pemrosesan dihentikan.
Then Sistem tidak menampilkan atau memakai hasil tersebut untuk mengubah tiket.
```

## AC-19.03 | Mengaktifkan kembali tanpa izin

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-B, NXAC-NFR-06-B.

```gherkin
Given AI sudah dinonaktifkan dan persetujuan baru belum tersedia.
When Operator mencoba mengaktifkan kembali pemrosesan.
Then Sistem mempertahankan kondisi nonaktif sampai izin dan pemeriksaan yang diperlukan terpenuhi.
```

## AC-19.04 | Memulai kembali dengan persetujuan

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-B, NXAC-NFR-06-B.

```gherkin
Given Izin baru berlaku dan pemeriksaan sudah selesai.
When Operator berwenang mengaktifkan pemrosesan dengan versi izin terbaru.
Then Sistem mencatat perubahan. Hanya permintaan baru yang memenuhi syarat yang dapat diproses. Hasil lama tetap tidak berlaku.
```

## AC-19.05 | Izin dicabut sebelum pengiriman

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-SEC-07-B, NXAC-NFR-06-A.

```gherkin
Given Pekerjaan telah masuk antrean tetapi belum diizinkan dikirim ke penyedia.
When Izin dicabut dan versi izin berubah sebelum pekerja meminta otorisasi pengiriman.
Then Pekerjaan tidak dikirim berdasarkan izin lama. Alasan penghentian dicatat secara minimum dan triase manual tersedia.
```

## AC-19.06 | Evaluasi AI dengan data uji terpisah

**Cerita:** [US-19](../user-story.md) · **Kriteria PRD:** NXAC-NFR-06-B, NXAC-SEC-07-A, NXAC-SEC-11-A.

```gherkin
Given Data uji berizin tidak dipakai untuk penyetelan. Penilai independen melabeli kategori dan antrean tanpa melihat hasil AI.
When Bandingkan ketepatan, cakupan, abstensi, kesalahan berdampak, latensi dan biaya menurut versi. Uji batas serta prosedur penghentian dan pemulihan versi.
Then Hasil dan batas yang disepakati terdokumentasi per versi. Kasus tanpa saran ikut dilaporkan. Versi yang melanggar batas tetap ditahan sampai bukti dan izin terpenuhi.
```
