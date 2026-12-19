# XUAN QUE HUONG 2027 — MASTER IMPLEMENTATION PROMPT V6.1

## 1. Mission

Act as a Principal Software Engineer, Senior Frontend Architect, UI/UX Designer, Game Developer, and QA Engineer.

Complete the Xuân Quê Hương 2027 website for production use during the Vietnamese community festival in the UAE.

Implement actual working functionality, not another design proposal.

Follow KISS, YAGNI, and DRY.

## 2. Recover Existing Implementation

Read and inspect:

- AGENTS.md
- CODEX.md
- PLAN.md
- README.md
- SESSION_STATE.md
- Existing index.html
- live-games.js
- live-games.css
- Existing assets and original posters
- Netlify configuration
- Git status and existing tests

The latest approved design baseline is Concept A V5.5, inheriting the approved V5.4 homepage.

Preserve all verified implementation and approved visual design.

Do not restart the project unnecessarily.

This specification supersedes the previous V6.0 multiplayer architecture.

## 3. Simplified Architecture

Use:

- Astro
- TypeScript
- Native CSS
- CSS Grid and Flexbox
- SVG
- Canvas API where necessary
- Native browser APIs
- LocalStorage
- Vitest
- Playwright
- Netlify static hosting

Reuse existing implementation where possible.

Do not implement:

- Backend server
- Database
- Supabase
- Firebase
- WebSocket
- Realtime multiplayer
- Player rooms
- Player accounts
- Host authentication
- Digital Loto tickets
- Game joining QR codes
- Online winner claims
- Payment processing
- Server-side APIs

All game operations must run locally in the MC's browser.

The audience watches the main website projected onto a large screen and plays using physical paper tickets.

No audience interaction with the website is required for Lucky Draw or Loto.

Public visitors may still play the other independent cultural games.

## 4. Product Scope

Complete:

1. Fullscreen Homepage
2. Responsive Navigation
3. Interactive Tet Village
4. Cultural Game Center
5. Lucky Draw
6. Loto
7. Fullscreen Stage Presentation
8. Event Information
9. Registration
10. Community Gallery
11. Post-event Memories
12. Netlify Deployment

All technical documentation, code, comments, and engineering identifiers must be in English.

All primary user-facing content must be in Vietnamese.

## 5. Design System

Preserve the approved Vietnamese heritage design:

- Premium editorial typography
- Traditional Vietnamese Tet culture
- Cinematic motion
- Red and gold palette
- Minimalism
- Generous negative space
- Responsive layouts

Color tokens:

- Crimson: #9B1720
- Deep crimson: #550C15
- Hero crimson: #82151C
- Imperial gold: #C39543
- Light gold: #FFE5AD
- Warm ivory: #FFF5DF
- Paper ivory: #FAF2DF
- Heritage green: #315A43

Reuse existing decorative SVG artwork, peach blossoms, lanterns, and animation.

Do not introduce generic website templates.

## 6. Homepage

Preserve the approved fullscreen three-zone layout.

The entire homepage must have a continuous red background.

### Top Center

Display:

ĐẠI SỨ QUÁN VIỆT NAM TẠI UAE

BAN LIÊN LẠC CỘNG ĐỒNG

Keep both organizer names fully visible.

### Middle Center

Display:

- Xuân Quê Hương
- 2027
- Tết Việt trên đất UAE
- Live countdown
- Event date and time
- Event location

Event date: 16 January 2027.

Event schedule: 13:00–20:00 UAE time.

Venue: Gardenia Resort, UAE.

Countdown target:

2027-01-16T14:00:00+04:00

Event completion:

2027-01-16T20:00:00+04:00

Preserve the provisional status of the published schedule.

Implement upcoming, live, and completed event states.

### Bottom Center

Display exactly two primary buttons:

- Khám phá Làng Tết
- Tham dự

Requirements:

- Equal width and height.
- Minimum 32px clearance above mobile bottom navigation.
- Minimum 48px clearance from desktop viewport bottom.
- Respect device safe-area insets.
- Never overlap navigation.

Use a three-row CSS Grid layout.

Distribute content across the available viewport height.

Allow natural scrolling on short screens.

