# AGENTS.md
## Mission
Build a polished, mobile-first Vietnamese Tet community website for Netlify. Concept A is authoritative. Preserve the approved prototype and supplied posters; do not redesign without approval.
## Engineering constraints
Use Astro static output, TypeScript strict mode, CSS tokens and minimal client JS. No database, backend, microservices, new Google Forms, registration tracking or unnecessary dependencies. Existing external registration URLs are navigation only. Do not invent event details. Keep content separate from components. No secrets in repository. Use original/licensed artwork and fonts with Vietnamese support.
## UX rules
Palette red #A61018, gold #D5A343, paper #FAF2DD, green #28543C, pink #ECA1B0. Editorial serif headings and readable body type. Desktop and mobile must share information hierarchy. Touch targets >=44px, visible focus, semantic landmarks, keyboard navigation, reduced motion, no autoplay audio. Mobile bottom nav must not obscure content. Village illustration is not a venue map. No unverified official claims.
## Workflow
Read PLAN.md and CODEX.md before changes. Inspect existing files and git status. Work one milestone at a time; reuse existing code. Run relevant checks and report actual outcomes. Never mark untested work verified. Record changed files, decisions, blockers and next milestone in SESSION_STATE.md. Do not overwrite user changes or deploy production without approval.
## Acceptance
npm run build succeeds; type checks and tests pass; no browser console errors; responsive checks at 320/390/768/1440; games playable with touch and keyboard; registration opens existing links; event timing uses UAE offset; content and photos approved. CMS authentication must be tested before enabling write access.

## Approved homepage revision (supersedes earlier hero layout)
The homepage hero must be centered and ordered: organizer information (Đại sứ quán Việt Nam tại UAE, phối hợp với Ban Liên lạc cộng đồng), event title Xuân Quê Hương 2027, subtitle Tết Việt trên đất UAE, prominent countdown, date/time (Saturday 16 January 2027, 14:00–19:00 UAE), venue Gardenia Resort, UAE, then CTA. Keep four countdown units in one row at 320px and above. Use start 2027-01-16T14:00:00+04:00 and end 2027-01-16T19:00:00+04:00; handle upcoming/live/completed without negative values. Keep original poster and QR accessible; no new forms. Preserve Village and Game Center. Verify at 320/390/768/1280/1440px and record evidence. Prioritize important information above decorative artwork; do not promise all content fits every viewport height.


## Concept A V3 — approved UI refinements
- Remove the public-facing prototype disclaimer from the footer. This does not imply official endorsement.
- Render “Chào xuân Đinh Mùi” and “2027” with matching responsive serif typography, gold color and weight. Preserve the approved hero information hierarchy.
- Use two equal-width card columns on desktop and mobile, equal card heights within each row, and bottom-aligned full-width actions using Grid and Flexbox. Do not truncate descriptions to align buttons. Hero paired CTAs must have equal widths and heights.
- Verify at 320, 390, 768, 1280 and 1440 CSS pixels with varying description lengths; check overflow and minimum 44px action height. Preserve existing games, posters, QR links and countdown.
