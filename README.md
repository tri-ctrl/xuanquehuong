# Xuân Quê Hương 2027 — Concept A prototype
Open index.html in a modern browser or run `python3 -m http.server 8080` in this directory and visit http://localhost:8080. No dependencies. Netlify manual deploy: upload this directory (index.html at root). This is a static design prototype, not the official event website.

Includes responsive home, village, games and registration screens; original posters; countdown; five demo interactions (quiz, lucky envelope, simplified cake sequence, memory, calligraphy). Three additional games are visibly marked planned. Village uses a card grid rather than finished bespoke artwork. Gallery is an empty state; no CMS or English translation yet. No registration integration beyond original external links. No browser/device acceptance testing has been performed. PLAN.md, AGENTS.md and CODEX.md guide production migration. Netlify config is for this prototype only; replace publish path with dist when Astro is implemented.

V2: centered homepage organizer/title/countdown/date/venue hierarchy; original event poster moved to expandable section and retained on registration page.


## Concept A V3 — approved UI refinements
- Remove the public-facing prototype disclaimer from the footer. This does not imply official endorsement.
- Render “Chào xuân Đinh Mùi” and “2027” with matching responsive serif typography, gold color and weight. Preserve the approved hero information hierarchy.
- Use two equal-width card columns on desktop and mobile, equal card heights within each row, and bottom-aligned full-width actions using Grid and Flexbox. Do not truncate descriptions to align buttons. Hero paired CTAs must have equal widths and heights.
- Verify at 320, 390, 768, 1280 and 1440 CSS pixels with varying description lengths; check overflow and minimum 44px action height. Preserve existing games, posters, QR links and countdown.
