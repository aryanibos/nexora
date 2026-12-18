# NEXORA · Architecture Review

**Status:** review independen; seluruh requirement/keputusan yang dirujuk masih usulan. “Kandidat” berarti untuk ditimbang, bukan disetujui atau sudah diuji. ID F-xx menaut ke [register temuan](CRITICAL_FINDINGS.md). `Pxx` = dokumen bernomor dalam ZIP asli v0.1, `L` = PRD lokal tak bernomor rev 0.2, `A-RTM/A-RISK/A-OAS` = tiga appendix ZIP. Lokasi/revisi/hash ada pada [inventaris bukti](DEVELOPMENT_READINESS_REPORT.md). Bagian “§” dan nomor baris mengacu ke artefak sumber, bukan salinan aktif baru.

**Putusan:** P08 monolith modular + PostgreSQL + worker adalah **kandidat**, bukan pilihan disahkan. Pada pilot sempit, assignment/event/audit bisa berbagi transaksi dan kompleksitas operasi lebih rendah. Pemilihan stack/store/IdP/region/hosting **Hold** sampai DEC-01/03/04 dan otorisasi desain. No microservices, broker tambahan, vector retrieval atau public launch hanya karena tersedia. Belum ada sistem yang dites.

## Alternatif dan trade-off

| Pilihan | Layak bila | Hal yang bisa menggugurkan |
|---|---|---|
| Tambah SOP/aturan pada tool existing | Status resmi terpusat; data/rules tersedia; KPI dapat diamati. Pembanding biaya dan risiko minimum. | Otorisasi/jejak tak cukup atau tidak representatif. |
| NEXORA sebagai lapisan review; ITSM sumber status | Satu source of truth, handoff scoped, tidak memaksa dua status. | API/izin/lisensi/effort atau rekonsiliasi tidak layak. Jangan otomatis menarik integrasi P1 ke P0. |
| Monolith modular + DB transaksi; worker saat AI | Kompetensi Ops/DB ada; peran dan lifecycle dapat dipenuhi, prakiraan volume/biaya masuk akal. | Tenancy/recovery tidak memenuhi aturan enterprise, atau operasi tidak dapat didukung. ADR-001–003 perlu proof. |
| Microservices/broker/platform tenancy penuh | Hanya saat volume, team isolation/residency atau fault domains terbukti perlu. | Menambah dual-write, biaya dan rilis; belum ada bukti kebutuhan P0. |

Boundaries kandidat: identity/membership → intake → ticket/config → authoritative human review → event/audit → metrics. Worker opsional baru untuk AI/async; tidak mewarisi hak reviewer; model tidak mendapat tools, credentials, direct DB atau akses eksternal oleh design. API/server mengambil keputusan pengamanan; UI menerjemahkan keadaan. Evaluasi stack organisasi yang sudah dikuasai dan biaya maintenance sebelum memilih teknologi.

## Domain, tenancy dan correctness

- **Identity/tenant:** tenant context berasal dari akses sah; authorization per resource/queue/actor; PK atau unique tenant-scoped dan composite FK pada referensi bisnis. RLS defense in depth, bukan pemenuh permission objek. Definisikan global identity/main org, role DB owner, runtime dan maintenance. Worker acquisition hanya melihat metadata antrean minimum dan membaca isi dalam konteks tenant yang diverifikasi. Uji pool boundary, rollback, cache/metric/export dan restore dengan dua tenant sintetis. F-01/F-09.
- **Intake/state:** server owns received_at, scope sumber, dedupe durable, atomic ticket/event/audit. Definisikan 201 receipt dan New/Manual Triage; manual tidak membutuhkan keluar ke provider/TG. Watchdog boleh memindah eligible metadata ke manual dengan guard, bukan memilih assignee. Reopen/Cancelled design harus disepakati sebelum data model dan UI.
- **Human commit:** satu domain policy untuk review/assign/reassign; check human actor, role/membership, queue/PIC, prior version dan guide version pada batas mutasi. Atomic decision, event, audit dan receipt. Uji concurrent, request lost after commit, actor revoked, stale data dan no duplicate effects; preserve outcome setelah retry, tanpa stale access. F-03/F-16.
- **Worker:** at-least-once effects idempotent. Lease/attempt/time/spend cap, no indefinite wait; call luar transaksi dan finalize hanya jika lease yang sah saat mutasi serta tenant consent/model state/ticket/guide masih sesuai. AI off/stale/fail tidak ada hasil authoritative; manual tetap berjalan bila kontrol privat/audit sehat. Cabut otorisasi menahan new dispatch dan tidak memakai in-flight hasil lama; tidak menjanjikan membatalkan data yang sudah diproses di luar platform tanpa bukti. F-02/F-14.
- **Lifecycle & restore:** minimalkan data, data categories berbeda kepemilikan/retensi. Restore di isolasi, cocokkan tenant/schema/audit/pending idempotency dan deletion record; keep forensic minimum. Backup and rollback plan bukan drill, app digest rollback tidak menghapus committed data. F-04.
- **SRE/capacity:** manual endurance terpisah dari traffic AI. Monitor p95/backlog/error/latency, DB pool, data health dan spend; lock load size/shape and rehearsal thresholds berdasar baseline, tidak menganggap kandidat sebagai SLA. F-12/F-15.

## Kontrak API dan sumber

A-OAS hanya empat operasi starter. Pilih full P0 contract untuk routes dan events UI, namespaces global/tenant, permission field/scopes, pagination/scope-bound cursor, error code, headers/CSRF, expected version, idempotency hash/TTL/replay dan bounded receipt reconciliation. Untuk connector yang disetujui saja, define ingress identity/channel/retention, acknowledgment sesuai durability, retry/provenance/cabutan akses. Tidak ada webhook atau test live yang diperlukan untuk review ini. F-08/F-13/F-16.

## Paket desain yang wajib dilengkapi sebelum build

1. **ADR-001:** SoR dan pilihan topologi/stack beserta pengurangan kompleksitas, fit skill/biaya, pilot caps dan ownership.
2. **ADR-002:** schema/invariants, flow tenant/worker/migration/restore, domain commit criteria, retention/purge dengan owner.
3. **ADR-003:** acceptable IdP/session lifecycle, model/connector egress/approval boundaries, DPA/transfer/telemetry cost, safeguards generasi disable/cabutan.
4. **Contract pack:** canonical role×state matrix; OpenAPI/event definitions penuh untuk P0; RTM and AC yang memverifikasi behavior dan guard.
5. **Ops plan:** compatible app digest/schema, alerting/cap, restore and audit reconciliation evidence plan, rollback owner. Build/release hanya setelah approval yang tepat, bukan karena dokumen arsitektur ada.

Lihat [security](SECURITY_REVIEW.md), [temuan](CRITICAL_FINDINGS.md), [urutan revisi](RECOMMENDED_REVISIONS.md) dan [readiness](DEVELOPMENT_READINESS_REPORT.md).
