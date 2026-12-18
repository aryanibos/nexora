# Strategi QA dan bukti pilot

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

**Status aktual:** [pondasi lokal](../task-breakdown/status.md) telah diverifikasi untuk liveness, tooling dan browser, bukan untuk workflow produk. Semua kasus T di bawah tetap **usulan / belum diuji** pada runtime P0A/P0B/P0V. Uji tenant, keamanan produk, performa, deployment dan pilot belum dijalankan. P0A memakai satu antrean sintetis; fixture tenant lain hanya menguji penolakan.

| Test ID | Stage | Expected evidence, no test result yet | Owner function | IDs measured |
|---|---|---|---|---|
| T-01 | A | Identity, expired/reused invite, session switch, revocation + role no data. Capture build SHA, fixture and actual expected state, successes and denials. | Auth/Security | FR-01, NFR-01, SEC-01, SEC-03 |
| T-02 | A+B | Dua tenant synthetic dan role/worker/cache/analytics/audit scopes, pooled transactions, disabled P1 surfaces. Capture build SHA, fixture and actual expected state, successes and denials. | DB/Security | FR-01, NFR-01, SEC-01, SEC-02, SEC-03 |
| T-03 | A | Create New/receipt, validation/replay identical/hash conflict, persistent no duplicate. Capture build SHA, fixture and actual expected state, successes and denials. | Backend QA | FR-02, NFR-02, SEC-06 |
| T-04 | P1 | Integration sandbox allowed/deny/replay/revoke/DB failure sesuai consent, web still works. Capture build SHA, fixture and actual expected state, successes and denials. | Integration QA/Security | FR-10, SEC-05 |
| T-05 | A | Matriks izin × state: triase/penugasan/verifikasi terpisah, close akun rangkap yang sah vs PIC-only, dua cabang Return dari Resolved, serta Waiting/Cancelled. Catat build, fixture, bukti dan penolakan. | Domain QA/Ops | FR-03 |
| T-06 | A | Guide immutable/invalid pair/tenant/version active policy. Capture build SHA, fixture and actual expected state, successes and denials. | Backend QA | FR-04 |
| T-07 | B | Structured valid explanation and queue, Pending Review without assignment. Capture build SHA, fixture and actual expected state, successes and denials. | AI QA | FR-05, NFR-06 |
| T-08 | A+B | P0A mulai triase eksplisit tanpa provider; P0B tetap punya jalur manual saat provider unavailable/timeout/off dengan izin sah. Jika penyimpanan/audit gagal, jangan mengklaim commit. Catat build, fixture dan bukti. | QA/SRE | FR-05, NFR-02, NFR-06, SEC-07, SEC-11 |
| T-09 | A+B | Explicit legal human decisions accept/correct/reject/manual assign/reassign, evidence/receipt. Capture build SHA, fixture and actual expected state, successes and denials. | QA/Ops | FR-06 |
| T-10 | A+B | Same revision concurrent decisions, pending role/PIC revoke, stale guide/lease; no duplicate/cross effects. Capture build SHA, fixture and actual expected state, successes and denials. | Backend QA/Security | FR-03, FR-04, FR-06, NFR-02, SEC-03, SEC-08 |
| T-11 | A+V | Reference event timeline incl reassign/closed/open/censored/SLA N/A/Waiting not effort; metrics reconcile. Capture build SHA, fixture and actual expected state, successes and denials. | QA/Data | FR-03, FR-07, NFR-05 |
| T-12 | A | Atomic domain+audit+receipt; deny edit, no raw payload, log minimal and rollback proof. Capture build SHA, fixture and actual expected state, successes and denials. | QA/Security | FR-08, NFR-05, SEC-08 |
| T-13 | A+B+P1 | A private shell and role flows; B conditionally AI review a11y; P1 public auth boundary only if approved; AT/keyboard/mobile/zoom actual evidence. Capture build SHA, fixture and actual expected state, successes and denials. | UX QA | FR-09, NFR-04, SEC-06 |
| T-14 | A+B | Approved safe load profile/limits/error/p95, backlog alerts and isolate model budget/cap; no candidate numeric assumed. Capture build SHA, fixture and actual expected state, successes and denials. | QA/SRE | NFR-03, NFR-05, SEC-11 |
| T-15 | B | Defensive AI fixture: data not instructions, validated reasons/context, no actions/tools/secrets/scope leakage, generation fence. Capture build SHA, fixture and actual expected state, successes and denials. | AI/Security QA | FR-05, NFR-01, NFR-06, SEC-07, SEC-09 |
| T-16 | A | Restore/compat artifact, rotation, deleted-data reconciliation and audit/state recovery with RPO/RTO proof. Capture build SHA, fixture and actual expected state, successes and denials. | SRE/QA | NFR-02, NFR-05, SEC-04, SEC-08, SEC-09, SEC-11 |
| T-17 | V | Locked baseline/cohort metric & uncertainty/cost report, no post-hoc targets, PO decision worksheet. Capture build SHA, fixture and actual expected state, successes and denials. | Data/PO QA | FR-07 |
| T-18 | A | Timeout setelah commit harus ditemukan melalui receipt berizin pada intent lama sebelum retry; receipt tak terlihat bukan bukti gagal; tidak ada duplikasi, kunci baru otomatis atau replay setelah izin hilang. Catat build, fixture dan bukti. | Backend QA | FR-02, FR-06, NFR-02 |
| T-19 | A+B | Lifecycle QA: class retention, audit/external scope/export disabled and lower role, deletion/backup restore boundaries. Capture build SHA, fixture and actual expected state, successes and denials. | Privacy/SRE QA | FR-08, NFR-01, NFR-05, SEC-02, SEC-04, SEC-09 |
| T-20 | A | Contract schema/route static validation and defensive synthetic field/size/security headers + CI provenance and no secret paths. Capture build SHA, fixture and actual expected state, successes and denials. | Tech/Security QA | SEC-04, SEC-06, SEC-10 |
| T-21 | B | Offline blinded holdout + coverage/error/cost, documented timeout/budget and disable/re-enable generation lifecycle, no artificial thresholds. Capture build SHA, fixture and actual expected state, successes and denials. | AI/Ops QA | FR-05, NFR-03, NFR-06, SEC-07, SEC-11 |

