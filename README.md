# Answervio marketing site

The marketing website for [Answervio](https://answervio.com), an AI receptionist for tradespeople. It's built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4, with design tokens as CSS custom properties. There's no database or CMS: content lives in typed files in `src/content/`.

The product itself lives at `https://app.answervio.com`. Trial signups go to `/en/signup` on the app and login links go to its root.

The trial, GBP plans and extra minute rates in `src/content/pricing.ts` drive the marketing pages and monthly cost estimate. The app manages activation, call metering, trial expiry and billing separately. Before publishing a pricing change, check that the app honours the advertised terms.

## Requirements

- Node.js 20.9 or newer (developed on Node 24)
- npm

## Install and run

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start                # serves the build on port 3000
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin used in canonical links, the sitemap, robots.txt, Open Graph and JSON-LD. Defaults to `https://answervio.com` |
| `NEXT_PUBLIC_LOBBYSTACK_ORIGIN` | For live voice trial | Origin of your self-hosted LobbyStack admin app (no trailing slash). Allows the microphone Permissions-Policy for that origin. |
| `NEXT_PUBLIC_LOBBYSTACK_WIDGET_KEY` | For live voice trial | Website widget key from LobbyStack (Agents → Channels → Website widget). Loads `/embed.js?key=…` on the home page. |
| `GOOGLE_PLACES_API_KEY` | Optional | Google Places Autocomplete for the hero business search. Without it, `/api/places` uses Photon (OpenStreetMap). |
| `RESEND_API_KEY` | For the contact form | API key from [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | For the contact form | Where enquiries are delivered. Comma-separate several addresses |
| `CONTACT_FROM_EMAIL` | For the contact form | Sender on a domain verified in Resend, for example `Answervio website <website@answervio.com>` |

Never commit `.env*` files. Only `.env.example` is tracked.

### Contact form behaviour

Both `/contact` and the pricing enquiry form post to `src/app/api/contact/route.ts`. The route:

- accepts JSON only;
- checks a hidden honeypot field and a minimum fill time of 2.5 seconds;
- rate-limits each IP address to 5 requests per 10 minutes, in memory;
- validates every field on the server, using the same rules as the browser;
- sends the message through the Resend REST API, with the visitor's address as `reply_to`.

The form never reports success unless Resend accepted the message. When something fails, it says so:

| Situation | Response | What the visitor sees |
| --- | --- | --- |
| Any of the three Resend variables missing | `503 not_configured` | "Our contact form isn't connected yet, so your message hasn't been sent. Please email admin@answervio.com instead." |
| Resend error or 10-second timeout | `502 delivery_failed` | "Something went wrong and your message wasn't sent. Please try again, or email …" |
| More than 5 messages in 10 minutes from one IP | `429 rate_limited` | Asked to wait a few minutes, or to email instead |
| Honeypot filled or submitted too fast | `400 bad_request` | "We couldn't send that message. Please try again in a moment, or email …" |
| Invalid fields | `422 invalid` | Inline errors and an error summary |
| Network failure in the browser | (no response) | "We couldn't reach the server, so your message wasn't sent …" |

The server logs the reason for each delivery failure with `console.error`. No submissions are stored.

The rate limit is per server instance. On serverless hosting with many instances, add a shared store (for example Upstash Redis) or use the host's firewall or rate-limiting rules.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build. Prerenders every marketing page |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals and TypeScript rules) |
| `npm run typecheck` | Generates route types, then runs `tsc --noEmit` |
| `npm run test:e2e` | Playwright tests, including axe accessibility checks. Starts `next start` on port 3200 unless `BASE_URL` is set |
| `npm run check:links` | Crawls a running site (default `http://localhost:3200`) and checks internal links, anchors and external links |
| `npm run screenshots -- <baseUrl> <outDir> <routes> <widths>` | Captures screenshots, for example `npm run screenshots -- http://localhost:3200 docs/screenshots/home / 320,1440`. Full-page by default; set `FULL=0` for viewport-only shots |
| `node scripts/state-screenshots.mjs` | Captures interactive states: menu open, FAQ open, mid-call demo, form errors |
| `node scripts/overflow-matrix.mjs` | Reports horizontal overflow for every route at 320–1920px |

Run `npx playwright install chromium` once before the first test run.

## Project structure

```
src/
  app/                    routes (App Router), metadata, sitemap, robots, OG image, API route
    api/contact/route.ts  contact form handler
    solutions/[slug]/     six trade pages, statically generated
    resources/[slug]/     article route; only "published" articles are generated
  components/
    brand/                logo (proposal)
    layout/               header (mobile menu), footer
    product/              job sheet, transcript, interactive call demo
    sections/             page sections (hero, features, FAQ, CTA, legal layout)
    forms/                contact form
    seo/                  JSON-LD helper
    ui/                   button and text links
  content/                all copy: site, home, features, trades, FAQ, resources, photos
  lib/                    metadata helper, contact validation
public/
  images/photos/          Unsplash photography (see docs/asset-inventory.md)
  brand/                  logo mark; legacy/ holds the untouched live-site files
tests/                    Playwright specs
scripts/                  screenshot, overflow and link-check tools
docs/                     research, strategy, testing and handover documents
```

## Editing content

- **Copy:** edit the files in `src/content/`. Components hold no marketing copy apart from section headings.
- **A new trade:** add an object to `trades` in `src/content/trades.ts`. The page, sitemap entry and links are generated from it.
- **An article:** add it to `articles` in `src/content/resources.ts` with `status: "published"` once it has been reviewed. Drafts are never routed or listed.
- **FAQ:** edit `src/content/faq.ts`. Items with `home: true` appear on the homepage. The `/faq` page and its FAQPage JSON-LD use them all.

Product claims must stay within `docs/verified-product-capabilities.md`.

## Deploying

This is a standard Next.js app. It deploys to Vercel, Netlify, Cloudflare (with OpenNext), or any Node host running `npm run build && npm run start`.

1. Set the environment variables above in the host's dashboard.
2. In Resend, verify the sending domain (SPF and DKIM records) before setting `CONTACT_FROM_EMAIL`.
3. Point `answervio.com` at the host. Leave `app.answervio.com` as it is.
4. After deploying, submit a real test message through `/contact` and confirm it arrives.

Security headers (HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `nosniff`) are set in `next.config.ts`.

## Documentation

| Document | Contents |
| --- | --- |
| `docs/brief.md` | The original brief |
| `docs/existing-site-audit.md` | Audit of the live answervio.com |
| `docs/competitive-research.md` | Competitor review |
| `docs/verified-product-capabilities.md` | What Answervio is confirmed to do, and what's conditional or unverified |
| `docs/design-skills.md` | Design skills installed and how they were used |
| `docs/website-strategy.md`, `docs/sitemap.md` | Positioning, messaging, page structure |
| `DESIGN.md` | Design system |
| `docs/asset-inventory.md` | Image, font and icon sources and licences |
| `docs/testing-results.md` | Test results with real numbers |
| `docs/handover-report.md` | What was built, what's outstanding, risks |
