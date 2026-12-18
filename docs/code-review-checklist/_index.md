# Code Review Checklist

> **Status:** Pondasi lokal; checklist PR/fitur berlaku setelah gate dan standar terkait disepakati.

## Checklist review perubahan

- [ ] Perubahan terikat scope, jalur FE/BE yang jelas, dan pemeriksaan yang bisa dijalankan ulang.
- [ ] Lockfile konsisten; tidak ada secret, credential, data pengguna, atau route bisnis tambahan.
- [ ] Runtime hanya loopback; profil browser dan proses uji terisolasi. Cleanup tidak menyentuh server lain.
- [ ] Matriks kontrak, 27 sumber yang dipin, dan status persetujuan tidak berubah. Jika sumber disepakati berubah, review baseline secara eksplisit; jangan mengganti hash agar tes hijau.
- [ ] Hasil bukan klaim lulus UAT, otorisasi produksi, atau sign-off G2/G3.


## Sebelum review produk

- [ ] Kartu tetap di track FE atau BE; status operasi dan AC hanya berubah dengan bukti.
- [ ] Role, tenant, schema, state dan transaksi tertelusur hingga requirement yang berlaku.
- [ ] Tes positif, penolakan, batas, outcome tak pasti dan rollback memakai fixture sintetis. Tidak ada secret atau PII dalam bukti.
- [ ] Tidak ada approval, merge, atau deploy sebagai efek samping review ini.

[Standar engineering](../coding-standard/_index.md) · [QA](../qa/_index.md).
