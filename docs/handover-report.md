# Handover report

A new multi-page marketing site for Answervio, built to `docs/brief.md`. It's a Next.js 16 App Router project with TypeScript and Tailwind CSS 4, and the design tokens are CSS variables. All copy lives in typed content files. Setup and commands are in `README.md`.

## Routes built

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, the problem, an interactive example call, four core features, before and after, control, trades, setup steps, integrations, FAQ |
| `/how-it-works` | Four setup steps, what happens on a call, what it won't do, common setup questions |
| `/features` | Six features, each with an anchor, illustration and an honest "Worth knowing" limit |
| `/solutions` | Trade index |
| `/solutions/plumbers`, `/electricians`, `/heating-engineers`, `/roofers`, `/builders`, `/property-maintenance` | Six separately written trade pages. Each has its own example call, problems, setup notes and FAQs |
| `/pricing` | Honest enquiry page. No prices are published (see below) |
| `/faq` | Searchable, categorised FAQ with FAQPage structured data |
| `/contact` | Contact form, published email address, emergency note |
| `/resources` | Resource hub with the setup checklist. Zero articles are published; the structure is ready |
| `/resources/[slug]` | Article template. Only articles marked `published` are generated |
| `/privacy`, `/terms`, `/cookies` | **Drafts**, labelled as needing legal review, with visible placeholders for company details |
| 404 | Custom not-found page with navigation |
| `/api/contact` | Server handler for the contact and pricing forms |
| `/sitemap.xml`, `/robots.txt`, Open Graph image, favicon | Generated |

The brief allowed a demo page only if a real demo exists. None exists, so there isn't one. The homepage example call is labelled "Illustrative script, not a recording".

## Design skills

All five skills from the brief were installed in the project folder. None failed. The details are in `docs/design-skills.md`, and the pinned sources are in `skills-lock.json`.

| Skill | Status |
| --- | --- |
| UI/UX Pro Max | Installed and used |
| Taste (design-taste-frontend) | Installed and read. Its helper scripts were reviewed but not run, because they weren't needed |
| Emil Kowalski skills | Installed. `review-animations` used for the motion review |
| Anthropic frontend-design | Installed and used |
| Impeccable 4.10.0 | Installed and used, including `detect`. Its edit-time hooks were reviewed and **left off** |

The skill folders are git-ignored as third-party content. Re-install them with the commands in `docs/design-skills.md`.

## What was verified

**Product.** `docs/verified-product-capabilities.md` classifies 33 capabilities as confirmed, conditional or unverified. The site states only confirmed features plainly, and conditional ones are worded conditionally. Here's what it never claims:

- reminder texts;
- number porting;
- UK local numbers;
- a free trial;
- plan names or prices;
- a chat widget;
- unlimited concurrent calls or spam filtering;
- Outlook or CRM integrations;
- compliance certifications;
- a language count;
- emergency dispatch.

The underlying platform appears to be LobbyStack. That was used as background only, and nothing is advertised on the strength of LobbyStack alone.

**Pricing.** Answervio publishes no prices. The app interface mentions "Starter" and "Pro" plans but shows no prices, and the brief forbids LobbyStack's prices. So `/pricing` explains what affects the price and offers an enquiry form with "Pricing" preselected.

**Contact details.** `admin@answervio.com` is the only contact detail Answervio publishes, so it's the only one used. No phone number, address or company number is shown, and none was invented. Whether that inbox receives mail has **not** been tested.

**No fabrication.** The site has no testimonials, customer logos, statistics, awards, ratings, audio, live-activity widgets or AI imagery presented as real. Photos are licensed Unsplash images, credited in `docs/asset-inventory.md`, and none is presented as a customer. Integrations appear as text labels with generic icons, not brand logos.

## App links

The links are unchanged from the live site:

- "Log in": `https://app.answervio.com`
- "Get started": `https://app.answervio.com`

The link check confirmed it returns 200 and redirects to `/en/login`. If a direct sign-up URL exists, change `APP_LINKS.getStarted` in `src/content/site.ts`.

