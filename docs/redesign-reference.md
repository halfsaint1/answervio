# Redesign reference: JustCall × LobbyStack

Captured 24 November 2026 with Playwright (Chromium) at 1440px and 390px: justcall.io home and pricing, lobbystack.com home and pricing. Computed styles were read with `getComputedStyle` across every element on each page. Screenshots and the raw token dump are kept locally in `research/refs/` (git-ignored, because they are third-party material). `justcall.io/ai-voice-agent/` returned their 404 page, so it was not used.

Nothing below is copied. Text, slogans, logos, screenshots, illustrations and prices from either site are not used. These notes describe the visual language only.

## What was measured

| | JustCall | LobbyStack |
| --- | --- | --- |
| Type | **Instrument Sans** everywhere. Body 18px. H1 62/70px, weight 600, −1px tracking. Section H2/H3 32–44px at 600. Small uppercase grey eyebrows ("BUILT FOR EVERY TEAM") | **Geist** everywhere, plus **Geist Mono** for eyebrows ("MISSED CALLS", "HOW IT WORKS") and step numbers. Body 16px. H1 45/47px, weight **500**, −1.8px (≈ −0.04em). H2 38px at 500, H3 20px at 500 |
| Colour | White page, cool grey surfaces `#f8fafc` / `#f9fafb`. Ink `#0b1020`, slate body `#475467`, muted `#667085`. Brand blue `#004ce6` used sparingly. Dark navy `#0b1020` bands for trust, final CTA and footer. Lavender/blue gradient wash behind product mockups | White page with warm "sand" surfaces (≈ `#f6f3f0`, `#ebe7e3`). Near-black ink, mid-grey body (≈ `#6f6f6f`), warm brown mono eyebrows. Only colour accent is green for "Confirmed" chips and red for "Urgent" |
| Shape | Buttons 4px radius, 44px tall, navy filled plus navy-outlined pair. Cards 8–16px radius. Pill tabs (9999px) | Buttons fully rounded pills (black filled, warm-beige secondary). Cards 8–10px. Product panels 18–32px radius |
| Depth | Almost flat. Hairline borders `#e4e7ec`, very soft long shadows on the hero showcase | Layered warm shadows: `inset 0 1px 0 #fff`, `0 10px 24px −12px` warm brown at 16%, plus `0 30px 60px −20px` at 22% on floating cards |
| Nav | 64px white bar, logo and nav on the left, phone number, outline "Start Free Trial" and filled "Book a Demo" on the right | 65px white bar, centred nav, "Log in" text link and black pill CTA on the right |
| Hero | **Centred**: review-badge pill, two-line H1, one-line subhead, email field and CTA, two micro-reassurances with icons. Underneath, a large white **tabbed product showcase**: tab list on the left, product UI on a gradient panel on the right | **Left-aligned** H1 and paragraph, black pill CTA plus secondary pill, "No credit card required". A soft phone-call blob on the right. Below, a full **app window mockup** (traffic-light dots, sidebar, booking list with green "Confirmed" chips, call notes with "Urgent" chips) |
| Product presentation | Real-looking dashboards: dialer stats, IVR flow builder, contact tables. Each sits on a tinted gradient panel | **Floating call/booking cards** ("Call answered · 2:14", "Appointment booked · Tue 3:00 PM", "Urgent: needs a person") on warm sand panels with faint ruled lines. Calendar grids, phone handoff card, knowledge-source list |
| Section rhythm | Centred section heading plus one-line subhead, then content. Six small icon cards for pain points on grey. Pill-tab "who it's for" switcher. Testimonials and case-study stats. Dark trust band. Integrations pill. Dark final CTA | Eyebrow, H2 and paragraph, left or centred. Two big illustrated cards. Three-column "what it does" around a central illustration. Wide split card (illustration and text). **Bordered four-column step grid** with mono "01–04". Bordered two-column control grid. Pricing cards. **Bordered two-column trade list** with icons and chevrons. Centred bordered FAQ list. Warm sand final CTA. Light footer |
| Proof | G2 review badge, logo wall, testimonials, "6,000+" count, compliance and award badges | None beyond product shots and a GitHub link |
| Motion | Tabs cross-fade, carousels | Very little: hover states, call-blob pulse |
| Mobile | Centred stack, single CTA, burger menu | Left-aligned stack, two pill CTAs side by side, burger menu |

## What Answervio takes from each

**From JustCall:**

- The polished, bright SaaS frame: white page, cool grey alternating sections, slate body text, hairline borders.
- Instrument Sans at 600 for confident, compact headings.
- A **centred hero** with a pill above the headline, a two-button CTA row and icon-led reassurances. Underneath sits one **large product showcase panel**.
- **Pill-tab feature showcase**: one tab per core capability, with the illustration on a tinted panel.
- Small icon cards for the "problem" moments.
- **Dark navy bands** for the interactive call demo and the footer.
- A strip under the hero in the place of their logo wall.

**From LobbyStack:**

- The AI-receptionist product language: **floating call, transcript and booking cards** on warm sand panels, with green "Booked" and red "Urgent" chips.
- Layered warm shadows with a white inner highlight.
- Fully rounded **pill buttons**.
- **Mono eyebrows** and step labels (Geist Mono).
- The **bordered step grid**, the bordered control grid and the centred bordered FAQ list.
- A **warm final CTA band**.

**Honest substitutions:**

- JustCall's review badge becomes a plain pill stating what Answervio is ("AI receptionist for UK trades").
- Their logo wall becomes the **verified integrations strip** (Google Calendar, Cal.com, Calendly, Zapier, webhooks, email and SMS alerts) as text labels with generic icons. No vendor logos are used.
- Testimonials, stats, review and compliance badges have no equivalent. They're left out, not invented.

## Merged direction: "bright front desk"

- **Canvas:** white with cool mist sections (`#f7f8fa`) for structure. Warm sand (`#f6f2ec`) appears only behind product illustrations, so the product always sits on the same warm "stage".
- **Ink:** navy-black `#0b1220` for headings and primary buttons, and slate `#475467` for body text.
- **One friendly accent:** Answervio green `#0b7a5c`. It's used for the "Booked" state, icons, links and active tabs. White text on it reaches 5.3:1. The amber `#f2b33d` from the existing logo survives as the logo dot and the "Answervio" speaker marker on dark.
- **Type:** Instrument Sans (variable weight and width), headings at 600 with −0.03em tracking, plus Geist Mono for eyebrows, timestamps and step labels. Both are SIL Open Font License, self-hosted through `next/font/google`.
- **Shape:** pill buttons, 14px cards, 20–28px product stages, layered warm shadows on floating UI only, and hairlines everywhere else.
- **Photography stays.** The tradesperson photo sits inside the hero stage, with the illustrative call card floating over it. That keeps the human element neither reference has, and the brief asks for it.
- **Kept from the brief:** no purple or blue gradients (JustCall's lavender wash becomes the warm sand stage), no fake dashboards with invented numbers (every mockup is a single labelled illustrative call), and no fabricated proof.
