# Q-03 | Delta usulan kontrak penutupan P0A

> **Status:** tafsir desain untuk review FE/BE/Security; bukan implementasi atau perubahan OpenAPI.

- Pakai rancangan `transitionTicket` yang ada, POST `/orgs/{orgId}/tickets/{ticketId}/transitions`, untuk target `closed` dari `Resolved`. `expected_version`, `reason_code`, CSRF dan kunci idempotensi tetap mengikuti schema sumber. Bukti penyelesaian berasal dari tiket `Resolved`; tidak menambah isi bukti atau kolom alasan baru di dialog penutupan akun rangkap.
- Backend memeriksa identitas, keanggotaan aktif dan hak verifikasi pada tenant/tiket/antrean sekarang, serta state, versi dan bukti. Team Lead dengan grant yang masih sah boleh menutup sekalipun ia PIC tiket tersebut. Label Team Lead, keanggotaan di antrean lain atau hanya hak/kepemilikan PIC bukan izin untuk menutup.
- Hanya commit yang sah dapat menulis `Closed`, event, audit dan receipt sesuai invariant yang ada. Audit mengikuti AC-11.10: catat aktor dan dasar izin penutupan akun rangkap dari kebijakan yang berlaku. Tidak menambah kolom audit, kode penolakan, atau mekanisme penyimpanan baru; rincian pemetaan kontrak tetap menunggu Q-08. Percobaan tanpa hak atau dengan versi/bukti tidak sah tidak mengubah tiket dan tidak memperoleh receipt sukses.

[Keputusan Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md) hanya mengenai close dalam satu antrean sintetis. Tidak mengubah return (Q-09), cancel/reopen, reassignment atau deployment. Lihat [tracker](./_index.md) dan [AC usulan](../business/proposed-acceptance-criteria/p0a-team-lead-verification.md).
