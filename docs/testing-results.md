# Testing results

All results come from the production build (`npm run build && next start -p 3200`) on the development machine: Windows 11, Node 24.14.0, Playwright Chromium build 1255. They were recorded on 23 November 2026. Every number below was measured. Nothing is estimated.

## Summary

| Check | Result |
| --- | --- |
| `npm run typecheck` (`next typegen` + `tsc --noEmit`) | Pass, 0 errors |
| `npm run lint` (ESLint 9, `next/core-web-vitals` + TypeScript) | Pass, 0 errors, 0 warnings |
| `npm run build` | Pass. 24 static or SSG pages; `/api/contact` is dynamic |
| Playwright end-to-end (`npm run test:e2e`) | **58 / 58 passed**, twice in a row against the same server (35.7 s and 34.1 s) |
| axe, serious and critical, WCAG 2.0/2.1/2.2 A and AA (inside the e2e suite) | 0 violations on all 17 routes |
| axe, every impact level plus best-practice rules (separate run) | 0 reproducible violations (see note) |
| Horizontal overflow, 17 routes × 8 widths | Worst overflow **0 px** |
| Link check (`npm run check:links`) | 17 pages crawled, 60 links and anchors checked, **0 broken** |
| Impeccable `detect` (source and URLs) | 0 primary findings; 1 advisory (see below) |
| Lighthouse | See the table below. Accessibility, Best Practices and SEO are 100 on every page tested |

**axe note.** The first full run reported one `color-contrast` violation on `/`. Three reruns on a fresh load, and one after waiting 1.5 seconds, reported none. The likely cause is that axe sampled the hero job sheet during its 520 ms fade-in, while its text was still partly transparent. The resting colours pass. The e2e suite, which waits for load, has never flagged it.

## Playwright suite

Files: `tests/pages.spec.ts` and `tests/interactions.spec.ts`. Route list: `tests/routes.ts`.

**Per route (17 routes):**

- HTTP 200;
- exactly one `<h1>`;
- a title, meta description and canonical URL;
- no serious or critical axe violations;
- no horizontal overflow at 320 px.

**Site-wide:**

- page titles are unique;
- unknown URLs return 404, with the header and a contact link;
- `/sitemap.xml` lists every route, and `/robots.txt` links the sitemap and contains `Disallow: /api/`;
- JSON-LD contains Organization and SoftwareApplication but no `aggregateRating`, `offers` or `price`.

**Interactions:**

- **Header (1440 px).**
  - All five nav links are visible.
  - "Log in" and "Get started" go to `https://app.answervio.com`.
  - After navigating to Pricing, that link has `aria-current="page"`.
- **Mobile menu (375 and 390 px):**
  - it opens as a modal dialog;
  - 12 presses of Tab keep focus inside it;
  - the page scroll is locked while it's open;
  - Escape closes it, returns focus to the menu button and releases the scroll lock;
  - choosing a link navigates and closes the menu.
- **Skip link.** It's the first Tab stop. Enter moves to `#main`, and `main` receives focus.
- **FAQ.**
  - A homepage item opens with Enter and closes with Space.
  - `/faq` search filters the list and shows "No questions match" for nonsense.
- **Call demo:**
  - the full transcript and the stamped job sheet render before any interaction, with the live region empty;
  - Start again clears the sheet, and Next line fills one row and makes the live region announce;
  - Resume plays through to the stamp, with all four rows filled;
  - Pause stops progress for 3 seconds.
- **Contact form:**
  - an empty submit shows an error summary that takes focus, and name, email and message get `aria-invalid`;
  - an invalid email shows only the email error;
  - a valid submit with no Resend configuration gets 503 `not_configured` and shows "wasn't sent" with an admin@answervio.com link. If Resend is configured, the test instead expects 200 and the success heading.
- **Contact API:**
  - 415 for non-JSON requests;
  - 400 with `ok: false` for a too-fast submit or a filled honeypot;
  - 422 with errors for name, email, topic and message;
  - after five 422 responses from one client, the sixth and seventh requests get 429.
- **Journeys:**
  - Home → Heating engineers (h1 checked) → the "Get started" link points to the app.
  - Home → Pricing in the header → the enquiry form starts with "Pricing" selected.
  - Plumbers → "Ask us a question" → `/contact`.
  - The features page has all six anchors, and the on-page nav moves to `#transfers`.

The API tests send a unique `x-forwarded-for` value on each run, because the rate limiter keeps counts in memory for the life of the server.

## Responsive checks

`node scripts/overflow-matrix.mjs` loads every route at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px and measures `scrollWidth - clientWidth`. It found **0 px at every one of the 136 combinations**.

Two overflow bugs were found and fixed along the way:

- the features page at 320 px created implicit grid columns;
- long values in the business-knowledge rows didn't truncate.

## Link check

`node scripts/check-links.mjs http://localhost:3200` crawls from `/` and follows every internal link. It also checks that each `#fragment` target exists and requests every external URL.

| External link | Status | Final URL |
| --- | --- | --- |
| https://app.answervio.com | 200 | https://app.answervio.com/en/login |
| https://ico.org.uk/make-a-complaint/ | 200 | same |

`mailto:admin@answervio.com` links aren't fetched.

## Lighthouse 12

Command: `npx lighthouse@12 <url> [--preset=desktop]`, headless Chromium 1255, default throttling (simulated slow 4G and 4× CPU on mobile).

