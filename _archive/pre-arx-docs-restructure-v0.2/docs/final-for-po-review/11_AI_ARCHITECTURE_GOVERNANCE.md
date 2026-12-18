# 11 · AI Architecture, Safety, Evaluation & Governance

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

**AI recommends only.** No final PIC selection, authorization, ticket assignment/actions, external URLs, credentials, production modifications, arbitrary provider context retrieval or autonomous workflows. Backend may mark review readiness but does not trust model output as a state command. Default disabled; manual reviews use the same domain policy. Model/DPA/region/retention/cost approvals pending.

## Controlled pipeline
1. Eligible durable ticket/job references authoritatively scoped org + actor/service intent + ticket/guide/prompt/model version. Determine consent purpose, allowed dataset and tenant enable generation. Minimize/redact personal/secret fields, cap request, treat ticket text as data not instructions.
2. Serialize policy admission at dispatch against approved generation and purpose; model call is bounded, outside DB transaction, no tools or direct datastore. Disable or revoke advances generation, holds new admissions, marks admitted jobs in-flight. If mandate requires stronger egress fencing, verify before enable. Unapproved model directs manual, not test provider call.
3. Validate schema with outcome recommend or abstain; allowed category+queue pair, active version, rule IDs and contextual relevance (rule existence alone insufficient), concise reason with no hidden reasoning/raw ticket, missing info controlled. Abstain if ambiguous, stale, invalid, conflicting rules, timeout, outage or budget; no hallucinated confidence, threshold only calibrated and approved.
4. Finalize only for authorized current tenant/consent/model/generation and current lease (DB time)/ticket/guide; stale in-flight content not shown or used. Record sanitized outcome/reason/version/latency/spend only; backend permitted readiness state, never assignment. Reviewer accepts/corrects/rejects explicitly (audit) or manual takes over without AI.
5. Kill switch in approved operator role; activate only with appropriate approvals, CAS generation, DPA and gate G4/G5. Minimized preserved audit with status; restart needs approval/verification, not blind resume. Manual fallback requires secure data/auth/audit core.

## Evaluation and monitoring
Data from synthetic fixture or appropriately approved/de-identified dataset; holdout never reused for tuning/duplicates across split. Blind independent label exact category+queue and adjudicate ambiguous cases; report M02 exact accuracy among valid labeled suggestions, M05 coverage/abstain, M13 material errors including valid-looking but irrelevant reasons, latency/cost, and differences by case/class/language. Report invalid/stale/unsafe statuses and cohort-level quality even when many abstain. Human acceptance not truth. Set cost caps, availability of fallback and controls from approval; no numerical claims now. Benchmarks offline do not prove production accuracy or ROI.

**Change controls:** versioned provider/model/prompt/guide & schema, audit consent/deletion/incident, shadow rerun before enable, independent QA/Security review and signed rollout, drift/guardrail signals and disable immediately if unauthorized effect or disclosure suspected. No automatic model retraining from reviewer corrections. Scope and exact thresholds remain TBD.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
