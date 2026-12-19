# UI/UX Pro Max review — Answervio

Review date: 13 December 2026. Skill: project-local `.cursor/skills/ui-ux-pro-max` (CLI queries + pre-delivery checklist). Existing visual direction in `DESIGN.md` (“bright front desk”) was **kept**; the skill’s generic glassmorphism / blue-orange palette output was **not** applied because it conflicts with the brief and current brand tokens.

## Queries run

| Query | Domain / mode | Use |
| --- | --- | --- |
| `B2B SaaS tradespeople AI receptionist premium trustworthy` | `--design-system` | Landing structure, anti-patterns, checklist |
| `hero social-proof conversion CTA` | `landing` | Prefer product demo over fake social proof |
| `touch target focus visible form error summary` | `ux` | AA forms, focus, targets |
| `orphan heading line balance readability` | `ux` | Typography (`text-wrap: balance/pretty` already in CSS) |
| `server components images fonts` | `nextjs` | Server-first homepage |
| `focus ring contrast semantic tokens` | `html-tailwind` | Tokens in `globals.css` |

## Actions taken

### Trust and completion (critical)

- **Removed** the homepage `CustomerReviews` block that used another company’s Trustpilot profile (4.8 / 23,482 reviews), fabricated quotes, and star UI. This violated the project brief and UI Pro Max trust guidance (“verified testimonials only”).
- **Restored** a full homepage narrative using existing components: problem moments, illustrative call demo, tabbed features, before/after, trades grid, four setup steps, control grid, integrations strip, voice trial, and full home FAQ list.

### UX / engineering checklist

- **Scroll-padding** for sticky header already set (`scroll-padding-top: 92px`).
- **Focus-visible** rings on interactive controls; contact form error summary with `role="alert"` and focus on submit (existing).
- **`cursor: pointer`** added to `.text-link` (checklist: clickable affordance).
- **Lint**: fixed React effect `setState` warnings in `BusinessSearch` and `LobbyStackWidget`.

### Intentionally not changed

- Colour/type system (Instrument Sans, brand green, sand stages) — already premium and distinct; not replaced with skill-suggested blue/orange or Plus Jakarta Sans.
- Legal page `[placeholder]` fields — still require company/legal input before launch.
- “Free week” hero copy — remains **conditional**; confirm against `docs/verified-product-capabilities.md` before go-live.

## Pre-delivery checklist (web-relevant subset)

| Item | Status |
| --- | --- |
| No emojis as structural icons | Pass (Lucide SVG) |
| Vector icons, consistent stroke | Pass |
| Hover / focus on interactive elements | Pass |
| Text contrast ≥ 4.5:1 on light surfaces | Pass (documented in DESIGN.md) |
| `prefers-reduced-motion` | Pass |
| Responsive 375 / 768 / 1024 / 1440 | Pass (existing Playwright overflow suite) |
| No fabricated testimonials / ratings | Pass (after removal) |
| Product demo + features landing pattern | Pass (homepage sections) |
| Server-rendered content for SEO | Pass (demo transcript SSR; client islands for tabs/demo controls) |

## Follow-up before launch

1. Replace legal placeholders on privacy / terms / cookies.
2. Confirm trial and pricing claims with the business; adjust hero aside if needed.
3. When real customer quotes or a Trustpilot profile exist, add a **verified** social-proof section (skill pattern: `hero-testimonials-cta` with real names and permission).