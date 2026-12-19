# Implementation plan — Xuân Quê Hương 2027
## Scope and design authority
Concept A: Vietnamese traditional heritage. The supplied posters are the event identity. Prototype is a visual and interaction baseline, not a production implementation. Event: 16 January 2027, 14:00–19:00 UAE time, Gardenia Resort (exact address pending). No new registration forms or registration data collection.
## P0 — Approve design
Review index.html at 1440, 1024, 768, 390 and 320 CSS pixels. Approve typography, hierarchy, colors, mobile navigation, and artwork direction. Commission or license original folk-art illustrations, village scene and goat mascot; do not substitute generic Chinese festival imagery. Confirm organizer permission and exact venue. 
## P1 — Production foundation (2 days estimate)
Astro static output, TypeScript, plain CSS tokens, reusable Header/Footer/EventHero/ActivityCard. Routes /, /lang-tet, /tro-choi, /tham-du, /ky-niem, /tin-tuc. Vietnamese primary; English translations reviewed before publication. Netlify build npm run build, publish dist. Preserve poster assets and original QR destinations. Add SEO, OG, sitemap and responsive images.
## P2 — Homepage and village (2–3 days estimate)
Implement approved editorial hero, event countdown using +04:00, post-event state, activities and contest poster. Replace village grid with an accessible illustrated SVG scene with clickable landmarks and equivalent text list. Never imply it is the actual venue map. Keep animation optional and reduced-motion compliant.
## P3 — Game center (3–5 days estimate)
Port quiz, lucky envelopes, memory, simplified cake sequence and calligraphy. Add O An Quan with reviewed rules and tests, rhythm-based bamboo game, goat game and optional local-only photo frame export. No shared leaderboard or real prizes without separate approval. Touch, keyboard, restart, instructions and feedback for each game. Keep game modules isolated and lazy loaded.
## P4 — Content and gallery (2 days estimate)
Astro content collections for articles, albums and event information. Use Markdown and optimized media first; add Decap CMS only after Git-based authentication and editorial workflow are verified. Do not publish attendee photos without permission; avoid unnecessary child identifiers. Video links or embeds only when approved.
## P5 — QA and release (2 days estimate)
Run build, type checks, unit tests and Playwright desktop/mobile. Verify navigation, game rules, QR links, countdown before/during/after event, keyboard and screen reader basics, reduced motion, no overflow at 320px, no console errors. Aim Lighthouse mobile performance and accessibility >=90 on representative pages; record actual results. Deploy preview, obtain organizer signoff, then production. Rollback via prior Netlify deploy.
## P6 — After event
Replace countdown with recap, publish approved albums and results, archive event content. No fabricated photos, attendance numbers, awards or schedules.

## Approved homepage revision (supersedes earlier hero layout)
The homepage hero must be centered and ordered: organizer information (Đại sứ quán Việt Nam tại UAE, phối hợp với Ban Liên lạc cộng đồng), event title Xuân Quê Hương 2027, subtitle Tết Việt trên đất UAE, prominent countdown, date/time (Saturday 16 January 2027, 14:00–19:00 UAE), venue Gardenia Resort, UAE, then CTA. Keep four countdown units in one row at 320px and above. Use start 2027-01-16T14:00:00+04:00 and end 2027-01-16T19:00:00+04:00; handle upcoming/live/completed without negative values. Keep original poster and QR accessible; no new forms. Preserve Village and Game Center. Verify at 320/390/768/1280/1440px and record evidence. Prioritize important information above decorative artwork; do not promise all content fits every viewport height.


## Concept A V3 — approved UI refinements
- Remove the public-facing prototype disclaimer from the footer. This does not imply official endorsement.
- Render “Chào xuân Đinh Mùi” and “2027” with matching responsive serif typography, gold color and weight. Preserve the approved hero information hierarchy.
- Use two equal-width card columns on desktop and mobile, equal card heights within each row, and bottom-aligned full-width actions using Grid and Flexbox. Do not truncate descriptions to align buttons. Hero paired CTAs must have equal widths and heights.
- Verify at 320, 390, 768, 1280 and 1440 CSS pixels with varying description lengths; check overflow and minimum 44px action height. Preserve existing games, posters, QR links and countdown.