The live site's logo files and favicon are kept untouched in `public/brand/legacy/`.

## Test results

The full results are in `docs/testing-results.md`.

- Typecheck, lint and production build pass with 0 errors.
- Playwright: **58/58 passed**, twice in a row. The suite includes axe (WCAG 2.2 AA, serious and critical) on all 17 routes, with 0 violations.
- Overflow: **0 px** on 17 routes at 8 widths (320–1920).
- Links: 0 broken (60 links and anchors checked, plus 2 external URLs).
- Impeccable `detect`: 0 primary findings and 1 minor advisory.
- Lighthouse (unreliable machine; see the testing doc):
  - Accessibility, Best Practices and SEO: **100** on every page tested.
  - Performance: desktop 99 on four pages and **75 on home**. Mobile 79–85, and **65 on home**.
  - CLS is 0 everywhere.

**Screenshots:**

- Home, full page at 8 widths: `docs/screenshots/home/home-{320,375,390,430,768,1024,1440,1920}.png`
- States in `docs/screenshots/states/`:
  - `mobile-menu-open-390.png`
  - `faq-open-1440.png`
  - `call-demo-mid-call-1440.png`
  - `contact-errors-390.png`
  - `contact-not-configured-1440.png`
- Every route at every width (git-ignored, regenerate with the script): `docs/screenshots/pages/`

## Configuration still needed

1. **Email delivery.** Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`, and verify the sending domain in Resend. Until then, both forms honestly say the message wasn't sent and point to admin@answervio.com. After deploying, send one real test message.
2. **Site URL.** Set `NEXT_PUBLIC_SITE_URL` to the production origin if it isn't `https://answervio.com`.
3. **Legal pages.** Fill in the company name, address, company number and data-protection contact. Have a lawyer review all three drafts, especially the call-recording disclosure and the processors list.
4. **Logo.** The new phone-tile mark is a proposal. Approve it, or swap in the legacy wordmark from `public/brand/legacy/`.
5. **Hosting and DNS.** Deploy (see README), point `answervio.com` at the host, and leave `app.answervio.com` as it is.
6. **Questions for the client,** from the capabilities doc. Each answer may unlock copy:
   - Can the UK trial be advertised?
   - Are UK local numbers available?
   - What are the prices and plan names, in GBP, including or excluding VAT?
   - Is there a direct sign-up URL?
   - What are the company details for the legal pages?
   - Which caller languages are supported?
7. **Optional.** Official integration logos, taken from each vendor's brand page and used under their rules.

## Risks and limitations

- **Home page performance.** Total Blocking Time is high on this machine: 2,080 ms on mobile. It comes from layout work on a long page, not from loading. A/B tests didn't isolate a single cause (see the testing doc). Lighthouse's benchmark index varied from 300 to 1,165 between runs, so measure again on real hosting before optimising.
- **Rate limiting.** The limiter is in memory for each server instance. It keys on the first `x-forwarded-for` value, which is trustworthy only behind a proxy that overwrites the header (Vercel and Cloudflare do). On serverless hosting with several instances, or on a bare Node host, add a shared store or the host's firewall rules.
- **Email delivery is untested** with real credentials. Only the not-configured path was exercised end to end.
- **Browser coverage.** Testing used Chromium only. Safari, Firefox and real phones weren't tested, and there was no hands-on screen-reader testing.
- **Photography:**
  - the stock photos are credible but generic, and some show sites that look non-UK;
  - a commissioned UK hero photo would be stronger;
  - two downloaded photos are unused (`plumber-under-sink.jpg`, `roof-shingles.jpg`) and can be deleted.
- **Content limits.** There are no published articles, and no social proof until real customers agree to be quoted. Both are deliberate gaps, not omissions.
- **Legal pages are drafts** and must not be relied on until reviewed.
- **Not checked:** whether the admin@answervio.com inbox receives mail, and whether the UK offering matches every conditional claim. Those are covered by the client questions above.
