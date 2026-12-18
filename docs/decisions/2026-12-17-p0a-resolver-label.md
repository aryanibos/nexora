# P0A | Label Resolver di antarmuka

| Catatan | Nilai |
| --- | --- |
| Tanggal | 17 Desember 2026 (WIB) |
| Pemutus | John, owner proyek |
| Status | Digantikan pada 17 Desember 2026 oleh [label PIC](2026-12-17-p0a-pic-label.md). Isi di bawah mencatat pilihan awal dan tidak berlaku untuk tampilan saat ini. |
| Sumber | Pilihan owner “Resolver”; [PRD §2](../business/prd.md#2-pengguna-dan-kebutuhan) dan [glosarium UI](../business/ui-ux-spec.md#istilah-tampilan-p0a) |

**Keputusan:** sebut pelaksana tiket yang ditugaskan **Resolver** pada UI. Di BA dan kontrak teknis, istilah **PIC** tetap. Bila UI menampilkan nama orang yang ditugaskan, **Assigned to** adalah label informasinya, bukan nama peran, grant, atau status `Assigned`. [User](2026-12-17-p0a-english-role-labels.md) tetap sebutan netral untuk pengguna.

**Alasan dan alternatif:** **Resolver** menyebut tanggung jawab menyelesaikan tiket tanpa mengasumsikan semua tiket merupakan perbaikan teknis. **PIC** tetap berguna sebagai padanan dokumen sumber, bukan label yang dipilih untuk UI.

**Batas:** siapa yang boleh menugaskan atau memindahkan tiket masih dibahas di Q-06. Keputusan ini tidak memberi hak melihat tiket lain atau akses HOD, serta tidak menentukan siapa yang memverifikasi, mengembalikan atau menutup tiket (Q-03/Q-09). Tidak ada perubahan role teknis, status, API, BA/UAT atau persetujuan PO/BA/Security dan G1/G2/G3.
