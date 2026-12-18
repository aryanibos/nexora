# Daftar risiko produk dan engineering

> **Status:** rancangan untuk review PO, revisi 0.2. Belum disetujui, diimplementasikan, atau diuji sebagai fitur.

Risks are qualitative design concerns, all **Open**. R-01–12 kept; R-13–16 added. Critical blocks data/authority/integrity at the relevant gate; High materially blocks design/readiness/decision; Medium scoped/owner review; Low documentation/fitness only. No probability or incident observed inferred. F reference archival independent review 20 findings; updated prose is not evidence of closure.

| Risk | Severity | Exposure | Findings | Approval/gate | Proposed owner | Mitigation and evidence needed |
|---|---|---|---|---|---|---|
| R-01 | High | Existing ITSM/SOP cukup; no independent pain/SoR | F-06 F-19 | DEC-01 G1 | PO/Ops | Evidence current-state, bounded baseline dan comparison; revise/no-build jika cukup. |
| R-02 | High | Telegram intake di luar batas izin | F-07 F-13 | DEC-03 P1 | Security/Privacy | P1 default disabled, source consent and synthetic lifecycle/proof signed. |
| R-03 | Critical | Tenant exposure via object/group/cache/job/report/export/restore | F-01 | DEC-03 G2–G5 | Security+DB | Role×tenant×surface, explicit no-data scope and synthetic proof before opening. |
| R-04 | High | Wrong or misleading model routing | F-14 | DEC-02 G4 | AI/Ops/QA | Blind labels, coverage/error, structured reasons, review/fallback. Tidak memberi authority. |
| R-05 | Critical | AI leakage or obsolete processing authority | F-02 F-14 | DEC-03 G4/G5 | Privacy/Security | Gate at dispatch & finalize, disable generation, redaction and approved organization/vendor data scopes. |
| R-06 | High | Insufficient sample or biased cohort | F-10 F-11 | DEC-02 G1/G5/G6 | Data/PO/QA | Pre-register denominators, cohort balance, independent labels, uncertainty and inconclusive policy. |
| R-07 | High | Outage/cost overrun or stale generation | F-02 F-12 | DEC-04 G3/G4 | SRE/AI | Budget & timeouts; audited kill switch, manual in safe flow; clear cutoffs from evidence. |
| R-08 | High | Duplicate/uncertain commit and lost records | F-08 F-16 | DEC-02 G2/G3 | Backend/QA | Atomic receipt and scoped replay, unknown reconciliation/no new intent, validated exact schema. |
| R-09 | High | Scope creep & wrong canonical dependency | F-05 F-07 F-11 | DEC-01/02 G2 | PO/Tech | One baseline, explicit crosswalk and separate P1, validated graph. |
| R-10 | Critical | Recovery, retention or audit integrity fails after migration | F-04 | DEC-03/04 G3/G5 | SRE/DB+Privacy | Measured isolated restore/compat checks, annotated deletion, no reopen before verify. |
| R-11 | Medium | Unapproved public branding/legal assertions | F-19 F-20 | DEC-05 P1/GA | Legal/PO | Brand and public scope solely independent approval; no claims/market implied. |
| R-12 | High | Retention/vendor agreement/policy mismatch | F-02 F-04 | DEC-03 G2–G5 | Privacy/Legal/SRE | Document store/data and remedies, event retention, contract and data use signed. |
| R-13 | Critical | Unauthorized human assignment or stale decision commit | F-03 | DEC-02 G2/G3 | Ops/Security/Tech | One commit with actor/scope/version/current grants, exact race synthetic proof + audit. |
| R-14 | High | Incomplete contract & signed release evidence | F-08 F-11 F-15 | DEC-04 G2/G5 | API/QA/SRE | Contract lint/permissions, digest/rollback/actions ownership and no promotion prior approval. |
| R-15 | Medium | Usability and accessibility core flow blocks | F-17 F-18 | DEC-02 G3/G4 | UX/Ops/QA | Observed role flows and AT/zoom/fallback proof before real users; not style approval. |
| R-16 | High | Identity/revoke not effective across caches/objects | F-09 | DEC-03 G2/G3 | IT/Security/QA | Verified issuer/session constraint, object/revocation bounded and never see stale grants. |

Closure records accepted risk only where allowed, actor/sign-off/expiry, fallback, build and actual test evidence. F-01–F-04 hard guardrails must be demonstrated, no timeline waiver. Release scope is not approved.
