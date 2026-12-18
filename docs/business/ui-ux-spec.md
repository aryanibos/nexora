# Spesifikasi UI dan UX

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

## Design priorities
Antarmuka kerja yang ringkas, dengan tombol dan penjelasan dalam bahasa Indonesia. Gunakan **User** sebagai label netral pengguna. Bedakan saran AI dari keputusan manusia lewat teks dan letak, tanpa mengandalkan warna. Tampilkan data minimum yang sudah disaring server. Desain web responsif dimulai dari desktop; kegunaan di ponsel, identitas visual dan branding masih perlu review.

## Istilah tampilan P0A

| Istilah | Status | Pemakaian |
| --- | --- | --- |
| **User** | Dipilih untuk tampilan | Sebutan netral untuk pelapor atau pengguna yang sudah masuk, sesuai konteks halaman. Bukan nama role, pewarisan akses, atau izin triase. |
| **PIC** | Dipilih untuk tampilan; sama dengan istilah BA | Orang yang mengerjakan tiket yang ditugaskan kepadanya. Sebutan ini tidak memberi hak baru. |
| **Assigned to** | Label informasi penugasan | Jika nama pelaksana ditampilkan, gunakan label ini. Bukan nama role, grant, atau status `Assigned`. |
| Reviewer / peninjau; lead / validator | Istilah sumber dan kebijakan | Gunakan untuk membahas akses dan tanggung jawab. Label **User** tidak menggantikan role teknis atau memberi hak verifikasi. |

[User](../decisions/2026-12-17-p0a-english-role-labels.md) dan [PIC](../decisions/2026-12-17-p0a-pic-label.md) ditetapkan sebagai label desain. Untuk **Mulai triase**, UI mengikuti izin Reviewer yang sudah berlaku untuk tindakan itu. [Penugasan Q-06](../decisions/2026-12-17-q06-p0a-manual-assignment.md) hanya ditawarkan kepada User yang punya izin penugasan di antrean tiket.

| Screen | What matters | Explicit exception states |
|---|---|---|
| Sign In / invite | Accessible labels, known IdP status, single-use proof, no user discovery. | Expired/reused, unauthorized workspace, revoked session, safe return target. |
| Web intake + returned receipt | Reporter enters title/description and optional permitted priority, review no sensitive entries; shows ID/state/source. | Unknown receipt → same authorized key/reconcile/copy only permitted data; no successful state inferred from login page/HTML/timeouts. |
| Inbox dengan detail keputusan | P0A: hanya peninjau yang berwenang dapat memilih **Mulai triase** pada tiket `New`. Kartu saran AI hanya bagian desain usulan P0B dan tidak dapat mengubah tiket. | Versi usang, status sudah berubah, atau akses dicabut; tidak ada perpindahan penugasan otomatis. |
| Penugasan P0A | Aksi terpisah setelah triase. Tampilkan hanya PIC yang memenuhi syarat di antrean yang sama kepada User yang memiliki izin penugasan. | Jika tidak ada kandidat, biarkan **Assigned to** kosong dan beri arahan tinjauan Team Lead. Arahan ini tidak mengirim notifikasi, memindahkan tiket atau memberi akses baru. |
| Ruang kerja tiket | Tampilkan status, SLA atau N/A, ringkasan bukti secara kronologis, serta penugasan. Nama orang, jika ditampilkan, berlabel **Assigned to**. Sajikan tindakan sesuai izin yang berlaku. | Alasan Waiting, konfirmasi reject/reopen/cancel, serta kesalahan yang mempertahankan data aman. Tanpa mengambil lampiran atau konten mentah. |
| Verifikasi hasil P0A | Verifikator berizin dapat menutup `Resolved`, termasuk Team Lead yang juga PIC menurut [Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md). Untuk [Return](../decisions/2026-12-17-q09-p0a-return.md), minta alasan dan tampilkan hasil yang dipilih server setelah commit. | Hak PIC saja, izin dicabut, versi lama atau bukti tidak sah tidak menghasilkan close. Return dengan PIC yang tidak lagi layak menampilkan `Manual Triage` tanpa PIC aktif, bukan persetujuan reassign. |
| Reports/Audit | Definitions/eligible counts with missing/unknown state, caller grants, redacted audit trace. | No activity vs insufficient/confidential aggregation, source/stale data, access denied. No export in P0. |

## Review and acceptance
Keyboard-only intake/review/assignment/resolve/close roles; focus return and announced error; not relying on color/confidence or “AI approved” language; equivalently visible manual CTA; responsive reflow/zoom and screen reader evidence needed (T-13A/B, P1 separate). Main shell review alone does not pass core workflows. Record locale, sizes/viewports, browser/AT, who tested, execution status and blockers. Use accessibility target appropriate to organization; no conformance claim without evidence. Material usability blocker holds G3/G5. Prototype design and tests are proposed, not created in this documentation task.