**Read these with care.** The machine's Lighthouse `benchmarkIndex` varied between about 300 and 1,165 across runs. It depends on what else is running, and a typical laptop scores about 1,000–2,000. Low scores here overstate the slowness, and the run-to-run spread is wide. Measure again on the production host, for example with PageSpeed Insights.

Final run (JSON in `research/lh/`, which is not committed):

| Page | Form factor | Benchmark | Performance | A11y | Best practices | SEO | FCP | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Mobile | 972 | 65 | 100 | 100 | 100 | 1.1 s | 3.2 s | 0 | 2,080 ms |
| Plumbers | Mobile | 672 | 79 | 100 | 100 | 100 | 1.1 s | 3.0 s | 0 | 600 ms |
| Features | Mobile | 1,165 | 81 | 100 | 100 | 100 | 1.0 s | 3.1 s | 0 | 530 ms |
| Contact | Mobile | 754 | 80 | 100 | 100 | 100 | 0.9 s | 3.1 s | 0 | 570 ms |
| FAQ | Mobile | 704 | 85 | 100 | 100 | 100 | 0.9 s | 2.8 s | 0 | 420 ms |
| Home | Desktop | 682 | 75 | 100 | 100 | 100 | 0.3 s | 0.7 s | 0 | 600 ms |
| Plumbers | Desktop | 648 | 99 | 100 | 100 | 100 | 0.5 s | 0.7 s | 0 | 70 ms |
| Features | Desktop | 670 | 99 | 100 | 100 | 100 | 0.3 s | 0.7 s | 0 | 70 ms |
| Contact | Desktop | 635 | 99 | 100 | 100 | 100 | 0.3 s | 0.6 s | 0 | 70 ms |
| FAQ | Desktop | 694 | 99 | 100 | 100 | 100 | 0.3 s | 0.7 s | 0 | 90 ms |

An earlier run, made while the machine was busier (benchmark 293–492), scored mobile Performance 57–65 and desktop 81–90 on the same pages. The features page changed slightly after the final run: one illustration lost its backdrop panel. That's a markup-only change and wasn't re-measured.

**Home page Total Blocking Time is the weak spot.** Here's what was investigated:

- The hero image is preloaded. It's 16 KB and loads in about 90 ms. LCP waits on the main thread, not the network.
- On mobile, about 1.5 s of home's main-thread time is a long task Lighthouse can't attribute to any script. A Chrome trace at 4× CPU throttling showed layout passes of 200–300 ms on home, against under 80 ms on `/faq`. Home is the longest page, at 825 DOM elements.
- A/B tests turning off `text-wrap: pretty`, `text-wrap: balance`, the job sheet's CSS mask and all animations made no difference outside the noise. Adding `content-visibility: auto` to below-the-fold sections didn't help either.
- JavaScript is about 161 KB transferred, mostly the React and Next runtime. The only client components are the header, call demo, FAQ search and contact form.

The issue is still open. The next step is to profile on a normal machine before changing anything.

## Impeccable detector

`impeccable detect` (v4.10.0). `src/` and these URLs were scanned at 390×844, plus 1440×900 where noted:

| Target | Result |
| --- | --- |
| `src/` | 0 findings |
| `/` at 390 and at 1440 | 0 findings |
| `/features` at 390 and at 1440 | 0 findings, after removing the backdrop panel behind the summary job sheet (it was flagged as nested cards) |
| `/contact` at 390 | 0 findings |
| `/solutions/plumbers` at 390 | 1 advisory: "day." alone on the last line of one setup step. Advisory only; left as is |

## Screenshots

All captured from the production build by `scripts/screenshots.mjs` and `scripts/state-screenshots.mjs`.

- **Home, full page, at every test width:**
  - `docs/screenshots/home/home-320.png`, `home-375.png`, `home-390.png`, `home-430.png`
  - `docs/screenshots/home/home-768.png`, `home-1024.png`, `home-1440.png`, `home-1920.png`
- **Interaction states** (`docs/screenshots/states/`):
  - `mobile-menu-open-390.png`: mobile menu open
  - `faq-open-1440.png`: FAQ item open
  - `call-demo-mid-call-1440.png`: call demo paused at line 3, with the job sheet half-filled and "Call in progress"
  - `contact-errors-390.png`: validation errors with the summary
  - `contact-not-configured-1440.png`: honest "Your message wasn't sent" message with the email fallback
- **Every route at every width (viewport only):** 136 files (17 routes × 8 widths), `docs/screenshots/pages/<route>-<width>.png`. They're git-ignored to keep the repository small. Regenerate them with `FULL=0 npm run screenshots -- http://localhost:3200 docs/screenshots/pages <comma-separated routes>`.

The first batch of viewport shots was faulty. The site sets `scroll-behavior: smooth`, so the script's return to the top was still animating at capture time, and some captures were blank or mid-page. The script now scrolls instantly. All 136 shots and the 8 full-page home shots were regenerated from the final build, and spot-checked.

## Not tested

- **Real email delivery.** No Resend credentials were available. Only the not-configured path was exercised end to end.
- **Other browsers.** Only Chromium was tested: no Safari/WebKit, Firefox or real mobile devices.
- **Assistive technology.** No hands-on testing with screen readers (NVDA, VoiceOver). Keyboard and focus behaviour was tested by automation.
- **Production hosting.** Lighthouse and the rate limiter were exercised locally only.
