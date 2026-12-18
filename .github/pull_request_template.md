## Summary

- Why:
- What changed:

## Card

- Task ID: <!-- e.g. TL-S1-01, BE-S1-03, FE-S1-02 -->
- PIC:
- User Story:
- Sprint:
- AC covered: <!-- Link the source; distinguish proposed, exercised, and untested. -->
- Branch:

## Target Branch

- [ ] `dev` — task integration
- [ ] `main` — release PR only, with Tech Lead approval

## Impact

- Migration and rollback:
- API contract:
- Domain rules / ADR:
- Environment or configuration:
- Security, permissions, and data:
- Documentation:

## Tests

1. <!-- Command, synthetic fixture if any, expected result, and actual result. -->
2.

Local gate: `bun install --frozen-lockfile --ignore-scripts && bun run check`. Where applicable, run `bun run test:e2e` with a supported local browser. List any blocked or unrun checks, and link exact-head CI when available.

| AC or requirement | Test / evidence | Command | Actual result |
| --- | --- | --- | --- |
| | | | |

## Screenshots (frontend only)

<!-- Before/after at representative widths, plus keyboard and failure states where applicable. -->

## Checklist

- [ ] Scope matches the card and linked product, API, and technical docs.
- [ ] Self-review and independent review recorded against the exact PR head, using [review checklist](../blob/main/docs/code-review-checklist/_index.md).
- [ ] Types, lint, formatting, build, and applicable tests passed, or blockers are documented above.
- [ ] [P0A traceability](../blob/main/docs/qa/p0a-traceability.md) reflects actual evidence; no unrun UAT marked passed.
- [ ] No secrets, real customer data, credentials, or generated environment files committed, logged, or visible in captures.
- [ ] If applicable, migration was rebased and reviewed; rollback or forward fix is documented.
- [ ] If applicable, approved API schema, runtime, fixtures, and tests agree; unapproved drafts are explicitly labeled.
- [ ] If applicable, domain/design decisions are recorded with their approval bounds.
- [ ] UI covers applicable loading, empty, error, retry, denied and success states, and is usable by keyboard.

## Tech Lead Review

- [ ] Approved
- [ ] Changes requested

<!-- Reviewer, exact head, remaining findings, and CI links. G2/UAT/release approval are separate. -->
