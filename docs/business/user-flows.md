# Alur pengguna dan arsitektur informasi

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

## Routes konseptual
| Route UI | Persona & tujuan | Boundary |
|---|---|---|
| /login dan /invite | Sign-in privat, activation melalui trusted IdP | No session/private index. Credential/login dan return destinations di allowlist yang sah. |
| /workspaces | Active memberships; auto-select bila satu | Server-authoritative list; revoke/close clears scope. |
| /w/:org/inbox | Peninjau/lead sesuai izin: daftar triase → detail keputusan | Status Pending, New dan Manual hanya terlihat dalam cakupan grant. Label **User** tidak memberi akses. Tidak wajib ada Decision Center terpisah. |
| /w/:org/my-tickets | Pelapor melihat tiket miliknya; PIC melihat penugasannya | Cakupan peran dan batas akses bukti tetap berlaku. |
| /w/:org/tickets/:ticket | Timeline, safe content, authorized actions | Path fully scoped; UI doesn't replace API auth. |
| /w/:org/reports | Minimal aggregates dan definisi | Lead/PO granted reporting, no raw export P0. |
| /w/:org/admin/routing dan /audit | Config/limited read-only audit | Separate role; platform content disabled by default, no general tenant admin suite P0. |
| /product /contact | Marketing planning P1 | Not prerequisite; verified copy & approved contact route separate if public later. |

## Flow penting
- **Intake P0A:** pelapor (ditampilkan sebagai **User**) mengirim judul dan deskripsi sintetis, dengan prioritas opsional sesuai BA. Commit yang berhasil menghasilkan satu tiket dan receipt awal `New` tanpa PIC. Jika hasil belum pasti, pertahankan intent dan cek receipt berizin sebelum mempertimbangkan retry. [Q-04](../decisions/2026-12-17-q04-p0a-receipt-first.md) melarang pengiriman atau kunci baru otomatis.
- **Triase P0A:** peninjau yang berwenang membuka tiket `New` lalu memilih **Mulai triase**. Status menjadi `Manual Triage` setelah commit; receipt awal tetap `New` dan belum ada PIC. [Q-01](../decisions/2026-12-17-q01-p0a-manual-triage.md) menentukan pemicu; izin triase tidak mencakup penugasan.
- **Penugasan P0A:** User dengan izin penugasan pada antrean tiket memilih PIC aktif yang memenuhi syarat di antrean yang sama dan mengonfirmasi. Tiket menjadi `Assigned` setelah commit. Bila tidak ada PIC yang layak, tiket tetap `Manual Triage` tanpa PIC; minta tinjauan Team Lead. Tidak ada penugasan otomatis, perpindahan lintas tim atau akses tambahan dari [keputusan Q-06](../decisions/2026-12-17-q06-p0a-manual-assignment.md).
- **Review P0B (usulan):** reviewer dapat meninjau saran atau mengambil alih manual sesuai state. Accept/correct perlu pemilihan aktif/konfirmasi; reject kembali manual. Saat kedaluwarsa, race atau pencabutan hak, muat ulang tanpa menimpa state terkini. Ini bukan jalur P0A.
- **Kerjakan:** PIC menangani tiket yang ditugaskan kepadanya, mencatat alasan Waiting dan bukti minimum sebagai teks sintetis. Jangan lampirkan berkas atau mengambil isi tautan dalam [lingkup data P0A](../decisions/2026-12-17-q05-q06-p0a-synthetic-text-and-grants.md). Pembukaan kembali mengikuti [lifecycle PRD](prd.md#5-lifecycle-dan-guard-transisi); Cancel tetap terminal.
- **Verifikasi P0A:** Team Lead memeriksa bukti pada tiket `Resolved` lalu mengonfirmasi penutupan jika berwenang. [Q-03](../decisions/2026-12-17-q03-p0a-team-lead-verification.md) mengizinkan orang yang sama menutup hasilnya sendiri ketika juga PIC, selama grant verifikasi pada antrean tiket masih sah. Hak PIC saja tidak menampilkan aksi penutupan. Tampilkan `Closed` setelah commit terkonfirmasi.
- **Return P0A:** verifikator berizin meminta perbaikan dengan alasan. Jika PIC masih sah, tiket ke `In Progress` dengan PIC sama. Jika tidak, ke `Manual Triage` tanpa PIC aktif. [Q-09](../decisions/2026-12-17-q09-p0a-return.md) mempertahankan histori tanpa penugasan otomatis.
- **Switch/logout:** current tenant selection changes server auth; discard old private drafts/cache, no service-worker/HTML preloading cross-account; multiple scopes never assumed from route. Auth expiration locks authorized drafts under safe policy, never replays on a different owner.
- **No AI/outage:** show actionable reason & full manual; DB or safety outage blocks writes without claim of success. Incidents / provider revocation use safe diagnostics not raw response. Dismiss conflict preserves only permitted local info within same active scope.

Inbox dan detail keputusan dapat berada di halaman yang sama. Navigasi tambahan menunggu riset pengguna. Akses keyboard dan URL aman tetap diperlukan. Gunakan [glosarium UI P0A](ui-ux-spec.md#istilah-tampilan-p0a) untuk label serta [API tiket](../api-specs/04-tickets.md) untuk operasi teknis. Cakupan akses API tidak berasal dari slug URL.
