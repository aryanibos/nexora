# 07 · UI/UX Design Specification

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Design priorities
Lean enterprise UI, clear actions in Indonesian with familiar IT labels, visual tokens and branding not committed. Separate AI suggestion from human authorization in words, color-independent labels, and location. Progressive display of minimal data; hide private data by server filtering not CSS. Desktop-first responsive web, actual mobile usability to be verified. No resource use not authorized, no screenshots/pixel output implied.

| Screen | What matters | Explicit exception states |
|---|---|---|
| Sign In / invite | Accessible labels, known IdP status, single-use proof, no user discovery. | Expired/reused, unauthorized workspace, revoked session, safe return target. |
| Web intake + returned receipt | Reporter enters title/description and optional permitted priority, review no sensitive entries; shows ID/state/source. | Unknown receipt → same authorized key/reconcile/copy only permitted data; no successful state inferred from login page/HTML/timeouts. |
| Inbox with decision detail | Recommendation card read-only, version/rules/missing info, manual CTA always available to scoped reviewer; explicit confirm on authorized user action. | No suggestion/disabled, old guide, state/version race, role/route changed; no forward auto reassign. |
| Ticket workspace | Role-defined actions, status due/SLA N/A, chronological evidence summary, ownership. | Waiting reason, reject/reopen/cancel confirmation, errors preserve safe state. No attachment fetch or raw content. |
| Reports/Audit | Definitions/eligible counts with missing/unknown state, caller grants, redacted audit trace. | No activity vs insufficient/confidential aggregation, source/stale data, access denied. No export in P0. |

## Review and acceptance
Keyboard-only intake/review/assignment/resolve/close roles; focus return and announced error; not relying on color/confidence or “AI approved” language; equivalently visible manual CTA; responsive reflow/zoom and screen reader evidence needed (T-13A/B, P1 separate). Main shell review alone does not pass core workflows. Record locale, sizes/viewports, browser/AT, who tested, execution status and blockers. Use accessibility target appropriate to organization; no conformance claim without evidence. Material usability blocker holds G3/G5. Prototype design and tests are proposed, not created in this documentation task.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
