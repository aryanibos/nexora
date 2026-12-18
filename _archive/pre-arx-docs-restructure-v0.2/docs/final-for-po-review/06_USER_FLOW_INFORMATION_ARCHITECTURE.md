# 06 · User Flow and Information Architecture

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Routes konseptual
| Route UI | Persona & tujuan | Boundary |
|---|---|---|
| /login dan /invite | Sign-in privat, activation melalui trusted IdP | No session/private index. Credential/login dan return destinations di allowlist yang sah. |
| /workspaces | Active memberships; auto-select bila satu | Server-authoritative list; revoke/close clears scope. |
| /w/:org/inbox | Reviewer/lead: triage list → decision detail | Pending, New dan Manual visible kalau granted; no separate mandatory Decision Center. |
| /w/:org/my-tickets | Reporter own; PIC my assigned | Scope per role, own evidence restrictions. |
| /w/:org/tickets/:ticket | Timeline, safe content, authorized actions | Path fully scoped; UI doesn't replace API auth. |
| /w/:org/reports | Minimal aggregates dan definisi | Lead/PO granted reporting, no raw export P0. |
| /w/:org/admin/routing dan /audit | Config/limited read-only audit | Separate role; platform content disabled by default, no general tenant admin suite P0. |
| /product /contact | Marketing planning P1 | Not prerequisite; verified copy & approved contact route separate if public later. |

## Flow penting
- **Intake:** web login → report minimal → 201 receipt New. Server scope+time; no manual forced wait. Uncertain response keeps existing intent, authorized receipt lookup (silent absence not success), retry same only within policy.
- **Review:** see New/manual or suggested; manual takeover at any time allowed by state. Accept/correct needs active selection/explicit confirm; reject moves manual. UI shows rationale/guide and missing info; if expired/race/revoke, refresh, no silent overwrite or stale approval. PIC only valid assignment.
- **Kerjakan:** status/Waiting reasons, small evidence; closure/return or reopen according to canonical states; cancel terminal; rules in document 04.
- **Switch/logout:** current tenant selection changes server auth; discard old private drafts/cache, no service-worker/HTML preloading cross-account; multiple scopes never assumed from route. Auth expiration locks authorized drafts under safe policy, never replays on a different owner.
- **No AI/outage:** show actionable reason & full manual; DB or safety outage blocks writes without claim of success. Incidents / provider revocation use safe diagnostics not raw response. Dismiss conflict preserves only permitted local info within same active scope.

Navigation P0 may combine Inbox and decision detail; optional navigation only after user study. Private flows preserve keyboard and safe URLs. Mapping UI names vs wire operations in doc 10. API ID scope is not inferred from URL slug.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
