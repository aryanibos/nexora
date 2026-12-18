# P0V | Evaluasi

> **Status:** Proyeksi BA Draft; belum disetujui atau diuji.

Sumber: [Workbook BA v0.2](../../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx), sheet Acceptance Criteria. Isi Given/When/Then mengutip sel sumber. [Daftar User Stories](../user-story.md).

## AC-13.02 | Membandingkan dua kelompok

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-B.

```gherkin
Given Kelompok dan aturan kelayakan ditetapkan sebelum uji coba.
When Saya meninjau hasil kelompok berbantuan AI.
Then Kasus tanpa saran atau yang melewati batas waktu tetap masuk kelompok awal. Laporan memuat versi definisi, karakteristik kasus, jumlah yang memenuhi syarat dan yang dianalisis, serta data hilang dan hasil belum diketahui secara terpisah.
```

## AC-13.09 | Ketepatan rute dan salah penugasan

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A, NXAC-FR-07-B.

```gherkin
Given Label kategori dan antrean ditetapkan secara independen. Ada saran valid, abstensi, perpindahan karena salah tujuan, dan perpindahan karena beban kerja.
When Hitung M02, M03, dan M05 dari data acuan, lalu bandingkan dengan laporan.
Then M02 memakai saran valid yang berlabel. M03 menghitung tiap tiket salah tujuan sekali dan memisahkan pembagian beban kerja. M05 memperlihatkan cakupan dan abstensi. Jumlah tiap kelompok dapat diperiksa.
```

## AC-13.10 | Biaya per tiket dan cakupan data

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-A, NXAC-FR-07-B, NXAC-NFR-03-B.

```gherkin
Given Dua kelompok memiliki data biaya penyedia, infrastruktur, percobaan ulang, jam kerja, pengerjaan ulang, pelatihan, dan dukungan. Ada data belum lengkap.
When Cocokkan M08 dan M12 dengan data acuan serta versi definisi yang terkunci.
Then Biaya per tiket memakai jumlah tiket yang memenuhi syarat. Biaya awal tampil terpisah. Kasus tak lengkap, jumlah yang dianalisis, dan ketidakpastian hasil terlihat.
```

## AC-13.11 | Definisi dan sasaran ditetapkan sebelum uji coba

**Cerita:** [US-13](../user-story.md) · **Kriteria PRD:** NXAC-FR-07-B.

```gherkin
Given Data proses awal tersedia dan tim belum melihat hasil kelompok uji.
When Catat definisi M01 sampai M13, target, batas biaya, kelompok, durasi, dan jumlah kasus sesuai rencana uji.
Then Versi yang disetujui terkunci sebelum hasil terlihat. Jika data belum memadai, status evaluasi belum konklusif.
```
