# Codex implementation brief
You are the senior frontend engineer and UI/UX designer implementing Xuân Quê Hương 2027. Read AGENTS.md and PLAN.md. Inspect the supplied standalone index.html and assets. Treat Concept A as design authority. Preserve the prototype in a reference directory before migrating to Astro; do not destroy existing assets.
## First execution
1. Inspect repository and report current state, constraints, and gaps versus PLAN.md.
2. Create SESSION_STATE.md with milestones P0–P6 and evidence-based status. P0 is awaiting user design approval unless explicitly granted.
3. Implement P1 only after P0 approval. Scaffold Astro static TypeScript project using supported stable dependencies; pin lockfile. Create reusable layout, design tokens, route structure and content model. Preserve registration destinations from prototype. Configure Netlify publish dist.
4. Run build and checks. Report commands, actual results, changed files, remaining risks. Stop at milestone boundary for review.
## Continuation
When asked CONTINUE, read SESSION_STATE.md, inspect changes and implement next approved milestone. Do not skip acceptance gates or invent evidence. For artwork, use approved local assets; flag missing artwork rather than silently using unrelated images. Implement the eight games in PLAN.md incrementally, with explicit rules and tests. Treat the prototype's five playable interactions as demos, not verified production games.
## Expected commands after scaffolding
npm ci
npm run dev
npm run build
npm run check
npm test
Define scripts and test tooling in P1; do not claim they exist before implementation. Add Playwright in QA milestone or earlier when needed.

## Approved homepage revision (supersedes earlier hero layout)
The homepage hero must be centered and ordered: organizer information (Đại sứ quán Việt Nam tại UAE, phối hợp với Ban Liên lạc cộng đồng), event title Xuân Quê Hương 2027, subtitle Tết Việt trên đất UAE, prominent countdown, date/time (Saturday 16 January 2027, 13:00–20:00 UAE), venue Gardenia Resort, UAE, then CTA. Keep four countdown units in one row at 320px and above. Use start 2027-01-16T14:00:00+04:00 and end 2027-01-16T20:00:00+04:00; handle upcoming/live/completed without negative values. Keep original poster and QR accessible; no new forms. Preserve Village and Game Center. Verify at 320/390/768/1280/1440px and record evidence. Prioritize important information above decorative artwork; do not promise all content fits every viewport height.


## Concept A V3 — approved UI refinements
- Remove the public-facing prototype disclaimer from the footer. This does not imply official endorsement.
- Render “Chào xuân Đinh Mùi” and “2027” with matching responsive serif typography, gold color and weight. Preserve the approved hero information hierarchy.
- Use two equal-width card columns on desktop and mobile, equal card heights within each row, and bottom-aligned full-width actions using Grid and Flexbox. Do not truncate descriptions to align buttons. Hero paired CTAs must have equal widths and heights.
- Verify at 320, 390, 768, 1280 and 1440 CSS pixels with varying description lengths; check overflow and minimum 44px action height. Preserve existing games, posters, QR links and countdown.


## V4 — Modern Heritage & Cinematic Motion
V4 index.html supersedes V3 as the visual reference. Preserve existing palette, organizer/countdown/date/venue hierarchy, equal-height card actions, original posters and registration links. Use lightweight inline SVG ornaments, CSS entrance and hover motion, one-time IntersectionObserver reveals, active navigation states and reduced-motion support. No new dependencies or external artwork. Keep countdown stable and all four units in one row. Validate at 320, 390, 768, 1280 and 1440 px; verify all existing games and navigation. Do not claim production readiness without browser evidence.


### V4.1 — Countdown contrast
Countdown unit labels (Ngày, Giờ, Phút, Giây) must explicitly use #FFF5DF on the existing red gradient (#B22B32 to #82151C), with font-weight 600 and full opacity. Preserve the existing numeric gold color and layout. Browser visual verification pending.


## V5 — Latest design authority
Supersedes earlier visual instructions. Cinematic red hero, cream text, gold accents, layered ambient motion, reduced-motion support. Preserve games and registration. Add Thông tin to desktop/mobile navigation (#information), displaying original assets/program.webp and accessible schedule. Draft program: check-in 13:00, opening 14:00, gala 17:00, closing 20:00 UAE on 2027-01-16. Countdown targets opening 14:00; end 20:00. Browser visual acceptance pending.


## V5.1 — Minimal cinematic homepage (supersedes earlier hero requirements)
- Remove the organizer connector, spring greeting and visible countdown caption.
- Compact organizer names; oversized ivory event title and metallic gold 2027; small subtitle; four high-contrast countdown units; compact date/time and venue; two aligned CTAs.
- Full-bleed crimson hero, retain existing SVG motion and reduced-motion support.
- Homepage secondary content reduced to navigation and collapsible original posters. Preserve Information, Village, Games and registration routes.
- Countdown remains 14:00 UAE; event schedule 13:00–20:00.
- Browser visual acceptance remains pending; do not claim it passed.


## V5.2 — Homepage viewport fix (supersedes V5.1 homepage layout)
- Home is a single full-width red hero; remove the entire Hương vị Tết quê nhà section and duplicate links. Contest poster moves to Information; event poster remains in Registration.
- Keep organizer names visible above title, countdown, date, venue and balanced CTAs. Header and mobile navigation participate in normal flow on Home; allow natural scrolling on short screens, never clip content. Reset scroll on every Home navigation, including repeated clicks.
- Preserve other pages, assets, countdown and games.


## V5.3 — Three-zone responsive homepage
Preserve V5.2 content and red background. Top-center organizers; middle-center title, countdown, date and venue; bottom-center equal-width CTAs above mobile navigation. Use intrinsic CSS grid rows, flexible middle space and natural vertical overflow on short screens. No fixed clipping or absolute positioning of content. Preserve all other routes and assets.


## V5.4 — CTA clearance
Keep the three-zone home layout. Reserve at least 32 CSS px between CTA bottom and mobile navigation top, and 48 CSS px below CTA on desktop. Mobile navigation stays in normal flow on home and respects safe-area inset. Short viewports may scroll naturally. Preserve equal CTA dimensions and all other features.


## V5.5 live games
Lucky draw (1–100 default, configurable to 10,000) and 90-number loto replace O An Quan and blindfold goat game. Browser-local state, no duplicate draws, fullscreen host display, optional Vietnamese speech, local 3×5 ticket with row win. No shared session or remote synchronization. For multi-device live play, implement an authorized host and realtime room as a separate milestone. Preserve all V5.4 homepage requirements.
