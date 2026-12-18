# User Stories NEXORA

> **Status:** Proyeksi baca dari BA v0.2 (Draft). Workbook BA tetap sumber otoritatif; jangan menyunting kriteria hanya di sini.

Sumber: [NEXORA_BA_UserStory_AC_v0.2.xlsx](../../outputs/01a2837f-5f23-7920-a24d-f0b9442e6706/NEXORA_BA_UserStory_AC_v0.2.xlsx), sheet User Story. Kriteria berurut per fase di [Acceptance Criteria](acceptance-criteria.md).

## US-01 | Mengundang anggota tim

**Persona:** Admin  
**Tindakan:** mengundang anggota lewat akun terverifikasi dan menetapkan perannya  
**Nilai:** hanya penerima yang dituju yang bisa masuk ke ruang kerja tim  
**Modul:** FR-01 · **Konteks:** Akses · **Fase cerita:** P0A  
**AC sumber:** AC-01.01, AC-01.02, AC-01.03, AC-01.04, AC-01.05, AC-01.06, AC-01.07.

## US-02 | Memilih ruang kerja

**Persona:** Anggota  
**Tindakan:** memilih ruang kerja yang dapat saya akses dan beralih ke ruang kerja lain  
**Nilai:** tiket dan draf dari dua organisasi tetap terpisah  
**Modul:** FR-01 · **Konteks:** Akses · **Fase cerita:** P0A  
**AC sumber:** AC-02.01, AC-02.02, AC-02.03, AC-02.04, AC-02.05, AC-02.06, AC-02.07, AC-02.08, AC-02.09.

## US-03 | Mengirim laporan lewat web

**Persona:** Pelapor  
**Tindakan:** mengisi judul dan deskripsi, lalu menerima nomor tiket  
**Nilai:** saya bisa melacak laporan tanpa mengirimkannya dua kali  
**Modul:** FR-02 · **Konteks:** Web · **Fase cerita:** P0A  
**AC sumber:** AC-03.01, AC-03.02, AC-03.03, AC-03.04, AC-03.05, AC-03.06, AC-03.07, AC-03.08, AC-03.09.

## US-04 | Menerima laporan dari Telegram

**Persona:** Admin  
**Tindakan:** menerima laporan yang sengaja dikirim dari grup yang telah disetujui  
**Nilai:** tim dapat mencatat laporan tanpa mengambil seluruh riwayat percakapan  
**Modul:** FR-10 · **Konteks:** Telegram · **Fase cerita:** P1  
**AC sumber:** AC-04.01, AC-04.02, AC-04.03, AC-04.04, AC-04.05, AC-04.06, AC-04.07.

## US-05 | Menerbitkan panduan penyaluran tiket

**Persona:** Admin  
**Tindakan:** menentukan pasangan kategori dan antrean yang boleh dipakai, lalu menerbitkan versi panduan  
**Nilai:** peninjau bisa mengikuti aturan yang sama dan menelusuri perubahan aturan  
**Modul:** FR-04 · **Konteks:** Konfigurasi · **Fase cerita:** P0A  
**AC sumber:** AC-05.01, AC-05.02, AC-05.03, AC-05.04.

## US-06 | Meninjau saran AI

**Persona:** Peninjau  
**Tindakan:** memeriksa usulan kategori dan antrean beserta alasan dan acuan aturannya  
**Nilai:** saya bisa menilai dasar rekomendasi sebelum memilih penanggung jawab  
**Modul:** FR-05 · **Konteks:** AI · **Fase cerita:** P0B  
**AC sumber:** AC-06.01, AC-06.02, AC-06.03, AC-06.04, AC-06.05, AC-06.06.

## US-07 | Mengambil alih secara manual

**Persona:** Peninjau  
**Tindakan:** memulai triase manual saat saran belum ada, tidak dapat dipakai, atau tidak diperlukan  
**Nilai:** laporan dapat diproses tanpa menunggu layanan AI  
**Modul:** FR-05 · **Konteks:** Manual dan AI · **Fase cerita:** P0A+P0B  
**AC sumber:** AC-07.01, AC-07.02, AC-07.03, AC-07.04, AC-07.05, AC-07.06, AC-07.07.

## US-08 | Menerima atau mengoreksi saran

**Persona:** Peninjau  
**Tindakan:** memilih PIC lalu mengonfirmasi atau mengoreksi saran AI  
**Nilai:** tiket diberikan kepada orang yang tepat dengan keputusan yang dapat ditelusuri  
**Modul:** FR-06 · **Konteks:** AI · **Fase cerita:** P0B  
**AC sumber:** AC-08.01, AC-08.02, AC-08.03, AC-08.04, AC-08.05.

## US-09 | Menetapkan PIC secara manual

**Persona:** Peninjau  
**Tindakan:** menolak saran yang keliru bila ada, lalu memilih kategori, antrean, dan PIC secara manual  
**Nilai:** saya bisa meneruskan tiket yang memerlukan penilaian manusia  
**Modul:** FR-06 · **Konteks:** Manual dan AI · **Fase cerita:** P0A+P0B  
**AC sumber:** AC-09.01, AC-09.02, AC-09.03, AC-09.04, AC-09.05, AC-09.06.

## US-10 | Mengerjakan dan menyelesaikan tiket

**Persona:** PIC  
**Tindakan:** memulai pekerjaan, mencatat alasan menunggu, melanjutkan pekerjaan, dan menyerahkan bukti penyelesaian  
**Nilai:** tim mengetahui kemajuan pekerjaan dan hambatan yang perlu ditangani  
**Modul:** FR-03 · **Konteks:** Pengerjaan · **Fase cerita:** P0A  
**AC sumber:** AC-10.01, AC-10.02, AC-10.03, AC-10.04, AC-10.05, AC-10.06, AC-10.07, AC-10.08, AC-10.09.

