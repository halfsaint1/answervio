# Answervio design system

**Direction: "bright front desk".** The site is light, calm and product-led, like a well-run reception desk. Clean white structure and a centred, confident hero sit on top. Underneath, warm sand "stages" hold floating product cards that show a call turning into a booking. Authentic trade photography does the human work. Every product visual is drawn in HTML and CSS and labelled as illustrative or an example.

The direction blends two references, studied in `docs/redesign-reference.md` with measured computed styles and screenshots:

- **From JustCall:** a white page and a crisp ink colour, Instrument Sans at semibold weight with tight tracking, and a centred hero with a large product composition below it. Also a tabbed feature showcase, dark navy bands for the "watch it work" moment, and a strip of tools where a logo wall would usually go.
- **From LobbyStack:** warm sand surfaces behind product shots and pill buttons in the ink colour. Floating call and booking cards with layered soft shadows, mono eyebrows, bordered grids for steps and controls, a centred bordered FAQ, and a sand closing CTA.

Only the visual language was borrowed. No text, logos, screenshots, illustrations or other assets were copied, and no page is a pixel copy. The site has no testimonials, statistics, customer logos, ratings or awards. Where the references use a logo wall, Answervio shows a text-only strip of the real integrations it supports (calendars, phone, email and SMS).

The tokens live in `src/app/globals.css`, and Tailwind 4 reads them through `@theme inline`. Components mostly use arbitrary values such as `bg-[var(--mist)]` and `rounded-[var(--r-m)]`.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#ffffff` | Page background, cards |
| `--mist` / `--mist-2` | `#f7f8fa` / `#eef1f5` | Alternate sections, inset boxes, current nav pill |
| `--sand` / `--sand-2` | `#f6f2ec` / warmer tint | Only for `.stage` product backdrops, the CTA band and example boxes |
| `--ink` / `--ink-2` / `--ink-3` | `#0b1220` / `#475467` / `#5b6474` | Text: headings and primary buttons, body, secondary labels |
| `--line` / `--line-strong` | `#e6e8ec` / `#d0d5dd` | Hairlines, card borders, outlined buttons |
| `--brand` / `--brand-ink` / `--brand-tint` | `#0b7a5c` / `#075c45` / `#e5f4ee` | Ticks, icon tiles, eyebrows, focus rings, "Booked" chips, "With Answervio" column |
| `--signal` | `#f2b33d` | Logo dot, plus eyebrows and the speaker marker on dark bands. Never used as text on white |
| `--danger` / `--danger-tint` | `#b42318` / pale red | Form errors, urgent chips, "Not for emergencies" note |
| `--night` / `--night-2` / `--night-3` | `#0b1220` / `#151e2f` / `#202b40` | Footer, demo bands, raised surfaces on dark |
| `--on-night` / `--on-night-2` | near-white / `#a4aec0` | Text on dark |

Contrast is WCAG AA throughout. `--brand` on white is about 5.3:1 and `--ink-3` on `--mist-2` passes too. The `.on-night` class switches eyebrows, links and primary buttons to their dark-band variants: primary buttons turn white with ink text.

## Typography

There are two families, loaded through `next/font/google`. Both are SIL Open Font License:

- **Instrument Sans** (variable, `--font-instrument`) is used for everything.
- **Geist Mono** (400 and 500, not preloaded, `--font-geist-mono`) is used only for eyebrows, step numbers and small status labels.

| Class | Weight | Size | Tracking |
| --- | --- | --- | --- |
| `.display` (home h1) | 600 | clamp(2.5rem → 4.25rem) | −0.032em |
| `.page-title` (other h1s) | 600 | clamp(2.25rem → 3.5rem) | −0.03em |
| `.h2` | 600 | clamp(1.9rem → 2.85rem) | −0.028em |
| `.h3` | 600 | clamp(1.2rem → 1.45rem) | −0.015em |
| `.h4` | 600 | about 1.0625rem | −0.005em |
| `.lead` | 400 | clamp(1.0625rem → 1.25rem) | normal |
| Body | 400 | clamp(1rem → 1.0625rem) | normal |
| `.eyebrow` | Geist Mono 500, uppercase | 0.75rem | 0.08em |

