# Verified product capabilities

Checked 23 November 2026. Evidence sources, in order of authority:

1. **A — answervio.com**: the live marketing page (primary evidence; Answervio's own public claims).
2. **B — app.answervio.com**: the Answervio-branded app shell. Its public login page ships interface text strings in the HTML (e.g. onboarding steps, plan screen labels). These show what the platform's UI contains, but they are **not** marketing claims and may vary by plan or region.
3. **C — LobbyStack**: lobbystack.com and docs.lobbystack.com, the underlying platform (`data-dpl-id="lobbystack-…"` in the app HTML). Supporting context only. Nothing is advertised on the strength of C alone.

No account was created and no test call was made. Nothing was verified by using the product.

## Classification rules

- **Confirmed**: stated by Answervio on answervio.com (source A). Advertised plainly.
- **Conditional**: real but dependent on setup, plan, region or configuration, or evidenced only by B. Advertised only with conditional wording ("where available", "if you switch it on", "you can ask it to").
- **Unverified**: no Answervio evidence. **Not advertised.**

## Matrix

| Capability | Status | Evidence | How the site phrases it |
|---|---|---|---|
| Answers inbound calls with natural conversation (not a phone menu) | Confirmed | A: "holds a natural conversation… Voicemail waits for a callback and phone menus make people press buttons" | "A natural conversation, not a menu of options." |
| Answer every call, or only after hours / when the line is busy / when the team can't | Confirmed | A: "Run it on every call, or only after hours and when the line is busy." | "Every call, or only the ones you can't get to." |
| Answers from your business information | Confirmed | A: import your website; upload PDFs, Word documents or text files; add services, prices, opening hours, locations, policies, FAQs, staff instructions | Listed as sources. |
| Quote handling (exact price, starting price, range, or pass to team) | Confirmed | A | "Give an exact price, a starting price or a range, or pass it to you to price." |
| Speaks the caller's language | Confirmed (no number) | A: "can speak the caller's language". B: caller-language list of 15 options. C: "open in one of eight languages, then switch" | "It can reply in the caller's language." **No language count is published** (the LobbyStack-style "70+" claim is unverified for Answervio). |
| Books appointments into Google Calendar, Cal.com or Calendly | Confirmed | A | Named explicitly. |
| Checks availability and offers open times | Confirmed | A | "Checks what's free and offers times." |
| Reschedules and cancellations | Confirmed | A: "Reschedules and cancellations are handled too." | Stated. |
| Text confirmation to the caller after booking | Confirmed | A: "texts the caller a confirmation" / "I'll text you a confirmation now" | Stated, with "where you've set up booking". |
| Reminder text before the appointment | Unverified | C only (24h reminder on paid plans) | Not advertised. |
| Captures name, contact details, what the caller needs and when | Confirmed | A | Stated. |
| Captures address / postcode / urgency / job type | Conditional | A: "decide… in plain language"; C: "plain-language workflows… describe what to ask" | "You can ask it to collect the details you need, such as a postcode or address." |
| Call summary for every call | Confirmed | A: "saves a summary of every call"; "Every call gets a summary in your dashboard" | Stated. |
| Recordings and transcripts in the dashboard | Confirmed | A: "Recordings, transcripts, summaries, caller details and bookings sit together in one dashboard" | Stated. The privacy draft flags call-recording disclosure for legal review. |
| Transfers urgent or unusual calls to a number you choose | Confirmed | A | "Puts the call through to the number you choose." |
| Takes a message and alerts by email | Confirmed | A | Stated. |
| SMS alerts to the business | Conditional | A: "SMS alerts available too" / "can be switched on" | "SMS alerts if you switch them on." |
| Custom greeting, tone, instructions, call-handling rules | Confirmed | A | Stated. |
| Rules written in plain language (when to answer, book, take a message, transfer) | Confirmed | A | Stated. |
| New local number | Conditional | A: "Use a new local number". B: "We don't offer numbers in this country yet" message exists; trial number offered for US/Canada | "A new number where numbers are available in your area." UK availability is **not** claimed. |
| Keep existing number via call forwarding | Confirmed (forwarding) | A: "forward calls from the number your customers already know" | "Forward calls from the number customers already have." Forwarding depends on the phone provider (stated). |
| Number porting | Unverified | none | Not advertised. |
| Zapier | Confirmed | A | Listed (text label, no logo; see asset inventory). |
| Webhooks | Confirmed | A | Listed. |
| Email alerts | Confirmed | A | Listed. |
| Emergency dispatch / sending a technician | Not offered | none | Never implied. Copy says urgent calls are **put through to you** according to your rules. |
| Free trial (14 days, no card, 30 voice minutes) | Conditional | B: "Start 14-day free trial", "14 days, no card needed", "Free gives you 30 voice minutes and a US or Canadian number for 14 days". Not on answervio.com | **Not advertised.** Terms may differ by region and aren't published by Answervio. Flagged for the client to confirm. |
| Plans named Starter and Pro, monthly/annual with "Save 20%" | Conditional | B only, no prices visible | **Not advertised.** The pricing page is an honest enquiry page. |
| Prices | Unverified for Answervio | Only LobbyStack's own USD prices exist (C), which the brief forbids using | Not shown. |
| Website chat widget | Unverified (marketing) | B strings only | Not advertised. |
| Unlimited concurrent calls, spam filtering | Unverified | C only | Not advertised. |
| Outlook / CRM integrations | Unverified | none | Not advertised. |
| Compliance certifications (SOC 2, ISO, etc.) | Unverified | none | Not claimed. |

## Contact facts

| Fact | Status |
|---|---|
| `admin@answervio.com` | Confirmed as published on answervio.com (footer and JSON-LD). Deliverability not tested. |
| Phone, address, company number | Not published. Not invented. |

## Questions for the client

1. Is the 14-day free trial (and its terms) available to UK customers, and may we advertise it?
2. Are UK local numbers available, or is forwarding the only UK route today?
3. What prices and plan names should the pricing page show (GBP, inc./exc. VAT)?
4. Is there a direct sign-up URL that "Get started" should use instead of the app root?
5. Registered company name, address and data-protection contact for the legal pages.
6. Which caller languages are supported for UK numbers, and may we name them?
