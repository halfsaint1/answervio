# Website strategy

## Positioning

> Answervio helps busy tradespeople answer customer calls, capture new enquiries and book appointments without stopping the work they're doing.

- **Category:** AI receptionist / AI call answering and appointment booking.
- **Emotional promise:** you can get on with your work knowing your customer calls are being handled.
- **Mechanism, not hero:** AI is how it works, not why anyone buys. The word "AI" appears where it aids understanding (category, SEO, disclosure) and never as the headline benefit.

## Audience

| Segment | Situation | What they need to see in 10 seconds |
|---|---|---|
| Self-employed tradesperson (sole trader) | Works alone, phone in pocket, hands busy | "This is for people like me. It answers when I can't. I stay in control." |
| Small firm owner (2–15 staff) | Owner still takes calls, office help is part-time | Bookings land in the calendar; urgent calls still reach a person. |
| Office manager / coordinator | Overwhelmed at peaks, out-of-hours gaps | Consistent intake, summaries, rules. |
| Property maintenance / lettings ops | Tenant requests, triage, urgency | Structured intake, urgent escalation by their rules. |

Most visitors are non-technical, sceptical of hype, and will judge credibility from specifics and tone.

## Messaging hierarchy

1. **What it is:** it answers your business calls when you can't, in a natural conversation.
2. **What it does:** answers everyday questions, books into your calendar, captures job details, puts important calls through.
3. **Why trust it:** you set the rules; every call is summarised; it uses your own business information; illustrative examples are labelled honestly.
4. **How to start:** connect your calls, teach it your business, decide the rules, go live. Get started at the app.

## Voice

Calm, capable, plain-spoken British English. Short sentences. Trade vocabulary used correctly (boiler service, EICR, consumer unit, site visit, quote, call-out). No exclamation marks, no "revolutionise", "unlock", "seamless", "supercharge", "game-changing", "cutting-edge". Never a promise we can't verify (no "never miss a call again", no "24/7 guaranteed", no response-time claims).

## Conversion design

- **One primary action everywhere:** Get started → `https://app.answervio.com`.
- **Secondary actions:** See how it works (home), Talk to us / Ask about pricing (`/contact`, `/pricing`).
- **Log in** is always visible in the header for existing customers.
- CTAs appear at the hero, after the demo, after "How it works" and at the close of every page. Never more than one primary button per viewport.
- No dark patterns: no countdowns, no fake scarcity, no pop-ups, no chat widget.

## Proof strategy (without fabrication)

We have no testimonials, customer counts, ratings, awards or statistics, and we invent none. Credibility comes from:

1. **Specific, realistic call examples** per trade, labelled illustrative.
2. **Showing control** (rules, transfers, summaries), which answers the sceptic's real fear.
3. **Plain statements of what it does and doesn't do** (it doesn't dispatch engineers or give safety advice).
4. **Real photography of trade work** (licensed stock, credited, never presented as customers).
5. **Accurate, complete answers** in the FAQ, including "it depends" where true.

## SEO plan

| Page | Primary theme | Title (unique) |
|---|---|---|
| `/` | AI receptionist for tradespeople | AI Receptionist for Tradespeople — Answers Calls & Books Jobs |
| `/how-it-works` | AI call answering setup for small businesses | How Answervio Works — Set Up an AI Receptionist |
| `/features` | AI call answering & appointment booking features | Features — Call Answering, Booking & Call Summaries |
| `/solutions` | AI receptionist for trades and contractors | AI Receptionist Solutions for Trades & Contractors |
| `/solutions/plumbers` | AI phone answering for plumbers | AI Phone Answering for Plumbers |
| `/solutions/electricians` | AI receptionist for electricians | AI Receptionist for Electricians |
| `/solutions/heating-engineers` | AI receptionist for heating engineers | AI Receptionist for Heating Engineers |
| `/solutions/roofers` | AI answering service for roofers | AI Answering Service for Roofers |
| `/solutions/builders` | After-hours answering for builders and contractors | AI Call Answering for Builders & Contractors |
| `/solutions/property-maintenance` | AI call handling for property maintenance | AI Call Handling for Property Maintenance |
| `/pricing` | Answervio pricing | Pricing — Ask Us What Answervio Costs |
| `/faq` | AI receptionist questions | Questions About Answervio |
| `/contact` | Contact Answervio | Contact Answervio |

Each page has a unique description, canonical URL, Open Graph data and one `h1`. Internal links run from home to every trade page, from each trade page to features and how-it-works, and from the FAQ to setup. JSON-LD: `Organization` and `SoftwareApplication` site-wide (no price or rating), `FAQPage` on `/faq` only (content matches visible answers), `BreadcrumbList` on trade pages. No promise of rich results.

## Measurement (not implemented)

No analytics are installed, so no consent banner is needed. If the client adds analytics, it must load only after opt-in consent (see `/cookies`) and the cookie policy must be updated.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Overpromising capabilities | Capabilities matrix drives copy; conditional phrasing; client questions listed. |
| UK number availability unknown | Copy leads with forwarding from the existing number; "new number where available". |
| No social proof | Specific examples, control, transparency; slots can be added later when real proof exists. |
| Legal pages are drafts | Every legal page carries a visible draft banner; placeholders for company details. |
| Contact form without email credentials | Server returns an honest error and the visible fallback email; never a fake success. |