## US-11 | Memverifikasi hasil pekerjaan

**Persona:** Lead  
**Tindakan:** memeriksa hasil, menutup tiket, mengembalikannya untuk perbaikan, atau membuka kembali tiket  
**Nilai:** tim dapat membedakan pekerjaan yang selesai dari hasil yang sudah diverifikasi  
**Modul:** FR-03 · **Konteks:** Verifikasi · **Fase cerita:** P0A  
**AC sumber:** AC-11.01, AC-11.02, AC-11.03, AC-11.04, AC-11.05, AC-11.06, AC-11.07, AC-11.08, AC-11.09, AC-11.10.

## US-12 | Mengalihkan penugasan

**Persona:** Peninjau atau lead  
**Tindakan:** mengubah tujuan atau PIC dengan mencatat alasan pengalihan  
**Nilai:** tiket sampai ke tim yang tepat tanpa menghapus waktu penugasan awal  
**Modul:** FR-06 · **Konteks:** Penugasan · **Fase cerita:** P0A  
**AC sumber:** AC-12.01, AC-12.02, AC-12.03, AC-12.04, AC-12.05.

## US-13 | Menilai hasil uji coba

**Persona:** Manajer atau PO  
**Tindakan:** membandingkan waktu penugasan, ketepatan tujuan, dan biaya alur manual dengan alur berbantuan AI  
**Nilai:** saya bisa memutuskan apakah uji coba layak dilanjutkan  
**Modul:** FR-07 · **Konteks:** Laporan · **Fase cerita:** P0A+P0V  
**AC sumber:** AC-13.01, AC-13.02, AC-13.03, AC-13.04, AC-13.05, AC-13.06, AC-13.07, AC-13.08, AC-13.09, AC-13.10, AC-13.11.

## US-14 | Memeriksa jejak audit

**Persona:** Auditor  
**Tindakan:** menelusuri pelaku, waktu, tindakan, dan hasil yang diizinkan untuk saya lihat  
**Nilai:** saya dapat memeriksa keputusan tim tanpa mengubah catatan atau membuka data sensitif  
**Modul:** FR-08 · **Konteks:** Audit · **Fase cerita:** P0A  
**AC sumber:** AC-14.01, AC-14.02, AC-14.03, AC-14.04, AC-14.05, AC-14.06, AC-14.07, AC-14.08, AC-14.09, AC-14.10.

## US-15 | Membaca informasi produk

**Persona:** Pengunjung  
**Tindakan:** membuka halaman produk yang telah disetujui dan menemukan tautan masuk resmi  
**Nilai:** saya dapat mengenali produk tanpa perlu mengakses ruang kerja privat  
**Modul:** FR-09 · **Konteks:** Situs publik · **Fase cerita:** P1  
**AC sumber:** AC-15.01, AC-15.02, AC-15.03, AC-15.04.

## US-16 | Mencegah keputusan ganda

**Persona:** Peninjau  
**Tindakan:** mengetahui jika rekan telah memproses tiket yang sedang saya tinjau  
**Nilai:** keputusan yang sudah tersimpan tidak tertimpa tanpa saya sadari  
**Modul:** FR-06 · **Konteks:** Manual dan AI · **Fase cerita:** P0A+P0B  
**AC sumber:** AC-16.01, AC-16.02, AC-16.03.

## US-17 | Menghindari saran kedaluwarsa

**Persona:** Peninjau  
**Tindakan:** memastikan rekomendasi masih sesuai dengan panduan, data tiket, dan izin terbaru  
**Nilai:** saya dapat beralih ke triase manual ketika dasar saran berubah  
**Modul:** FR-04 · **Konteks:** Manual dan AI · **Fase cerita:** P0A+P0B  
**AC sumber:** AC-17.01, AC-17.02, AC-17.03, AC-17.04, AC-17.05.

## US-18 | Mencabut akses anggota

**Persona:** Admin  
**Tindakan:** menonaktifkan keanggotaan atau mengubah peran seseorang  
**Nilai:** hak lama tidak dapat dipakai kembali dari halaman yang masih terbuka  
**Modul:** FR-01 · **Konteks:** Akses · **Fase cerita:** P0A  
**AC sumber:** AC-18.01, AC-18.02, AC-18.03, AC-18.04, AC-18.05, AC-18.06.

## US-19 | Menghentikan pemrosesan AI

**Persona:** Operator AI  
**Tindakan:** menghentikan penggunaan AI ketika izin dicabut atau batas biaya tercapai  
**Nilai:** permintaan baru berhenti dan hasil lama tidak memengaruhi keputusan tim  
**Modul:** FR-05 · **Konteks:** AI · **Fase cerita:** P0B  
**AC sumber:** AC-19.01, AC-19.02, AC-19.03, AC-19.04, AC-19.05, AC-19.06.

## US-20 | Memastikan hasil pengiriman

**Persona:** Pelapor atau peninjau  
**Tindakan:** memeriksa bukti transaksi saat respons pengiriman atau penugasan tidak diterima  
**Nilai:** saya bisa memastikan hasil tindakan tanpa membuat tiket atau penugasan ganda  
**Modul:** FR-02 · **Konteks:** Konfirmasi · **Fase cerita:** P0A  
**AC sumber:** AC-20.01, AC-20.02, AC-20.03, AC-20.04, AC-20.05, AC-20.06, AC-20.07.
