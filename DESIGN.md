# Answervio design system

**Direction: "the job docket".** Every call becomes a job sheet. The site borrows from the carbon-copy job sheets tradespeople already use: petrol-ink type on top-copy paper, a perforated tear edge, ruled rows and a "Booked" stamp. Authentic trade photography does the human work. Product moments are drawn as dockets, never as fake dashboards.

The tokens live in `src/app/globals.css`. Tailwind 4 reads them through `@theme inline`, so both `bg-petrol` and `bg-[var(--petrol)]` work.

## Why this direction

The brief proposed three routes. They were weighed on credibility with ordinary tradespeople, distinctiveness, conversion clarity and maintainability:

1. **Modern editorial trade-tech.** Strong typography, but it tends towards magazine-style decoration that reads as "agency".
2. **Premium industrial minimalism.** Credible, but cold, and close to every other SaaS site.
3. **Human-centred SaaS with authentic trade photography.** Warm, but generic on its own.

The docket direction combines the photography of the third route with an object the audience recognises. That gives the site a signature component: the job sheet appears in the hero, the demo, the trade pages and the call summaries. Competitors mostly use chat bubbles or dashboards, so it stands out (see `docs/competitive-research.md`).

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--petrol` | `#0f2e38` | Header, hero bands, footer, demo backgrounds |
| `--petrol-2` / `--petrol-3` | `#163c48` / `#1e4b58` | Raised surfaces on petrol, dark button hover |
| `--on-petrol` / `--on-petrol-2` | `#f2f4f3` / `#a9c1c7` | Text on petrol, primary and secondary |
| `--paper` / `--paper-2` | `#f2f4f3` / `#e6eae8` | Page background, alternate section background |
| `--sheet` | `#ffffff` | Dockets, inputs, cards |
| `--ink` / `--ink-2` / `--ink-3` | `#12313b` / `#3f555c` / `#4d6167` | Text: primary, body, secondary labels |
| `--signal` | `#f2b33d` | The **only** accent: primary buttons, focus on petrol, link underlines, current-page markers |
| `--signal-tint` | `#fbe8bf` | Yellow-copy panels, draft notices |
| `--success` / `--danger` | `#2c6e52` / `#a3261c` | Booked stamp and ticks / form errors |
| `--rule`, `--rule-strong`, `--rule-on-petrol` | translucent ink or paper | Hairlines and ruled rows |

Contrast: `--ink-3` was darkened from `#5a6e74` to `#4d6167` after axe flagged about 4.3:1 on `--paper-2`. It is now about 5.4:1. Amber is only ever paired with ink text, never with white.

## Typography

There is one family, **Archivo** (variable weight and width). Width is the main tool for hierarchy:

| Class | Weight / width | Size | Line height |
| --- | --- | --- | --- |
| `.display` | 760 / wdth 74 | clamp(2.6rem → 5.75rem) | 0.94 |
| Page h1 (inline in `PageHero`) | 760 / wdth 74 | clamp(2.4rem → 4.5rem) | 0.98 |
| `.h2` | 740 / wdth 76 | clamp(2rem → 3.6rem) | 1.0 |
| `.h3` | 680 / wdth 82 | clamp(1.35rem → 1.75rem) | 1.12 |
| `.h4` | 650 / wdth 100 | 1.0625rem | 1.3 |
| `.lead` | 400 | clamp(1.0625rem → 1.3rem) | 1.5 |
| Body | 400 / wdth 100 | clamp(1rem → 1.0625rem) | 1.6 |
| `.label`, docket `dt` | 550–600 | 0.8125rem | 1.3 |

Headings use `text-wrap: balance` and body text uses `text-wrap: pretty`. Measures are capped with `max-w-[NNch]`. There are no eyebrow labels and no uppercase micro-labels.

## Shape, space and depth

- Radii: `--radius-s` 4px (stamps, chips), `--radius-m` 6px (buttons, inputs), `--radius-l` 10px (photos, panels, dockets).
- Layout: `.wrap` max 1280px with `--gutter` clamp(20px → 56px). `.section` padding clamp(72px → 136px), `.section-tight` clamp(56px → 96px).
- Shadows are kept for dockets only: `--shadow-sheet` and `--shadow-lift`. Everything else is flat and separated by hairlines.
- Grids use explicit `minmax(0, 1fr)` tracks. Implicit tracks overflowed at 320px during testing.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Docket / job sheet | `components/product/JobSheet.tsx`, `.docket*` CSS | Perforated top edge drawn with a CSS mask, ruled `dl` rows, and a stamp plus note footer. `revealed` and `stamped` props drive the demo |
| Transcript | `components/product/Transcript.tsx` | Ordered list of turns. Caller in `--on-petrol-2`, Answervio in amber. `data-state` gives pending / current / done |
| Call demo | `components/product/CallDemo.tsx` | Renders complete on the server. Play, Pause, Next line and Start again controls, with a polite live region. The signature interaction |
| Hero sequence | `components/sections/HomeHero.tsx` | Five-stage call-to-booking docket overlapping the photo, labelled "Illustrative" |
| Buttons | `.btn`, `.btn-primary` (amber), `.btn-dark`, `.btn-outline`, `.btn-sm` | 52px tall (44px small). `ButtonLink` picks `<a>` or `<Link>` |
| Text link | `.text-link`, `TextLink` | Amber 2px underline that darkens on hover |
| Header | `components/layout/Header.tsx` | Sticky petrol bar. Desktop nav from 1024px. Below that, a native `<dialog>` menu with focus loop, Escape, focus return and scroll lock |
| FAQ | `components/sections/FaqList.tsx`, `FaqBrowser.tsx` | Native `<details>` with animated `::details-content`. The FAQ page adds search and topic anchors |
| Forms | `.field`, `.input`, `.field-error`, `components/forms/ContactForm.tsx` | Visible labels, hints, an error summary that takes focus, and inline errors linked by `aria-describedby` |
| Page hero | `components/sections/PageHero.tsx` | Petrol band, h1, intro, actions, and an optional photo or aside. Breadcrumbs on trade pages |
| CTA band | `components/sections/CtaBand.tsx` | Closing petrol band with a photo on desktop |
| Legal page | `components/sections/LegalPage.tsx` | Draft banner and highlighted `[placeholder]` marks |

## Motion

- Easing: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) for entrances and state changes, and `--ease-in-out` for movement on screen.
- Budgets: UI feedback 160–300ms. The hero docket entrance is 520ms and plays once. The menu drawer is 260ms.
- Animated moments: hero docket entrance, demo line dimming and row ink-in, the "Booked" stamp, FAQ expand, button press (`scale(0.97)`), arrow nudge on hover, and the trade thumbnail zoom.
- Under `prefers-reduced-motion`, movement is removed. The menu keeps a 160ms opacity fade and smooth scrolling is off.
- Hover motion only applies where hover exists. Tailwind 4 `hover:` is gated, and `.btn` arrow motion sits behind `@media (hover: hover)`.

## Voice

- British English with short, confident sentences that describe specific situations: under a sink, up a ladder, tea on the table.
- No buzzwords, no exclamation marks, no unsupported guarantees.
- Capabilities are stated as conditional where they depend on a provider or on settings: "where available", "if you switch SMS alerts on", "depending on your phone provider".

## Anti-patterns avoided on purpose

- Purple or blue gradients, robots, headset call-centre imagery.
- Zero-padded step numbers, eyebrow labels, three identical cards.
- Fake dashboards, live counters, invented statistics, testimonials and ratings.
- Integration logos without permission.
