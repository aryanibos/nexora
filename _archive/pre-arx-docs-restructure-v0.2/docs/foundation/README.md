# Engineering | Pondasi lokal NEXORA

**Keadaan sekarang:** pondasi Sprint 0 berjalan di TeamOs-PC dan sudah diverifikasi lokal. Stack yang dipilih owner berlaku **hanya untuk pondasi**, bukan persetujuan untuk fitur P0A atau gate produk.

## Jalankan atau review

1. **Buka aplikasi:** ikuti [panduan Windows di README proyek](../../README.md#jalankan-di-windows). UI hanya lokal; tidak ada login, database, atau data nyata.
2. **Pahami pilihan stack:** [ADR-0001](../adr/0001-local-foundation-stack.md) menjelaskan React/Vite di FE, Fastify di BE, dan Node LTS. Pilihan vendor/arsitektur produk belum ditetapkan.
3. **Sebelum mengubah kode:** gunakan [standar kerja lokal](LOCAL_ENGINEERING_BASELINE.md) untuk batas FE/BE, perintah, dan review. Session dan data approval produk tetap di luar scope.
4. **Lihat bukti dan pekerjaan yang tertahan:** [status kartu TL](TECH_LEAD_CARD_STATUS.md) memisahkan yang benar-benar teruji lokal dari kartu P0A yang menunggu gate dan build produk.

| Benda | Cara membacanya |
| --- | --- |
| `apps/web/`, `apps/api/`, `tooling/` | Scaffold FE, BE dan harness terpisah. Yang aktif hanya UI dan health loopback. |
| [Daftar keputusan Sprint 0](SPRINT_00_DECISIONS.md) | Bahan pembahasan sebelum ADR. Bagian stack merekam opsi awal; untuk hasil akhirnya gunakan ADR-0001, bukan memilih ulang dari dokumen historis. |
| [Manifest pondasi](FOUNDATION_MANIFEST.json) | Rekaman mesin sebelum G2: 27 sumber dibekukan, 19 operasi OpenAPI usulan. Field `unselected` dan ketiadaan scaffold menggambarkan waktu inventaris, bukan status stack lokal sekarang. |

## Bukti persiapan sebelum ADR

Bagian ini dipertahankan sebagai **snapshot historis**, bukan catatan kerja saat ini.

- Saat inventaris sebelum scaffold, workspace berisi dokumen/arsip tanpa aplikasi, manifest atau root Git. Pemeriksaan `git rev-parse --show-toplevel` memberi exit 128. Node sistem saat itu v25.9.0, npm 11.21.3, Bun 1.4.3, dan Git 2.53.0.windows.3; CLI Docker ditemukan tetapi tidak dijalankan. Itu bukan toolchain yang dipilih dalam ADR.
- Validasi offline saat persiapan: OpenAPI 3.1.0 dengan base relatif `/api/v1`, 19 operasi cocok dengan [API 10](../final-for-po-review/10_API_SPECIFICATION.md), 200 penggunaan referensi menuju 33 target, dan sembilan mutasi mendeklarasikan CSRF serta kunci idempotensi. Itu adalah spesifikasi, bukan endpoint aktif.
- BA masih Draft. Pasangan BA/UAT dan hasil yang boleh dibuktikan dirujuk dari [grooming](../grooming/README.md) serta [QA/UAT](../uat/README.md). Smoke pondasi tidak mengubah hasil workbook.

[Indeks dokumentasi](../README.md)