Clicking Trang chủ must reset the scroll position.

Do not restore removed content or the Hương vị Tết quê nhà section.

Do not add additional sections below the homepage hero.

## 7. Navigation

Preserve:

- Trang chủ
- Làng Tết
- Chơi Tết
- Thông tin
- Tham dự

Support desktop navigation and mobile bottom navigation.

Ensure navigation never overlaps page content.

Support direct URLs, browser refresh, and back/forward navigation.

Suggested game routes:

- /tro-choi/quay-so/
- /tro-choi/lo-to/

Use existing routing where practical.

## 8. Interactive Tet Village

Complete the existing interactive village.

Include cultural locations, accessible hotspots, short descriptions, and links to related activities.

Support desktop mouse interaction, keyboard interaction, and mobile touch interaction.

The illustration is a cultural village experience, not an actual venue map.

Reuse existing artwork and components.

## 9. Game Center

Complete the following nine games:

- G01: Rung chuông vàng
- G02: Hái lộc đầu xuân
- G03: Gói bánh chưng
- G04: Trí nhớ ngày Tết
- G05: Xin chữ ông đồ
- G06: Quay số may mắn
- G07: Nhảy sạp
- G08: Lô tô ngày Tết
- G09: Tết Photo Booth

Remove Ô ăn quan and Bịt mắt bắt dê from the active product scope.

Remove digital Loto tickets and multiplayer player interfaces from V5.5.

Every game must have actual working logic, instructions, restart functionality, and responsive controls.

Lucky Draw and Loto are the highest-priority games.

## 10. G06 — Lucky Draw

Implement a simple, reliable festival lucky draw application.

The MC controls the game using a laptop connected to a projector or LED screen.

The audience uses physical numbered tickets.

### Configuration

Allow the MC to configure:

- Minimum ticket number
- Maximum ticket number
- Number formatting with leading zeros
- Prize name
- Optional excluded ticket numbers
- Sound enabled or disabled
- Number reveal duration

Default ticket range: 1–100.

Support up to 10,000 eligible ticket numbers.

Validate the configuration before starting.

Lock the eligible number pool after the first draw.

### Drawing Logic

Use Web Crypto API with unbiased random selection.

Select only from remaining eligible numbers.

Never draw the same number twice in a session.

Persist the selected result before starting the reveal animation.

Animation must not influence the selected result.

Disable the draw button while an animation is running.

Prevent rapid repeated clicks from producing duplicate operations.

When the pool is exhausted, disable further draws.

### Interface

Display:

- Xuân Quê Hương 2027 branding
- Current prize name
- Large animated winning number
- Recent winning numbers
- Total drawn numbers
- Remaining numbers

Provide controls:

- Quay số
- Cài đặt
- Lịch sử
- Toàn màn hình
- Bật/Tắt âm thanh
- Xuất kết quả
- Phiên mới

Use a premium gold number reveal on a crimson background.

Add tasteful celebration effects after revealing the winner.

### History

Record:

- Draw sequence
- Winning ticket number
- Prize name
- Timestamp

Allow CSV export.

Preserve results across browser refreshes.

Require confirmation before resetting the session.

Do not provide silent reroll or winner deletion functionality.

The MC verifies physical winning tickets manually.

## 11. G08 — Loto

Implement a traditional festival number-calling application.

The audience uses physical paper Loto tickets.

No digital tickets or participant interaction are required.

### Configuration

Allow the MC to configure:

- Number pool
- Sound enabled or disabled
- Reveal duration
- Optional automatic calling interval

Default number pool: 1–90.

Confirm the actual number range against the physical tickets before the event.

### Number Calling

- Draw uniformly from remaining numbers using Web Crypto.
- Never call the same number twice in a round.
- Persist every result before revealing it.
- Preserve the exact calling order.
- Prevent repeated clicks during animations.
- Disable calling when all numbers are exhausted.

### Presentation Layout

Display:

- Lô tô ngày Tết
- Large latest called number
- Complete number board
- Highlighted previously called numbers
- Distinct highlight for the latest number
- Recent number history
- Total called numbers
- Remaining number count

Use large, high-contrast typography suitable for viewing from a distance.

