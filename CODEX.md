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
The homepage hero must be centered and ordered: organizer information (Đại sứ quán Việt Nam tại UAE, phối hợp với Ban Liên lạc cộng đồng), event title Xuân Quê Hương 2027, subtitle Tết Việt trên đất UAE, prominent countdown, date/time (Saturday 16 January 2027, 14:00–19:00 UAE), venue Gardenia Resort, UAE, then CTA. Keep four countdown units in one row at 320px and above. Use start 2027-01-16T14:00:00+04:00 and end 2027-01-16T19:00:00+04:00; handle upcoming/live/completed without negative values. Keep original poster and QR accessible; no new forms. Preserve Village and Game Center. Verify at 320/390/768/1280/1440px and record evidence. Prioritize important information above decorative artwork; do not promise all content fits every viewport height.


## Concept A V3 — approved UI refinements
- Remove the public-facing prototype disclaimer from the footer. This does not imply official endorsement.
- Render “Chào xuân Đinh Mùi” and “2027” with matching responsive serif typography, gold color and weight. Preserve the approved hero information hierarchy.
- Use two equal-width card columns on desktop and mobile, equal card heights within each row, and bottom-aligned full-width actions using Grid and Flexbox. Do not truncate descriptions to align buttons. Hero paired CTAs must have equal widths and heights.
- Verify at 320, 390, 768, 1280 and 1440 CSS pixels with varying description lengths; check overflow and minimum 44px action height. Preserve existing games, posters, QR links and countdown.
