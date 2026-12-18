# Riwayat revisi dan namespace ID

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

## Otoritas dan riwayat
Input ZIP v0.1 telah dibaca lengkap (18 primaries, AGENTS/README, tiga appendix) pada review sebelumnya. Original 01 DOCX stays archival; 01 Markdown is a new independent rewrite. Semua 17 primary Markdown pack direvisi substantif. Existing review/ dan local MASTER_PRD.md (rev 0.2) preserved. Hanya 04 baru berikut mirror identik yang menjadi baseline usulan. Status input lama tetap draft; perubahan ini belum mempunyai approval yang berwenang.
   
**Pack stable IDs:** BR-01–07, FR-01–09, NFR-01–06, SEC-01–11, US-01–18, T-01–17, NX-001–028 tetap dikenal. BR-07 private safe entry prioritized; FR-02 web narrowed, FR-09 public P1, FR-10 baru Telegram P1. US-19/20 dan T-18–21 menambah evidence targets, bukan mengganti record lama. Tetap diff old/new meaning dan tests sebelum sign-off. Prefix **NXAC** baru untuk AC agar AC historical tidak diam-diam diberi arti lain. Board severity/finding IDs historis tidak berubah.

## Crosswalk local PRD rev 0.2 (L:) → baseline usulan

| Requirement historis | Acceptance IDs (historis, tidak dihapus) | Padanan candidate | Arti/perubahan |
|---|---|---|---|
| L:FR-01 | L:AC-FR-01-01, L:AC-FR-01-02 | FR-01 SEC-01 SEC-02 SEC-03 | Auth dan scope dipertahankan; pack SEC IDs diterapkan |
| L:FR-02 | L:AC-FR-02-01, L:AC-FR-02-02 | FR-02 | Intake web New dan receipt; Telegram dipisah FR-10 |
| L:FR-03 | L:AC-FR-03-01, L:AC-FR-03-02 | FR-03 FR-06 | Closed→Manual Triage, Cancelled terminal dan actor rules |
| L:FR-04 | L:AC-FR-04-01, L:AC-FR-04-02 | FR-04 | Guide version immutable, active pair |
| L:FR-05 | L:AC-FR-05-01, L:AC-FR-05-02 | FR-05 NFR-06 SEC-07 | Saran terstruktur dan no authority |
| L:FR-06 | L:AC-FR-06-01, L:AC-FR-06-02 | FR-06 SEC-08 | Commit manusia/audit/receipt |
| L:FR-07 | L:AC-FR-07-01, L:AC-FR-07-02 | FR-07 | M01–M13 centralized |
| L:FR-08 | L:AC-FR-08-01, L:AC-FR-08-02 | FR-08 SEC-08 | Audit atomic/redacted |
| L:FR-09 | L:AC-FR-09-01, L:AC-FR-09-02 | FR-09 | P1 marketing, auth FR-01 |
| L:FR-10 | L:AC-FR-10-01, L:AC-FR-10-02 | FR-10 SEC-05 | P1 Telegram separate approval |
| L:SEC-01 | L:AC-SEC-01-01, L:AC-SEC-01-02 | SEC-02 SEC-03 | L:SEC-01 isolation; canonical SEC-01 authentication |
| L:SEC-02 | L:AC-SEC-02-01, L:AC-SEC-02-02 | SEC-09 NFR-05 | L:SEC-02 privacy/retention; canonical SEC-02 tenant isolation |
| L:SEC-03 | L:AC-SEC-03-01, L:AC-SEC-03-02 | SEC-04 SEC-05 SEC-10 | L:SEC-03 encryption/secret/integration; canonical SEC-03 least privilege |
| L:AI-01 | L:AC-AI-01-01, L:AC-AI-01-02 | FR-05 NFR-06 | Abstention, explainability dan manual |
| L:AI-02 | L:AC-AI-02-01, L:AC-AI-02-02 | SEC-07 NFR-06 | Untrusted context/no tools and epoch |
| L:AI-03 | L:AC-AI-03-01, L:AC-AI-03-02 | NFR-06 FR-07 | Holdout and independent eval |
| L:AI-04 | L:AC-AI-04-01, L:AC-AI-04-02 | NFR-03 NFR-06 SEC-07 SEC-11 | Cost/kill version/recovery |
| L:NFR-01 | L:AC-NFR-01-01, L:AC-NFR-01-02 | NFR-02 NFR-05 SEC-11 | L:NFR-01 reliability dan observability; canonical NFR-01 security/privacy |
| L:NFR-02 | L:AC-NFR-02-01, L:AC-NFR-02-02 | NFR-02 SEC-09 SEC-11 | L:NFR-02 DR; canonical mencakup reliability/manual juga |
| L:NFR-03 | L:AC-NFR-03-01, L:AC-NFR-03-02 | NFR-03 | Load/cost profile, no numeric approval |
| L:NFR-04 | L:AC-NFR-04-01, L:AC-NFR-04-02 | NFR-04 | UX/AT stage-specific |
| L:PIL-01 | L:AC-PIL-01-01, L:AC-PIL-01-02 | FR-07 BR-06 | Protocol/thresholds before trial |
| L:PIL-02 | L:AC-PIL-02-01, L:AC-PIL-02-02 | FR-07 BR-06 SEC-11 | Outcome report/reconsideration/stop |

