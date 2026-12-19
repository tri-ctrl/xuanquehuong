# V6.1 delivery backlog

[IMPLEMENTATION_PROMPT.md](IMPLEMENTATION_PROMPT.md) governs the release. The V6.0 shared-game proposal is cancelled. The MC operates G06 and G08 locally and projects the game page. Spectators use paper tickets. The other seven games remain available to individuals.

## Implementation

M00–M08 are complete. The M09 static release candidate, local verification and documentation are complete. Production deployment is pending explicit authorization.

| Milestone | Delivered | Verification and maintenance |
| --- | --- | --- |
| M00 · Recovery | Archived V5.5 and reconciled scope | Keep historical files out of the release backlog. |
| M01 · Foundation | Static Astro, strict TypeScript, native CSS, Vitest, Playwright and Netlify | Check dependencies and static output. |
| M02 · Home and navigation | V5.4 layout, UAE countdown, five destinations and legacy links | Preserve layout and navigation across seven viewport sizes. |
| M03 · Lucky Draw | Local prize history, exclusions, locked pool and CSV | Exhaust 100 tickets and check persistence, order and uniqueness. |
| M04 · Loto | Local board, manual or timed calls, KINH and CSV | Exhaust 90 numbers and check manual verification and pause. |
| M05 · Stage | Fullscreen, hidden controls, fallback, optional local audio and single-tab ownership | Verify both games without network access after load. |
| M06 · Public activities | Nine village stops and seven independent games alongside the two stage games | Preserve keyboard, touch and replay. |
| M07 · Content | Original posters, schedule, registration and static community archive | Preserve original QR codes, links and publication permissions. |
| M08 · QA | Automated checks and browser captures | Record actual results in the [acceptance report](docs/testing/ACCEPTANCE_REPORT.md). |
| M09 · Release | Static build, Netlify configuration and [MC guide](docs/operations/EVENT_DAY_GUIDE.md) | Production deployment awaits approval. |

Use [SESSION_STATE.md](SESSION_STATE.md) for checkpoint results. Document a failed check there and fix it before treating the milestone as verified.

## Remaining external work

- Organizers should reconcile the original invitation hours with the provisional program, check existing form availability and confirm printed ticket ranges.
- The MC should rehearse with the event laptop, physical tickets, sound output and projection hardware.
- Publish photos, videos and stories when authorized material is supplied.
- Obtain explicit authorization before deploying to production.
