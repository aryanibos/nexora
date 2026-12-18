# 05 · User Stories and Acceptance Criteria

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Aturan penggunaan
IDs US-01–18 historis dipertahankan; US-19/20 menutup policy revocation AI dan unknown outcome. Tidak ada story resolved. AC normative NXAC pada dokumen 04; acceptance di bawah adalah kondisi uji per persona yang menyambung RTM. Tindakan tidak diketahui harus mencatat state, scope nyata dan expected no effect, bukan anggapan sukses.

| Story | Tahap | Sebagai | Given / When / Then yang diuji |
|---|---|---|---|
| US-01 | P0A | Admin mengundang anggota circle yang sah | Akun verified target menerima invite pada org yang sama satu kali dan tertaut issuer+subject; expired, akun berbeda, tidak scoped, dan collision ditolak tanpa membocorkan keberadaan akun. |
| US-02 | P0A | Pengguna memilih workspace yang sah | Membership aktif menentukan workspace list/contexts; switch mengosongkan cache/drafts privat; org lain 404/403 generik, direct route/export cannot leak. |
| US-03 | P0A | Reporter mengirim web report manual | Valid payload menghasilkan 201 New satu kali dengan event, owner tenant, source dan receipt; AI off true tetap sama. Invalid payload ditolak tanpa row/transition. |
| US-04 | P1 | Admin menerima intake Telegram bila diotorisasi | Sandbox only setelah persetujuan purpose/chat/owner; eligible event replay one record; auth atau chat tidak sah tidak membuat data, revoke end intake, web path tetap. |
| US-05 | P0A | Admin publish routing guide | Version baru immutable. Pair aktif, tenant correct dan role scoped wajib; inactive, unauthorized or stale catalog rejected; guide history tetap read-only scoped. |
| US-06 | P0B | Reviewer menerima saran AI yang grounded | Outcome valid in-scope menjadi Pending Review, label AI, referensi guide, missing info dan limit; tidak memilih PIC atau assign. Invalid result tidak ditampilkan. |
| US-07 | P0A+P0B | Reviewer tetap dapat triage manual | Manual takeover wajib tersedia kepada reviewer dari New/Pending yang sah, termasuk AI off/outage/stale/timeout. Manual nonblocking jika control plane/data sehat, tidak ada privilege bypass. |
| US-08 | P0B | Reviewer mengesahkan atau mengoreksi saran | Accept harus pair cocok dan memilih PIC aktif, correct alasan wajib; valid scope & ticket/guide/current role diuji saat commit; satu decision+assignment+event/audit/receipt. |
| US-09 | P0A+P0B | Reviewer reject atau assign manual | Reject alasan wajib pindah Manual Triage tanpa assignment. Keputusan manual eksplisit memilih route/PIC legal dengan versi terkini; no auto assignment. |
| US-10 | P0A | PIC menjalankan tiket yang diberikan | PIC assigned sah memulai, waiting reason, resume dan resolve dengan bukti ringkas. Wrong role atau transisi ilegal tidak mengubah tiket. |
| US-11 | P0A | Lead memverifikasi/menutup/membuka kembali | Lead sah close Resolved dengan verifikasi; return for work jika PIC lama masih legal, jika tidak ke Manual Triage. Closed reopen ke Manual Triage dengan alasan; Cancelled terminal. |
| US-12 | P0A | Reviewer/lead dengan grant reassign mengoreksi routing | Untuk Assigned/In Progress/Waiting, route/PIC legal, reason code dan versi cocok; status kerja, first-assigned dan original SLA snapshot tidak di-reset. Pemilik queue tujuan tetap divalidasi. |
| US-13 | P0A+P0V | Manager/PO melihat metrik sesuai grant | Aggregate only sesuai tenant/queue dan approval minima; unknown/censored terpisah, eligible/effective denominators+version dan case mix terlihat. Tidak memberi raw export P0. |
| US-14 | P0A | Auditor meninjau jejak minimal yang bisa dipercaya | Grant sah membuka filtered redacted actor/event/receipt only, data privat lain bukan privilege; audit edit bukan operasi user, rollback tidak meninggalkan fake success. |
| US-15 | P1 | Visitor membaca situs publik hanya setelah disetujui | Product copy statis dan link login aman; no user data/prod ROI/testimonials, no contact intake P0; direct private route/cache never shares contents. |
| US-16 | P0A+P0B | Dua reviewer tidak menimpa keputusan | Dua command same expected version → satu legal commit; lainnya conflict tanpa audit sukses. Reply mismatch/AI guide stale/revoke dicek ulang, boleh refresh sadar. |
| US-17 | P0A+P0B | Reviewer menghindari saran kedaluwarsa | Guide, category, queue, model/consent generation berubah → saran invalid/tidak dipakai; waktu & role diperiksa; manual CTA tersedia. |
| US-18 | P0A | Admin revoke member segera secara kebijakan | New operation denied setelah status efektif; attempt in-flight no commit under old scope, cache view invalidated, audit minimal and issuer/role controlled. |
| US-19 | P0B | Operator menghentikan pemrosesan AI | Budget/consent/flag revoke advances generation, blocked new dispatch, stale in-flight outputs not used, actors/audit trace & approval bound explicit re-enable; manual safe. |
| US-20 | P0A | Pelapor/reviewer rekonsiliasi hasil yang belum pasti | Saat respons write hilang, read receipt authorized; matching receipt confirms. Absence bukan bukti tidak commit; retry same authorized intent+body within policy atau eskalasi, tidak membuat key/ticket baru otomatis. |

## Walkthrough end-to-end
Tenant A reporter web submit, baca receipt New, reviewer takeover manual dan assign legal, PIC waiting/resume/resolve, lead close/reopen, auditor cek event. Tenant B tidak dapat melihat. Duplikasi submit/read receipt, actor revoked dan dua reviewer diuji terpisah; no physical file/remote external. Ulangi B dengan synthetic AI valid/abstain/stale provider, kemudian revoke AI; hasil lama tidak masuk domain, manual intact. P1 visitor dan Telegram diuji terpisah hanya bila disetujui.

**Ready** = persona+scope, expected state/boundary, positive/negative AC, owner/test IDs/data fixtures, dependency/approval trace. **Done** = exact build/test evidence yang relevan (not just screenshots), safe error, migration/rollback, monitoring dan review fungsi. Semua masih not-run.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