ID padanan bukan jaminan wording/AC setara; review per baris sebelum migrasi evidence. Kriteria dokumen 04 bernamespace NXAC dan mitra stage/test di RTM. Contoh konflik yang tidak boleh di-copy mentah: NFR-01 pack security, local reliability; SEC-01 pack auth, local tenant isolation; API create P10 pernah ambiguous New/Manual Triage, kini 201 initial New. State Closed→Manual Triage explicitly, no silent transitions.

## Disposisi temuan audit (semua F masih Open)

| Finding | Perbaikan spesifikasi | Bukti/keputusan yang belum ditutup |
|---|---|---|
| F-01 | 08/09/12/14: worker metadata-only, trusted-context RLS+FK, verified scoped derivatives/restore matrix | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-02 | 08/11/12/17: independent consent and generation at admission/finalize, safe stale in-flight behavior | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-03 | 04/09/10/12: one role×state human commit contract, atomic audit/receipts and reauth | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-04 | 09/12/17/18: policy and restore reconciliation/audit, compat artifact and hard stop | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-05 | 04/README/REVISION_MAP: one baseline, stable pack IDs and explicit aliases | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-06 | 01–03/15: problem validation, no-build comparator, SoR mandatory | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-07 | 01/04/06/15/16/18: web-first, split P1 and remove optional path dependency | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-08 | 04/10/OAS: one New receipt, selected state edges and 19 explicitly scoped operations | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-09 | 04/06/09/12: reauth/grant checks, issuer and member lifecycle, no-private-by-cache | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-10 | 03/04/14/18: M01 primary, M07 split phases, proof quality/cost/controls and thresholds locked | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-11 | 14/16/RTM: 54 AC and test/evidence lanes, early audit/events | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-12 | 04/14/17: candidates not signed, traffic/cost and RPO/RTO due approved measurements | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-13 | 04/10/12/16: Telegram P1 contract consent/provenance/revocation only, no live setup | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-14 | 11/14: de-identified approved holdout, blinded labels, uncertainty & version | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-15 | 08/13/17/18: ADR/immutable artefact/rollback and separate named sign-offs required | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-16 | 04/09/10/OAS: authorized idempotent scope, receipts and unknown result fences | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-17 | 06/07: streamlined private roles/states and cache/UI rules | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-18 | 07/14/15: T-13 manual vs AI vs public phases and accessibility check | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-19 | 02/18: commercialization separate and evidence required | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |
| F-20 | README/10/notes: named revisions and route conventions, no ambiguity default | Design refined untuk review, bukan closure. Lihat [register risiko](../technical-specs/risk-register.md), RTM dan audit historis untuk proof/gate owner. |

## Status dokumen
No files outside project documentation changed. No requirement, taxonomi actual/number, model/region, SLO budgets, release deployment, gate or data access authorized by this update. Data approval and proofs remain policy/engineering matters, never inferred from crosswalk completeness.