## Evidence controls and release
[Skenario kandidat Return, receipt dan data/grant](../business/proposed-acceptance-criteria/p0a-return-receipt-data.md) menambah oracle review untuk T-03/T-05/T-09/T-10/T-18 tanpa menambah atau mengubah nomor T, BA/UAT, dan status tes.

Unit: state/authorization/domain validity; DB/worker integration: compound FKs/RLS/atomic audit/receipts/lease/fallback; API: schema/operation validation and client contract; E2E private life-cycle/roles, auth revoked and accessible browser workflows. Independent security validates no forbidden access/mutation on approved surfaces, no secrets in payload/log; resilience/recovery measured against signed scope and RPO/RTO. T-13A private usability prior to G3; T-13B AI usability prior to G4/G5; P1 public visibility only after public approval. T-04 only when P1 connector approved. A/B tenant synthetic verifies isolation even with one real pilot tenant. Trace every BR/FR/NFR/SEC to US and AC, T, task NX, environment and evidence link in RTM. QA severity S0/S1 not copy of board finding severity, unresolved hard control blocks relevant gate separately.

## Measurement protocol
G1 baseline map and evidence that problem exists, only permission granted data. Split comparable manual-control vs AI-assisted on same workflow and queue. Prefer random/stratified after eligibility; document matched/switchback if necessary, time/case mix/staffing learning and inferential limits. Analyze assigned cohort including fallbacks/abstain, blind independent route labels; CIs/uncertainty and missingness explicit, no causal claim with low quality. Measurement definitions, target/margin/cost/cap/total volume, data retention and sample size registered before assisted outcome, not set from document concept or moved to make pass.
   
| ID | Definisi | Caveat |
|---|---|---|
| M01 | Triage elapsed: received_at server → first human assignment sah; median utama dan p90/tail, jumlah unassigned/censored. | Primary effect, threshold TBD dari baseline; jangan buang open. |
| M02 | Routing accuracy: category+queue benar / eligible suggestion yang valid dan berlabel independen; kualitas assignment manusia menurut label terlihat untuk kedua arm. | Coverage M05 dan critical error M13 berdampingan; acceptance bukan akurasi. |
| M03 | Salah rute: tiket assigned yang reassign karena first routing salah / assigned dengan follow-up comparable; satu tiket sekali. | Pisahkan load balancing/context change, tapi simpan reason code. |
| M04 | Accept/correct/reject / rekomendasi benar-benar direview; missing/outstanding terpisah. | Diagnostik, bukan ground truth. |
| M05 | Valid coverage / eligible assisted; abstentions & causes / eligible assisted; manual fallback / eligible assisted ditriage. | Laporkan not-triaged dan alasan, jangan keluarkan timeout dari outcome utama. |
| M06 | State duration Waiting vs In Progress per event/reason/window; independent active time study bila berizin. | State bukan jam kerja manusia. |
| M07 | First Resolved dan lead-confirmed Closed dilaporkan terpisah; SLA sesuai kebijakan disahkan, overdue open dan reopen terlihat. | Default SLA N/A sampai approval; proposed calendar/no auto pause jika cocok, jangan pakai sebagai policy existing. |
| M08 | Biaya provider/infra/retry dan review/work/rework/support per tiket eligible; biaya setup/training terpisah. | Cost cap dan improvement minimal agreed sebelum trial. |
| M09 | Task completion/adoption per role yang eligible, waktu pelatihan, friction dan accessibility blockers. | Pelengkap outcome primer. |
| M10 | Confirmed/suspected privacy/security, unauthorized assignment/action, tenant bypass; audit coverage dan sample scope. | Hard stop bila terdampak; zero observed tidak membuktikan aman. |
| M11 | Manual fallback, errors/backlog/SLO, restore measured RPO/RTO, integrity checks dan on-call. | SLO/RPO/RTO TBD sampai scope disetujui; kontrol keras tetap wajib. |
| M12 | Denominator eligibility, labeled/sample/missing/censoring/range, cohort balance/drift, interval/uncertainty. | Sampel/kualitas minimum TBD dan dipraregistrasi. |
| M13 | Kegagalan output/schema/references, error material/kategori, biaya dan degradasi per model/prompt/guide. | Version pinned/re-evaluated, threshold & quality guardrail TBD. |

Go/Revise/No-Go method and hard stop in docs 04/18. All tests must be observed in exact authorized environment before claim; approvals separate QA/Security, SRE/Tech and PO/Ops. Artifacts no raw private data, isolate and retest after correction. No releases from this doc.
