# V6.1 session log
## M00 · Recovery
Inspected git status, git diff, git ls-files, file assets/*, prototype sources and all instructions. Initial main tree had edits to index.html and four docs, staged live-games.css and untracked IDE data. Archived working inputs in reference/v5.5 before reconciling AGENTS.md, CODEX.md, PLAN.md, README.md, IMPLEMENTATION_PROMPT.md and this log. Added .gitignore and public/assets link. No live-games.js, V6.0 spec file, package or tests existed. Original registration poster says 14:00–19:00, program says 13:00–20:00. Keep originals, use the provisional program and flag discrepancy. No authorized gallery media supplied. No checks claimed. Next M01 foundation.

## M01 · Foundation
Added package.json and lock, Astro/TypeScript/Vitest/Playwright configs, netlify.toml, src/components/Layout.astro, src/data/site.ts and src/styles/site.css. npm install succeeded. Browser CDN certificate failure with Playwright 1.65.2 resolved by pinning 1.61.1 for installed Chromium 149.0.7827.55, confirmed launch. npm run check passed (6 files). npm audit reports four moderate build dependency findings via css-what. Swift Core Image decoded both original QR destinations, matching the two prototype URLs exactly. Next M02 Home and navigation.

## M02 · Home
Ported V5.4 layout, inline SVG, legacy hash destinations and Home reset in src/pages/index.astro, src/components/Ornaments.astro and shared Layout. Added src/lib/countdown.ts and tests/countdown.test.ts. npm test passed 1 test, npm run build emitted 1 page and all poster assets. Remaining links become active in M03–M07, responsive acceptance in M08. Next M03 Lucky Draw.

## M03 · Lucky Draw
Added src/lib/stage/{session,storage,controller}.ts, src/components/Stage.astro, src/pages/tro-choi/quay-so.astro, tests/session.test.ts and stage stylesheet entry. Implemented pool validation/lock, Web Crypto rejection sampling, ordered immutable results saved before reveal, guarded controls, export, history, confirmed reset and single-writer storage. npm test passed 9 tests. npm run check passed on model and tests. Stage styling, audio, fullscreen and browser verification remain for M05/M08. Next M04 Loto.

## M04 · Loto
Added src/pages/tro-choi/lo-to.astro and src/lib/stage/loto.ts, extended stage controller. Full board, highlighted calls, manual default, explicit timed resume, pause on hiding, dialogs or KINH. npm run build emitted 3 pages and npm run check passed 18 files. Default 1–90 requires confirmation on physical stock. Browser interaction checks pending. Next M05 presentation.

## M05 · Presentation
Added src/lib/stage/{presentation,sound}.ts, stage styling and shortcuts, extended controller and started tests/stage.spec.ts. Fullscreen with viewport fallback, hideable controls, local-only voice selection, generated effects and reduced motion. npm run build succeeded and npm run check passed 20 files. Playwright launched for stage checks, results pending M08. Next M06 cultural games and village.

## M06 · Village and cultural games
Added src/data/{games,village}.ts, src/pages/lang-tet.astro, tro-choi/{index,[game]}.astro, src/lib/culture.ts and src/styles/play.css. Ported five original game mechanics and added timed bamboo steps and a local Canvas frame. Nine SVG village hotspots have equivalent text controls. npm run check passed 27 files and npm run build emitted 12 pages. Six stage browser cases passed including offline exhaustion after correcting Astro preview backgrounding in playwright.config.ts. Public browser checks remain. Next M07 content.

## M07 · Event content
Added src/components/Poster.astro, src/data/{event,gallery}.ts, src/pages/{thong-tin,tham-du,ky-niem}.astro. Compared schedule to original program, retained differing invitation with timing note, added zoom/download and static news, album, story and captioned video support. No media approved for albums yet. npm run check passed 33 files and npm run build generated 15 pages. Next M08 browser and responsive QA.

## M08 · Browser QA and optimization
Added tests/{browser,layout.spec,public.spec,stage.spec}.ts and docs/testing/{ACCEPTANCE_REPORT.md,evidence/}. Formatted src and tests. Updated Home schedule note, stage controls, storage backup and presentation CSS. npm ci, npm run check (36 files), npm test (9 cases), npm run build (15 pages), git diff --check, poster cmp and a Python check of 310 built references passed. Pinned the transitive css-what parser to 8.1.0 in package.json and lock, npm audit returned zero findings. Playwright found a 24 px laptop overrun, then a 320 px hidden-controls sizing problem. Fixed both. The combined run passed 21 cases with only the latter issue, then npm run test:e2e -- layout passed all four after the correction. Both 100-ticket and 90-number exhaustion tests passed using real timers. Added Playwright clock advancement to accelerate future runs. Pending final combined rerun, documentation and release checks in M09.

## M09 · Release candidate
Updated README.md, docs/testing/ACCEPTANCE_REPORT.md, docs/testing/evidence and docs/operations/EVENT_DAY_GUIDE.md. netlify.toml specifies Node 24, npm run build and dist. Final clean install passed, npm run build produced 15 pages, npm run check reported zero errors/warnings/hints in 36 files, npm test passed 9 tests and npm run test:e2e passed all 22 in 35.7 s. Browser error monitoring was clean. The 100 and 90 default numbers were exhausted without repeats. Both stage presentations fit all seven measured sizes. A separate local Astro dev smoke check returned HTTP 200 for Home, Lucky Draw and the original program. No deployment was performed.

Remaining external work includes organizer resolution of the invitation/program time difference, confirming actual paper ticket ranges, checking live form availability, testing the MC audio and projector hardware, and providing authorized archive media. No known failed automated checks remain. Next eligible release action is an authorized deployment and rehearsal. Production approval is outstanding.

## V6.1 follow-up · M00 scope and backlog
Read the revised IMPLEMENTATION_PROMPT.md, project instructions, existing documentation, test suite, stage sources and Git status. Updated AGENTS.md, CODEX.md and PLAN.md to remove the stale CMS acceptance condition, close the prior shared-game proposal and separate implementation from outstanding event checks. The supplied prompt was left intact. Compared root index.html and live-games.css with reference/v5.5 using cmp. Both matched before cleanup. Git still contains the original staged CSS and pre-existing working-tree edits.

Source and dist searches plus npm ls found no installed @supabase/supabase-js, firebase, @planetscale/database or ws package, and no active server, login, room or shared-game client. The database name in package-lock.json is an optional peer of unstorage. npm test passed all 9 tests. Remaining issue is a personal-ticket description, unused selectors and a missing live-games.js reference in the root prototype. Next M01 cleanup, then verify stage operation and the public site. No implementation blocker.

### M01 · Prototype cleanup and static foundation
Removed the personal-ticket description and invalid stage loader from root index.html. Its two MC entries now point at the existing Astro routes. Removed ticket selectors from live-games.css in the working tree and preserved the Git index and reference/v5.5 snapshot. Registration tests now share the original archived links. No package, server configuration or local storage migrations were needed. npm ci succeeded, npm test passed 9 cases, npm run check had zero diagnostics across 36 files, npm run build emitted 15 static pages, git diff --check and the Node inline script parse passed. No open foundation defect. Next M02 navigation regression.

### M02 · Public navigation regression
Kept the Home and navigation implementation unchanged. Ran npm run test:e2e -- public.spec.ts --grep 'navigation|registration' and all three cases passed including history, original poster downloads and both registration destinations. No blocker. Next confirm G06 and G08 draw behavior from the existing model tests, then exercise fullscreen without any network traffic.

### M03 · Lucky Draw review
npm test -- tests/session.test.ts passed 8 cases covering eligibility, 10,000-ticket boundary, uniqueness, history, storage, export and reset. Preserved the existing local draw logic and v1 key. No new dependency or outstanding code defect. Next M04 verify independent Loto storage alongside Lucky Draw.

### M04 · Paper Loto review
Added a regression in tests/session.test.ts for the two games on the same browser profile. It persists and restores the Loto range, ordered calls, interval and sound, then resets only Loto and checks Lucky Draw history is intact. npm test -- tests/session.test.ts passed all 9 cases. No change to the saved data format or manual verification logic. Physical ticket bounds still need confirmation. Next M05 stage network isolation.

### M05 · Fullscreen and network isolation
Updated src/components/Layout.astro and Stage.astro to restrict connections and form submissions on production stage pages only, and to identify MC duties in Vietnamese. Added an offline Playwright scenario for each stage route in tests/stage.spec.ts. npm run build generated 15 pages and a Node output inspection found the policy on exactly the two MC pages. npm run test:e2e -- stage.spec.ts passed all 10 tests. The two new cases saw only same-origin static GETs during load and no subsequent network requests or WebSockets during offline setup, fullscreen, audio enablement, hidden controls, draw, repeat and Loto celebration. Both default pools exhausted without repeats. Physical audio output still requires rehearsal. Next M06–M08 public, content and responsive regression testing.

### M06 · Public game and village checks
Reused the existing public game logic, village, artwork and navigation. The npm run test:e2e public cases passed for all nine village hotspots, game links, quiz, wishes, cake order, memory matching, calligraphy, bamboo rhythm, local photo export and stage touch controls. No UI changes or regression work needed. Next M07 original content and registration checks.

### M07 · Registration and content checks
The npm run test:e2e poster and navigation cases passed against the original archived registration URLs. The built-output Python check resolved all 310 local references across 15 pages and found only the two expected external form links. All three posters matched the original bytes. No content edits were needed. Organizer confirmation of hours, live form availability and authorized media remain external. Next M08 record the combined run.

### M08 · Combined regression report
Updated docs/testing/ACCEPTANCE_REPORT.md and refreshed the 27 browser captures and three measurement files under docs/testing/evidence. npm run check passed on 36 files, npm test passed 10/10, npm run test:e2e passed 24/24 in 1.2 minutes, and git diff --check passed. The browser fixture reported no console errors or uncaught page exceptions. Both stage pages fit all seven viewport sizes. No remaining automated failure. Next M09 document the operator workflow and check release files.

### M09 · Release reconciliation
Updated README.md, PLAN.md, docs/operations/EVENT_DAY_GUIDE.md and this log. The MC projects the existing local game page. Spectators follow paper tickets, and only the event and vendor forms use the invitation QR codes. Reviewed netlify.toml against the tested 15-page dist build. Final checks passed for documentation links, seven-size JSON measurements, git diff --check and the search of application sources and built assets for legacy ticket UI or remote game clients. The historical reference is unchanged and excluded from dist. No deploy, staging or commit was performed.

All eligible implementation tasks are complete. No known automated test failures remain. Confirm actual paper ticket ranges, invitation versus program hours, form availability and the physical projection and sound setup before the event. Publish archive media only after approval. Production deployment remains pending explicit authorization.

### Stage availability recheck
Both MC games were already implemented. No game code changes were needed. Rebuilt 15 pages with npm run build, passed 9 session unit tests and 10 stage Playwright tests, including offline fullscreen, recovery and complete 100-ticket and 90-number draws. Started the local Astro preview on 127.0.0.1 port 4327 and confirmed both game routes returned HTTP 200. No production deployment.

### Local rehearsal · Port 8080 routing
Reproduced the Python 404 at http://localhost:8080/tro-choi/lo-to/ and verified that the server was serving the repository root. Restarted only this project's Python static server on IPv6 loopback with dist as its web root. Left Docker on IPv4 port 8080 and the separate Astro preview on port 4327 alone. README.md now records the restart command. No game code or saved game data changed.

The homepage and both game URLs returned HTTP 200 and matched the built pages byte for byte. An isolated Playwright Chromium session opened both localhost:8080 game URLs, entered and exited native fullscreen, drew once and verified the same number and total after reload. Loto showed all 90 cells and highlighted the called number. No browser console, HTTP or page errors were observed. No remaining local routing blocker or production deployment.
