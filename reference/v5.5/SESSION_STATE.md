# Session state
P0: Concept A and revised homepage hierarchy selected; final artwork and production approval pending.
Prototype V2: homepage revised; Village and Game Center retained.
P1–P6: not started.

Validation: node --check passed. Chromium browser test blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR); responsive and game acceptance remain pending.


## V3
Implemented footer copy removal, matched spring/year typography, two-column equal-height cards and bottom-aligned actions. Browser visual verification pending.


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

Chromium inline HTML layout checks: navigation Information → Home and no horizontal overflow at 1440×900, 1280×720, 390×844, 320×568, 768×1024. At 320×568 document height 571px (natural scrolling). Direct file navigation blocked; external assets and physical devices not verified.


## V5.4 — CTA clearance
Keep the three-zone home layout. Reserve at least 32 CSS px between CTA bottom and mobile navigation top, and 48 CSS px below CTA on desktop. Mobile navigation stays in normal flow on home and respects safe-area inset. Short viewports may scroll naturally. Preserve equal CTA dimensions and all other features.

Chromium check after Information → Home: 1440×900 gap 48px; 1280×720 gap 48px; 768×1024 gap 51.2px; 390×844 gap 32px; 320×568 gap 32px with 18px vertical scroll. No horizontal overflow. Physical devices not tested.


## V5.5 live games
Lucky draw (1–100 default, configurable to 10,000) and 90-number loto replace O An Quan and blindfold goat game. Browser-local state, no duplicate draws, fullscreen host display, optional Vietnamese speech, local 3×5 ticket with row win. No shared session or remote synchronization. For multi-device live play, implement an authorized host and realtime room as a separate milestone. Preserve all V5.4 homepage requirements.