### MC Controls

Provide:

- Gọi số tiếp theo
- Tạm dừng
- Tiếp tục
- Đọc lại số
- Toàn màn hình
- Bật/Tắt âm thanh
- Lịch sử
- Xuất kết quả
- Ván mới

Manual number calling is the default mode.

Automatic calling is optional and must be explicitly enabled.

Pause automatic calling when the MC needs to verify a physical winning ticket.

### Winner Celebration

Provide a KINH! button.

When pressed:

- Pause automatic calling.
- Display a large celebration message.
- Play an optional celebration sound.
- Preserve the current number and history.

The MC manually verifies the physical winning ticket.

The application must not claim to automatically verify paper tickets.

### Persistence

Save the number pool, called numbers, calling order, current number, and settings in LocalStorage.

Restore the current round after browser refresh.

Require confirmation before starting a new round.

Allow CSV export of called numbers.

## 12. Stage Presentation Mode

Both Lucky Draw and Loto must support fullscreen presentation directly from their game pages.

Do not build separate multiplayer display applications.

Use the browser Fullscreen API.

Provide a graceful fallback if fullscreen is unavailable.

Presentation mode must:

- Hide normal website navigation.
- Hide unnecessary information.
- Maximize the number display.
- Maintain readable typography.
- Preserve the red and gold event branding.
- Fit a 16:9 projector or LED screen.
- Avoid horizontal and vertical clipping.

Provide compact MC controls that can be hidden during presentation and revealed when needed.

Support keyboard shortcuts:

- Space: draw or call next number
- F: toggle fullscreen
- P: pause or resume automatic Loto calling
- M: toggle sound
- R: repeat the current number

Ignore game shortcuts when typing in configuration inputs or when a confirmation dialog is open.

Do not provide an unconfirmed keyboard shortcut for resetting the game.

Prevent repeated keyboard events from triggering multiple draws.

## 13. Audio and Motion

Use locally bundled audio assets with appropriate usage rights, or generate simple original sound effects using Web Audio API.

Provide:

- Number rolling sound
- Number reveal sound
- Winner celebration sound
- Optional Vietnamese number announcement

Use browser Speech Synthesis for Vietnamese announcements when available.

Do not depend on external speech services.

Handle missing Vietnamese voices gracefully.

Sound must be optional.

Respect browser autoplay restrictions.

Respect prefers-reduced-motion.

Animations must never alter game results.

## 14. Local Persistence and Reliability

Use LocalStorage for:

- Lucky Draw configuration
- Lucky Draw history
- Loto configuration
- Loto calling history
- Current game state
- Sound preferences

Use versioned storage keys.

Validate restored data.

Handle unavailable or corrupted LocalStorage gracefully.

Do not silently reset an active game.

Prevent multiple tabs from independently modifying the same active game session.

Provide CSV exports as an additional result backup.

All game assets must be bundled locally.

Games must continue working without an internet connection after all required game assets have loaded.

Do not add a service worker unless offline reload is explicitly required.

## 15. Event Information

Preserve the original program poster and photo contest poster.

Provide:

- Responsive poster display
- Fullscreen image viewer
- Zoom
- Download
- Accessible alternative text
- Readable event schedule

Verify information against the supplied original posters.

Do not fabricate or modify event details.

## 16. Registration

Reuse the existing attendee and vendor Google Forms links.

Preserve original registration posters and QR codes.

Provide direct registration links for mobile users.

Do not create new Google Forms.

Do not create a registration database.

## 17. Gallery

Implement a lightweight static gallery for:

- Event photographs
- Videos
- Community news
- Photo albums
- Post-event memories

Use static content and local assets.

Do not introduce a CMS or database.

Publish only supplied and authorized content.

Do not present generated images as actual event photographs.

## 18. Responsive and Accessibility

Test at minimum:

- Mobile: 320 × 568
- Mobile: 390 × 844
- Tablet: 768 × 1024
- Laptop: 1280 × 720
- Desktop: 1440 × 900
- Projector: 1920 × 1080
- Large LED: 3840 × 2160

Verify:

