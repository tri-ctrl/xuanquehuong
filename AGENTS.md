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
npm run build succeeds; type checks and tests pass; no browser console errors; responsive checks at 320/390/768/1280/1440/1920/3840; games playable with touch and keyboard; registration opens existing links; event timing uses UAE offset; content and photos approved. Verify both stage games offline after loading, including fullscreen, duplicate prevention, recovery and CSV export.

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

## V6.1 — Current implementation
IMPLEMENTATION_PROMPT.md supersedes earlier conflicting requirements. Preserve V5.5 including the V5.4 Home layout. Current colors are #9B1720, #550C15, #82151C, #C39543, #FFE5AD, #FFF5DF, #FAF2DF and #315A43. Keep stage games local to one MC browser with physical tickets. The MC projects the same game page and checks paper tickets manually. Keep the seven independent games public. Registration QR codes and links belong only to the original registration flow. No CMS. Run milestones continuously and log evidence in SESSION_STATE.md. The root prototype and reference/v5.5 are historical inputs excluded from deployment.