Headings use `text-wrap: balance`. Leads and body text use `text-wrap: pretty`.

### Wordmark

Symbol plus wordmark, in the way fasthosts.co.uk sets its own logo: **condensed, bold, italic, all caps, 29px**. Their logo box measures 146 × 25, and the wordmark here runs one size up at 29px to carry a 25px mark, and the letterforms are **Barlow Semi Condensed 700 italic**, the closest free stand-in for Antenna Condensed, which is commercial and cannot be embedded. Loaded for the logo alone (`--font-logo`) and never used for page copy.

The two halves are drawn to fit each other, not just placed side by side:

- **Name.** "ANSWERVIO", all caps, tracking +0.01em. Caps have no x-height to soften them, so the tracking is opened up; at the lowercase setting the counters close and the word turns into a black slab.
- **Proportion.** The symbol is a narrow bubble, not a round one, so it shares the condensed rhythm of the letters. It is sized to the cap height (25px), not to the ascender box.
- **Angle.** It is rotated −6° to travel with the italic slant. An upright mark beside slanted type looks borrowed.
- **Weight.** Its wall is drawn to match the stem weight of the 700 caps at 25px, with the counter centred on the body so it reads as a clean hole rather than an off-centre blob.
- **Gap.** 0.28em. Tighter and the italic's "a" crowds the mark; looser and they read as two objects.
- **No amber dot** in the header lockup: at this size it reads as grit. The dot lives in the square formats only — favicon, app icon, social image.

Rules: never re-set the wordmark in another face, straighten the mark, stretch either part, change the case of the name, or add a dot back at header size. Minimum size 96px wide overall.

## Shape, space and depth

- Radii: `--r-xs` 6px (chips), `--r-s` 10px (icon tiles, inputs), `--r-m` 14px (cards), `--r-l` 20px (feature panels, photos), `--r-xl` 28px (stages). Buttons and pills are fully rounded.
- Layout: `.wrap` max 1200px with `--gutter` clamp(20px → 48px). Sections alternate white and `.bg-mist`. A `.section-head` gives a centred eyebrow, h2 and lead.
- Depth: `--shadow-card` is a hairline ring plus a soft warm drop shadow. `--shadow-float` is deeper and used for cards floating on a stage. Flat surfaces are separated by `--line`.
- Grids use explicit `minmax(0, 1fr)` tracks. `.grid-bordered` draws shared 1px borders with `box-shadow: -1px -1px 0` on its children, in the LobbyStack style.

## Components

