# V6.1 browser and build acceptance

Tested on 19 December 2026 on macOS arm64 with Node 24.15.0, npm 11.12.1 and Playwright 1.61.1 using Chromium 149.0.7827.55. Tests target the static Astro preview over localhost. Screenshots are actual headless browser captures from the test run. Stage numbers are test draws.

## Reproducible checks

| Check | Outcome |
| --- | --- |
| npm ci | Clean lockfile install passed. |
| npm audit | Zero known findings in the installed tree at test time after the css-what override. |
| npm run check | 36 files, zero errors, warnings or hints. |
| npm test | 10 Vitest cases passed across 2 files. |
| npm run build | 15 static pages in dist. |
| Local output inspection | All 310 local references resolved, including fragment IDs. No duplicate IDs within a page. All three WebPs matched the originals with cmp. |
| npm run test:e2e | 24 passed in 1.2 minutes. No browser console errors or uncaught page errors observed by the test fixture. |

Vitest covers the opening at 10:00 UTC, closing at 16:00 UTC, rounding at boundaries, rejection sampling, eligible ranges, exclusions, locked pool, both complete pools, storage round trips and failure paths, independent session histories and reset, formatting and CSV escaping.

## Browser coverage

The final Chromium run covered all nine games. The public cases exercised desktop and touch navigation, direct and legacy links, refresh, history navigation, countdown transitions, nine village stops, poster zoom/download, registration actions, quiz scoring, wishes, cake order, memory matching, calligraphy, bamboo timing, restart and PNG export. The layout cases exercised the built pages and native fullscreen.

Two additional stage tests monitored requests and WebSocket attempts from initial navigation. Each page loaded only same-origin static resources. Chromium was disconnected before configuration, enabling audio, entering native fullscreen, hiding the controls, drawing and repeating a number. Loto also showed KINH and returned to the unchanged board. The tests observed no network requests after loading and no sockets. An output scan confirmed that only the two production MC pages set the connection and form restrictions.

Stage tests selected all 100 default draw tickets and all 90 Loto numbers with zero duplicates and the same recorded order as the visible results. They tested rapid clicks, persisted results before reveal, reload recovery, going offline after load, final button lockout, CSV downloads, restart cancellation and confirmation. The exhaustion loops passed with real timers in the earlier run. The final suite advanced browser time during those loops. Other cases tested sound controls, F/M/R/P/Space, repeated keys, native fullscreen, fallback, hidden controls, opt-in calling, KINH, a second tab, invalid data backup, failed writes, exclusions, six-digit formatting, changing prizes and a configured 10,000-ticket pool. The 10,000-ticket case drew two winners.

Testing caught vertical overflow on 1280 × 720 with the full console and on a short phone with a hidden console. The final checks passed after compacting the controls and fixing responsive sizing. The 320 × 568 Home document measured 588 px tall, allowing 20 px of natural scroll.

## Responsive measurements

All values are CSS pixels. CTA clearance is measured from the button bottom to the top of mobile navigation or the desktop viewport bottom. Both buttons measured 48 px tall with equal widths. Each organizer stayed within the top zone and all four countdown cells stayed on one row. Natural vertical scrolling is intentional on short screens.

| Viewport | Home clearance | Lucky Draw number | Loto number | Loto board text |
| --- | ---: | ---: | ---: | ---: |
| [320 × 568](evidence/home-320.jpg) | 32 | 119 | 74 | 12.8 |
| [390 × 844](evidence/home-390.jpg) | 32 | 174 | 135 | 12.9 |
| [768 × 1024](evidence/home-768.jpg) | 51.2 | 215 | 164 | 24 |
| [1280 × 720](evidence/home-1280.jpg) | 48 | 266 | 266 | 23.8 |
| [1440 × 900](evidence/home-1440.jpg) | 48 | 333 | 333 | 29.7 |
| [1920 × 1080](evidence/home-1920.jpg) | 54 | 400 | 400 | 35.6 |
| [3840 × 2160](evidence/home-3840.jpg) | 108 | 799 | 799 | 64 |

The layout suite checked all routes at each size for horizontal overflow, navigation clearance, action dimensions and card alignment. It checked computed reduced motion on Home and measured both native fullscreen pages after five draws. Both presentations fit the measured area. At 320 × 568 the Loto controls start collapsed and can be expanded and scrolled. All other measurements used visible controls. The board is highlighted with gold for called numbers and green with a white outline for the most recent number.

- Raw results for [Home](evidence/home.json), [Lucky Draw](evidence/quay-so.json) and [Loto](evidence/lo-to.json).
- [Lucky Draw on a laptop](evidence/quay-so-1280.jpg), [projector](evidence/quay-so-1920.jpg), [audience view](evidence/quay-so-audience.jpg) and [4K](evidence/quay-so-3840.jpg).
- [Loto on a phone](evidence/lo-to-320.jpg), [laptop](evidence/lo-to-1280.jpg), [projector](evidence/lo-to-1920.jpg), [audience view](evidence/lo-to-audience.jpg) and [4K](evidence/lo-to-3840.jpg).
- [Village](evidence/lang-tet-390.jpg), [game center](evidence/tro-choi-390.jpg), [program](evidence/thong-tin-1440.jpg) and [registration](evidence/tham-du-390.jpg).

## Content and operations

The original program lists reception from 13:00, opening at 14:00, gala at 17:00 and closing at 20:00 on 16 January 2027. The registration artwork prints 14:00–19:00. The site follows the provisional program and explains the discrepancy on Registration. Swift Core Image decoded both invitation QR codes to the exact prototype destinations. Playwright checks those links and intercepts Google Forms navigation locally. No data was sent and form availability or submission was not tested.

The community archive contains supplied announcements. No approved event albums or footage were available. A supplied poster served only as a local test input for the photo-frame export.

## External checks before release

- Confirm the hours and the actual ticket ranges with organizers. Verify the external forms are accepting responses.
- Rehearse with the MC laptop, physical tickets, audio output, local Vietnamese voice if installed and the actual projector or LED display. Keyboard and simulated touch tests do not establish hardware, screen reader or cross-browser acceptance.
- Offline operation covers the already-loaded stage page. Reload and first navigation need a reachable site.
- No production deployment, Netlify cloud build, physical-device test or organizer sign-off was performed.
