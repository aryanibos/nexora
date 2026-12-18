# 13 · Engineering Conventions and Review Gates

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

This is a proposed engineering standard, no code implemented. Do not create repository, branch, CI, contract client, container or output outside docs before G2 approval. Existing user toolchain not assumed. Qualification: the independent review replaces prior ambiguous canonical wording; docs 04 versioned namespace is proposed normative, only approved governance decides active.

## Boundaries and contracts
- Candidate modular layers identity/authorization, domain state+receipt+audit, storage migrations, web/transport DTO, optional authorized worker/model adapter and aggregate instrumentation. Domain must not depend on rendering/UI/platform SDK. Runtime guards not replaced by type checking. Missing tenant/scope fails safely; no global bypass.
- One contract registry (doc 10 & OpenAPI). P0 DTO redacted and names stable; server validates source/body/type/state/runtime permission. No secrets/real data/production addresses in code, tests or prompts. Authority bound to session/tenant and checked on every API read/write including worker finalize/commit scope. Canonical naming UTC, UUID, explicit version/error semantics.
- Event/receipt and audit atomic behavior, retry policies and design invariants are requirements; do not weaken to make tests green. Contracts and schema evolution versioned without automatic destructive rollback. Feature flags only within licensed scopes, no admin overreach.

## CI/review proposal after approval
Pin runtime, lock/deps/actions and reproducible build, review role/DB/AI/security owners on affected diffs. CI unit/integration with isolated real DB and synthetic tenant A/B, contract validation, accessibility smoke, lint/type and dependency/secret/static scans; no cloud credentials, no provider traffic in standard CI. QE records digest/environment test results/migrations/rollback; build once with verified SBOM/attestation and safe promotion. External identity/provider testing is opt-in only under gated authorization.

**Ready:** one story, AC→T test and policy ownership, approval and safe fixture; no mystery prerequisites. **Done:** exact change/CI, regression, evidence link, access bound & review, rollback and warning appropriately recorded, scope approved. Coverage amount only candidate metric; can't replace targeted branch, mutation and security evidence. Do not infer release rights from engineering approval.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
