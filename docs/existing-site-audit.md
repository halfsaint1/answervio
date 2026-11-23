# Existing site audit — answervio.com

Audited: 23 November 2026, from the live site (raw HTML, CSS, JS, robots, sitemap and brand files downloaded with `curl`; copies are kept in `research/`, which is git-ignored working material).

## 1. What exists today

| Item | Finding |
|---|---|
| Site structure | A single static page (`/`) with anchor sections: hero, problem statement, four "jobs", business knowledge, four steps, control, integrations, FAQ, final CTA. `/privacy`, `/terms` and `/pricing` all return **404**. |
| Stack | Hand-written HTML + one CSS file + one small vanilla JS file (header state, example-call reveal, steps rule). No framework, no trackers, no cookies observed. |
| Sitemap / robots | `robots.txt` allows all and points to `sitemap.xml`, which lists only `/` (lastmod 2026-11-21). |
| Metadata | Good: unique title, description, canonical, Open Graph and Twitter tags, `og-image.png` (1200×630), `en_GB` locale. |
| Structured data | `Organization` (name, url, logo, email) and `SoftwareApplication` (featureList, no price or rating). No fabricated rating data — good practice that the new site keeps. |
| Typography | Libre Caslon Display (headlines), Libre Caslon Text italic, Schibsted Grotesk (UI). Self-hosted WOFF2. |
| Palette | Paper `#f5f5f1`, ink `#0e1b18`, teal `#0f5e57`, amber `#f2b33d`. |
| Accessibility | Skip link, landmark roles, `aria-labelledby` sections, native `<details>` FAQ, visible focus ring, reduced-motion respected. Solid baseline. |

## 2. App links (must be preserved)

| Link text on live site | Destination (exact `href`) | Behaviour checked |
|---|---|---|
| Log in (header, footer) | `https://app.answervio.com` | Returns 200 and redirects to `https://app.answervio.com/en/login` (an Answervio-branded login page served by the LobbyStack platform). |
| Get started (header, hero, steps, final CTA) | `https://app.answervio.com` | Same destination as Log in. The login page offers "Create one" for new accounts. |

The new site uses exactly `https://app.answervio.com` for both, centralised in `src/content/site.ts`. If the team later confirms a direct sign-up URL, change it there once.

## 3. Brand assets

| Asset | Finding |
|---|---|
| `/brand/answervio-wordmark.svg` | Teal rounded tile with a white handset, an amber dot, and the word "Answervio" set as live `<text>` in Segoe UI/Helvetica/Arial (so it renders differently on every OS). |
| `/brand/favicon.svg`, `/brand/answervio-icon.svg` | The same tile and handset. **The SVG's own accessible label reads "Answervio (placeholder icon)"**. |
| `/brand/apple-touch-icon.png`, `/assets/og-image.png` | Present. |

**Conclusion:** the mark is explicitly a placeholder, so it isn't an established identity. The new site uses a refined proposal that keeps the recognisable ingredients (rounded tile, handset, amber "answered" dot) but draws the wordmark as outlines so it renders identically everywhere. The original files are preserved untouched in `public/brand/legacy/` and can be swapped back by changing one component (`src/components/brand/Logo.tsx`). This is a **proposal**, flagged in the handover report, not a silent rebrand.

## 4. Contact and company information

| Item | Status |
|---|---|
| Email | `admin@answervio.com` (shown in footer and in JSON-LD). **Verified as published**; the mailbox itself was not tested. |
| Phone number | None published. |
| Postal address / registered company / company number / VAT | None published. Legal pages therefore carry clearly marked placeholders. |
| Social profiles | None linked. |

## 5. Claims on the live site (inputs to the capabilities matrix)

Every product claim on the live page is logged with its classification in `docs/verified-product-capabilities.md`. Notable points:

- It positions Answervio for "small businesses" in general (plumber, dentist, salon). The new brief narrows this to tradespeople and service businesses.
- It uses an illustrative boiler-repair call labelled "Example call, for illustration." The new site keeps that honest labelling.
- No prices, trial terms, testimonials, customer counts or statistics are published. Good; nothing to unpick.

## 6. Strengths to keep

1. Honest, specific copy with no invented proof.
2. The example call as the central explanatory device.
3. Clear "four jobs" framing (answer, book, capture, hand off).
4. Clean metadata and structured data without fake ratings.
5. Lightweight, fast, accessible baseline.

## 7. Weaknesses to fix

1. One page only. There are no trade pages, no pricing answer and no legal pages (privacy and terms return 404, yet the app's sign-up refers to Terms and Privacy).
2. Generic audience ("small businesses"), so tradespeople don't immediately see themselves.
3. Placeholder logo with live-text wordmark.
4. The paper-plus-high-contrast-serif look is a very common template aesthetic and doesn't say "trades".
5. No photography: nothing shows the actual customer's world.
6. No contact route other than a bare email address.
7. No answer to "Can I keep my number?" or "Does it work out of hours?" in the FAQ, though both are core trade objections.

## 8. Uncommitted work

The workspace was empty apart from `docs/brief.md`. No existing codebase or uncommitted work needed preserving. A fresh git repository was initialised inside the project folder (the parent home directory is a separate repository and was not touched).