| Component | File / classes | Notes |
| --- | --- | --- |
| Header | `components/layout/Header.tsx`, `.site-header` | Sticky, translucent white with blur. Pill nav links, with the current page on `--mist-2`. "Log in" text link plus a "Get started" pill to `app.answervio.com`. Below 1024px, a native `<dialog>` menu with focus loop, Escape, focus return and scroll lock |
| Footer | `components/layout/Footer.tsx` | Night band with the light logo, mono group headings, and the email address as an outlined pill |
| Buttons | `.btn` + `-primary` (ink), `-dark`, `-outline`, `-sm` | 50px pills (44px small). Primary buttons turn white on night bands. `ButtonLink` picks `<a>` or `<Link>` |
| Pill / chip | `.pill`, `.chip`, `.chip-booked`, `.chip-urgent` | Hero tagline pill and status chips |
| Cards | `.card`, `.card-mist`, `.card-lift`, `.icon-tile`, `.icon-tile-brand` | 14px radius. Lucide icons inside 10px tiles |
| Stage | `.stage`, `.float-card`, `.window-dots` | Sand backdrop with faint ruled lines and a radial glow. Floating cards sit on it. Used for every product illustration |
| Home hero | `components/sections/HomeHero.tsx`, `CallOrb.tsx`, `.call-orb*` | Two columns: eyebrow, left-aligned h1, three ticked claims and two CTAs on the left; the call orb on the right. Below it, the business-search claim card (`#lp-entry`) is kept so the personalised onboarding path survives |
| What it does | `components/sections/WhatItDoes.tsx`, `WhatItDoesPanel.tsx` | Centred eyebrow, two-line h2 and intro. Below: a three-column grid (0.95 / 2.05 / 0.95) with two features either side of a square product panel. Each feature is a 44px bordered icon tile, title and short paragraph. The panel reuses `.stage` and `.float-card`, holds two tilted mock cards and is labelled "Illustrative". Stacks to one column below md |
| Call orb | `components/sections/CallOrb.tsx` | Four irregular concentric rings (one SVG path reused at four scales and rotations) around a dark core button, with a "Start call" pill. Opens the LobbyStack voice widget when configured, otherwise links to `#try-the-voice`. Ring geometry lives in SVG transform attributes, so the breathing animation touches only opacity and container scale, and is gated behind `prefers-reduced-motion` |
| Feature tabs | `components/sections/FeatureTabs.tsx` (client), `HomeFeatures.tsx`, `FeatureVisuals.tsx` | ARIA tabs with roving tabindex and Arrow, Home and End keys. Every panel is server-rendered, and inactive panels get `hidden` |
| Job sheet | `components/product/JobSheet.tsx`, `.job-card*`, `.sheet-row`, `.sheet-status` | Was `.docket*`, `.docket-row` and `.stamp`. Header with an icon tile and an "Illustrative" label, `dl` rows, and a status footer. `revealed` and `stamped` drive the demo through `data-filled` and `data-stamped` |
| Transcript / call demo | `components/product/Transcript.tsx`, `CallDemo.tsx`, `.call-window`, `.turn` | Chat bubbles: caller on `--night-3`, Answervio on white. Renders complete on the server. Play, Pause, Next line and Start again, with a polite live region |
| Before / after | `components/sections/BeforeAfter.tsx` | Rounded table with a brand-tint "With Answervio" column. Becomes a card per row on mobile |
| Steps | `components/sections/Steps.tsx` | Bordered 4-column grid with mono "Step N" labels. The old `tone` prop was removed |
| Trade index | `components/sections/TradeIndex.tsx` | Photo cards with an arrow circle and a sand example box |
| Page hero | `components/sections/PageHero.tsx` | Light gradient band. Takes optional `eyebrow`, breadcrumbs, a photo on a stage with a `photoCard`, or an `aside`. Centred when there is no media |
| FAQ | `FaqList.tsx`, `FaqBrowser.tsx`, `.faq-list`, `.faq-item` | Native `<details>` in a centred bordered list with a rotating plus icon and animated `::details-content`. The FAQ page adds search and topic anchors |
| CTA band | `components/sections/CtaBand.tsx` | Full-width sand stage, centred. Decorative "Call answered" and "Visit booked" cards appear at xl only |
| Forms | `.field`, `.input`, `.field-error`, `components/forms/ContactForm.tsx` | 48px inputs with a brand focus ring and a custom chevron on selects. Error summary takes focus, inline errors are linked with `aria-describedby`, and success uses `.sheet-status` |
| Legal page | `components/sections/LegalPage.tsx` | Light hero, an amber-tint draft note, and highlighted `[placeholder]` marks |

## Motion

- Easing: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) for entrances and state changes. `--ease-in-out` for movement on screen.
- Budgets: UI feedback 160–220ms, tab panel 320ms, FAQ 280ms, menu 260ms, hero entrance (`.enter` with a staggered `--d` delay) 560ms, played once.
- Animated moments: hero entrance, tab panel fade-in, demo row ink-in and status pop, FAQ expand, button press, arrow nudge on hover, and card lift. Nothing loops.
- Under `prefers-reduced-motion`, movement is removed: entrances render in place, the menu keeps a short opacity fade, and smooth scrolling is off.
- Hover motion only applies where hover exists (`@media (hover: hover)` and Tailwind 4's gated `hover:`).

## Voice

- British English with short, confident sentences that describe specific situations: under a sink, up a ladder, tea on the table.
- No buzzwords, no exclamation marks, no unsupported guarantees.
- Capabilities are conditional where they depend on a provider or on settings: "where available", "if you switch SMS alerts on", "depending on your phone provider".

## Anti-patterns avoided on purpose

- Purple or blue gradients, robots, headset call-centre imagery.
- Fake dashboards, live counters, invented statistics, testimonials, ratings and customer logo walls.
- Integration logos used without permission. The integrations strip is text only.
- Copying reference sites' copy, illustrations or layouts pixel for pixel.
