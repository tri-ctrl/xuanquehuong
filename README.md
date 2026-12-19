# Xuân Quê Hương 2027

A Vietnamese festival site built with Astro static output, strict TypeScript and native CSS. All games run in the browser. The two stage games are operated on a single MC laptop with paper tickets.

## Run locally

Use Node 24.15 or a newer Node 24 release and npm. Keep the asset symlinks intact when checking out the project.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Astro. Use the Astro routes for rehearsal. The root prototype files are excluded from deployment. The original V5.5 snapshot in reference/v5.5 preserves the supplied design, URLs and historical documentation. Only the generated dist directory is published.

### Rehearse on localhost port 8080

If using Python for local rehearsal, use the built directory as the web root. From the project folder, when the local port is free, run the following commands.

```sh
npm run build
python3 -m http.server 8080 --bind ::1 --directory dist
```

Open [Loto](http://localhost:8080/tro-choi/lo-to/) or [Lucky Draw](http://localhost:8080/tro-choi/quay-so/). This command binds IPv6 loopback. On the rehearsal Mac a separate service uses the IPv4 address on port 8080. Keep the same hostname, port and browser profile for a whole session. The browser keeps separate histories for different origins.

A 404 on a game page alongside a working prototype homepage means the server may be serving the repository root. Both the routes and the /_astro/ scripts must be served from dist. Rebuild after source changes before rehearsal.

## Verify the static output

```sh
npm run check
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

The browser suite starts an Astro preview on 127.0.0.1 port 4327. Keep that port free. The layout tests update docs/testing/evidence with screenshots and JSON measurements. Stage results vary across runs. The acceptance report records the tested platform and remaining manual checks.

## Routes and editing

| Path | Purpose |
| --- | --- |
| / | Three-zone Home. The countdown uses UAE time with a 14:00 opening and 20:00 finish. |
| /lang-tet/ | Cultural illustration with nine stops and matching text controls. |
| /tro-choi/ | All nine games. Seven public activities are generated from the game catalog. |
| /tro-choi/quay-so/ | Lucky Draw, 1–100 by default. |
| /tro-choi/lo-to/ | Paper-ticket Loto, 1–90 by default. Confirm the range before use. |
| /thong-tin/ | Provisional program and family photo contest. |
| /tham-du/ | Original invitation and both external Google Forms destinations. |
| /ky-niem/ | Community news and approved memories, linked through Information and the footer. |

- Edit src/data for content, src/components for shared markup, src/pages for routes, src/styles for shared CSS and src/lib for game logic. Original posters in assets are exposed via public/assets. Do not overwrite original artwork or QR codes.
- Add approved albums and stories to src/data/gallery.ts. Use local media in assets, descriptive alternative text and Vietnamese WebVTT captions for videos. Check permission before adding identifiable photos. The photo booth runs locally and does not publish its output.
- The schedule follows the supplied provisional program. Registration explains the differing hours printed on the original invitation. Confirm the final times with the organizers.
- The package override pins the transitive css-what parser at 8.1.0 for the Astro SVG toolchain. Reassess the override when upgrading Astro or SVGO.

## Stage reliability

Project the game page directly from the MC laptop. Use **Toàn màn hình** and **Ẩn điều khiển** for the audience view. Spectators follow the displayed numbers on paper. The MC checks each physical ticket manually. The two poster QR codes are for event and vendor registration only.

The built MC pages set `connect-src 'none'` and `form-action 'none'`. Browser configuration, draws, calls, history and exports run locally. The policy is scoped to these two production pages so the Astro development server can still refresh edits.

Use HTTPS or localhost with Web Locks and local storage available. The active tab holds a per-game lock within the origin and browser profile. Separate devices, browser profiles and domains have independent histories. Use only one MC station.

Each versioned snapshot (xqh2027.v1.draw or xqh2027.v1.loto) contains settings and ordered results. The remaining pool and most recent number are derived from that history. Web Crypto selects uniformly from the remaining pool using rejection sampling. A result must be saved before its reveal begins. A conflicting tab, invalid snapshot or failed write suspends play. Damaged snapshots can be downloaded before an explicit reset. CSV files provide a human-readable backup. After a reload, automatic calling stays paused until the MC explicitly resumes it.

Load each stage page before losing connectivity. The page keeps working offline while open. A new navigation or refresh requires access to the static host. Sound uses Web Audio and an optional local Vietnamese voice. No hosted services, data collection, service worker, user accounts or credentials are needed for gameplay.

## Netlify release

Use the repository root, Node 24, build command `npm run build` and publish directory `dist`, as configured in netlify.toml. Validate a candidate on the intended HTTPS origin and rehearse on the actual hardware. Obtain explicit approval before any production deployment. If rollback is required, preserve exported results and restore the previous approved Netlify deploy. Avoid changing the site or origin during a round.

- [Vietnamese MC guide](docs/operations/EVENT_DAY_GUIDE.md)
- [Test report and captures](docs/testing/ACCEPTANCE_REPORT.md)
- [Scope](IMPLEMENTATION_PROMPT.md) and [milestone history](SESSION_STATE.md)