- No navigation overlap
- No clipped organizer names
- No horizontal overflow
- Equal homepage CTA dimensions
- Required CTA clearance
- Readable game numbers
- Accessible controls
- Keyboard interaction
- Reduced-motion behavior

Prioritize desktop and 16:9 presentation layouts for Lucky Draw and Loto.

## 19. Testing

Implement and execute unit tests for:

- Countdown lifecycle
- Random number selection
- Number uniqueness
- Ticket range validation
- Excluded numbers
- Exhausted number pools
- LocalStorage persistence
- Invalid stored state
- CSV export
- Game reset

Implement browser tests for:

- Homepage responsive layout
- Navigation
- All nine games
- Lucky Draw number reveal
- Loto number board
- Rapid repeated clicks
- Browser refresh recovery
- Fullscreen entry and exit
- Keyboard shortcuts
- Sound controls
- Reset confirmation
- Winner celebration
- Registration links

Test Lucky Draw until the configured number pool is exhausted.

Test Loto until all 90 numbers have been called.

Verify that no duplicate numbers occur.

Test offline operation after the required game assets are loaded.

Capture actual browser screenshots for desktop, mobile, and stage presentation.

Do not report unexecuted tests as passed.

## 20. Implementation Milestones

### M00 — Repository Recovery

Inspect the existing project and preserve verified implementation.

Remove obsolete multiplayer requirements from active documentation.

### M01 — Production Foundation

Reconcile Astro, TypeScript, reusable components, testing, and Netlify configuration.

### M02 — Homepage and Navigation

Complete responsive layout and approved visual design.

### M03 — Lucky Draw

Complete the production-ready Lucky Draw game.

### M04 — Loto

Complete the production-ready paper-ticket Loto game.

### M05 — Stage Presentation

Complete fullscreen presentation, keyboard shortcuts, audio, and reliability.

### M06 — Cultural Games and Tet Village

Complete the remaining games and interactive village.

### M07 — Event Content

Complete information, registration, and gallery.

### M08 — Testing and Optimization

Execute all required tests and resolve verified defects.

### M09 — Production Release

Complete production build, Netlify configuration, documentation, and event-day instructions.

## 21. Deployment

Use Netlify static hosting.

Build command:

npm run build

Publish directory:

dist

The website must build without external credentials.

No database, backend, API keys, or paid service should be required for the core implementation.

Do not deploy to production without explicit authorization.

## 22. Documentation

Maintain:

- AGENTS.md
- CODEX.md
- PLAN.md
- README.md
- SESSION_STATE.md
- IMPLEMENTATION_PROMPT.md
- docs/testing/ACCEPTANCE_REPORT.md
- docs/operations/EVENT_DAY_GUIDE.md

The event-day guide must be written in Vietnamese.

Explain how to:

- Open the website
- Connect a laptop to a projector
- Configure ticket numbers
- Start Lucky Draw
- Start Loto
- Enter fullscreen
- Use keyboard shortcuts
- Pause the game
- Verify physical winning tickets
- Export results
- Recover after browser refresh
- Start a new session

## 23. Autonomous Execution

Continue implementing all eligible milestones automatically.

Do not stop after each individual task.

Do not repeatedly ask the user to type CONTINUE.

Update SESSION_STATE.md after each milestone with:

- Completed tasks
- Remaining tasks
- Changed files
- Executed commands
- Actual test results
- Known defects
- Blockers
- Next eligible task

Stop only when a genuine blocker requires user intervention or all eligible tasks are complete.

## 24. Definition of Done

The website is complete when:

- Approved homepage design is preserved.
- All public pages are implemented.
- All nine games are playable.
- Lucky Draw works without duplicate results.
- Loto works without duplicate numbers.
- Both games support fullscreen stage presentation.
- Both games recover correctly after browser refresh.
- Both games operate locally without a backend.
- Responsive tests pass.
- Production build succeeds.
- Netlify deployment configuration is ready.
- Documentation and actual test evidence are complete.

## 25. Start Implementation

Begin now.

Recover the existing V5.5 repository.

Replace the obsolete V6.0 multiplayer specification with this V6.1 simplified specification.

Reuse existing working functionality.

Implement the actual application, execute tests, capture browser evidence, and continue automatically through all eligible milestones.