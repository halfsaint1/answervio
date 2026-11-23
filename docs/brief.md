# Answervio.com — Master Brief (condensed faithfully from the client's brief)

## Mission
Research, design, build, test and deliver a complete premium multi-page marketing website for **Answervio** (https://answervio.com/), an AI receptionist for tradespeople and service businesses. It must not look AI-generated. Distinctive, professionally art-directed, excellent on desktop/tablet/mobile, conversion-focused but not pushy, credible to ordinary tradespeople, fast, accessible, fully functional, real-business ready.

**Core principle:** Answervio sells freedom from missed calls, lost opportunities and constant interruptions. AI is the mechanism, not the emotional benefit.

## 1. Inspect existing project first
- Existing site: https://answervio.com/ — Existing app: https://app.answervio.com/ (Get Started and Log In on the current site link to the app — preserve these exact destinations; inspect the live site to get the real URLs).
- Do NOT rebuild the dashboard, auth, telephony or calendar backend. Marketing site only.
- Locate existing branding, logo, contact details, legitimate info. Preserve uncommitted work.
- Deliver `docs/existing-site-audit.md`.

## 2. Market research (before design)
Study: https://lobbystack.com/ (primary product reference — Answervio is built on it, but do NOT clone layout, copy, slogans, graphics, or prices; do not just swap names), https://answervio.com/, https://callmindr.com/, https://heyrosie.com/, https://smith.ai/, https://goodcall.com/, https://www.getjobber.com/, plus design inspiration https://impeccable.style/ and https://www.tasteskill.dev/.
Research value props, objections, call/booking demos, pricing presentation, imagery/typography/navigation, credibility, overused patterns, what Answervio can say more clearly. Focus on tradespeople's problems: hands busy, driving, ladders/roofs/sites, after-hours calls, losing jobs to whoever answers first, repetitive questions, needing name/address/job description, urgent enquiries, booking without callbacks, simple setup.
No competitor logos/copyrighted images. Deliver `docs/competitive-research.md`.

## 3. Design skills (install project-local, review scripts first, verify)
1. UI/UX Pro Max — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — `npx ui-ux-pro-max-cli init --ai cursor`
2. Taste Skill — https://github.com/Leonxlnx/taste-skill — `npx skills@latest add Leonxlnx/taste-skill --skill design-taste-frontend`
3. Emil Kowalski — https://github.com/emilkowalski/skills — `npx skills@latest add emilkowalski/skills` (prioritise emil-design-eng, animate, review-animations, improve-animations, find-animation-opportunities, choreograph, animation-performance, mobile-native, break-ui)
4. Anthropic frontend-design — https://github.com/anthropics/skills — `npx skills@latest add anthropics/skills --skill frontend-design`
5. Impeccable — https://impeccable.style/ , https://github.com/pbakaus/impeccable — `npx impeccable install --providers=cursor --scope=project` (review hooks before enabling)
Don't run unreviewed remote shell scripts. Verify SKILL.md files exist and read them. Use the skills actively throughout, especially visual review. Deliver `docs/design-skills.md` (skill, source, version/commit, intended use, any failures reported accurately).

## 4. Product understanding (verify against live answervio.com; LobbyStack is supporting reference only)
- **A. Answers calls** — routinely or when owner can't answer; answers from business-provided info (services, postcode coverage, availability, visits, boiler servicing, hours, callbacks). Natural conversation, not IVR. LobbyStack claims 70+ languages — only advertise the number if verified for Answervio.
- **B. Books appointments** — Google Calendar, Cal.com, Calendly; checks availability, offers times, books, sends confirmations where configured. Distinguish appointment / callback request / site visit / confirmed job. Never imply technician dispatch.
- **C. Collects caller details** — name, number, reason, work type, preferred time, address when configured, urgency, callback needs. Call summary so the owner needn't listen to the call.
- **D. Transfers calls** — to a human, or takes a message; urgent plumbing, electrical safety, complex jobs, caller wants a person. The customer sets the rules. Never imply automatic emergency dispatch.
- Verify: summaries/transcripts, recordings, custom greetings/tone, knowledge imports (website/docs), services & pricing info, hours, call forwarding, email alerts, SMS, rescheduling, calendar integrations, Zapier, webhooks.
- Deliver `docs/verified-product-capabilities.md` with Confirmed / Conditional / Unverified. Only advertise what's confirmed (or phrase conditionally).

## 5. Positioning
Category: AI receptionist / AI phone answering / appointment booking. Priority sectors: plumbers & heating engineers, electricians, HVAC, roofers, builders & contractors, property maintenance (optionally locksmiths, appliance repair, garage doors).
Buyers: self-employed tradespeople, small business owners, office managers, growing field-service firms; often non-technical. They care about more enquiries, fewer missed calls, looking professional, fewer interruptions, less admin, keeping their number where supported, knowing who called and why, booking without phone tag, simple setup, predictable pricing, override control.
Personality: trustworthy, capable, friendly, calm, efficient, premium, practical, human-centred, modern not experimental. British English. Don't assume UK numbers/coverage without checking.
Internal positioning: "Answervio helps busy tradespeople answer customer calls, capture new enquiries and book appointments without stopping the work they're doing."

## 6. Creative direction
"Practical industry expertise meets exceptional digital product design." NOT glowing robots/purple gradients/glass cards.
Explore 3 directions (modern editorial trade-tech; premium industrial minimalism; human-centred SaaS with authentic trade photography); evaluate on audience credibility, distinction, sophistication, conversion clarity, responsiveness, maintainability; choose and document why — no approval round needed.
Suggested: deep petroleum-blue/ink, refined neutrals, strong dark type, one purposeful accent, editorial spacing, deliberate grids, high-quality photography, realistic product UI demos, restrained motion. Final palette via design skills.
Typography: premium, properly licensed, not default Inter/Poppins/fashionable serif pairing. Careful tracking, line breaks, weights, measure, mobile type, rhythm.
Photography: authentic candid trade scenes (plumber at boiler, electrician installing, heating engineer, roofer inspecting, contractor with schedule, tradesperson working while phone rings). Avoid headset operators, call centres, robots, holograms, spotless fake sites, fake dashboards. Licensed images only (e.g. Unsplash/Pexels licence) or original illustration; never present AI imagery as real customers. Optimise formats/sizes.
Logo: inspect current logo, preserve if established; if improving, propose rather than silently change. SVG variants + favicon if appropriate. No robot icons.
Vary section rhythm; no repetitive card grids.

## 7. Anti-generic rules (must avoid)
Purple-blue gradients, AI brains/robots, heavy glassmorphism, huge rounded rectangles everywhere, endless 3-card layouts, identical section headers, decorative "01/02/03", "Revolutionise/Unlock the power of AI/Supercharge/cutting-edge/seamless game-changing" copy, buzzwords, floating particles, decorative charts, fake live notifications, invented stats, fake testimonials, fake awards, unverified logos, scroll animations everywhere, magnetic buttons, fake functioning product interfaces. Every design choice needs a purpose.

## 8. Site architecture (all required)
`/` Home; `/how-it-works`; `/features` (call answering, booking, caller details, transfers, business knowledge, summaries & notifications — subpages only if valuable); `/solutions`; `/solutions/plumbers`, `/solutions/electricians`, `/solutions/heating-engineers`, `/solutions/roofers`, `/solutions/builders`, `/solutions/property-maintenance` (each genuinely distinct, no doorway pages); `/pricing` (only genuine verified Answervio pricing; never LobbyStack prices; if unavailable, honest pricing-enquiry page); `/faq` (categorised/searchable if useful); `/contact` (demo page only if a real demo exists); legal: privacy, terms, cookies (drafts clearly flagged for legal review); `/resources` scalable structure — only publish researched, reviewed articles, no filler. Every nav item must lead somewhere useful.

## 9. Homepage sections
1. Header: Logo | How It Works | Features | Solutions | Pricing | Resources — right: Log In | Get Started (real app links). Accessible mobile menu.
2. Hero: who/what/why/next. Headline options: A "You're on the job. We're on the phone." (preferred start), B "Do the work. We'll take the calls.", C "Great work shouldn't mean missed calls.", D "More conversations. More bookings. Less interruption." Refine. Support copy direction: "Answervio answers customer calls, handles everyday questions, captures job details and books available appointments — even when you're busy on site or finished for the day." CTAs: Get Started (primary), See How It Works. Verified reassurance. Signature visual: authentic tradesperson photo + illustrative call-to-booking UI (incoming call → boiler repair request → details captured → slot offered → booking confirmed), labelled illustrative.
3. Problem: "Your phone doesn't stop just because you're busy." Editorial layout; no invented missed-call stats. Then "Answervio gives customers a helpful answer while you keep working."
4. Interactive call demo (labelled illustrative): Customer "Hi, my boiler isn't working. Can somebody come out this week?" / Answervio "Of course. I can help arrange a visit. Could I take your name and postcode first?" / "It's Sarah Williams, TR1 2AB." / "Thank you. I have an available appointment on Tuesday at 3 pm. Would that work for you?" / "Yes, that's perfect." / "You're booked in for Tuesday at 3 pm. I'll send your confirmation now." → resulting appointment card. No invented audio or fake live call.
5. Four features ("Everything your front desk needs to handle. Without the extra interruption."): Everyday calls, handled / Appointments, in your diary / Job details, captured / Important calls, passed through — each with distinct visual treatment.
6. Before/after comparison (voicemail, no details, callbacks, extra scheduling call → answered, requirements explained, details captured, booked when available, owner informed).
7. Built for your trade: 6 trades, each with trade imagery, specific problem, relevant example, link.
8. How it works, 4 steps: Connect your calls (supported number or forwarding where available) / Teach Answervio about your business / Decide how calls are handled / Start answering and capturing enquiries.
9. You're always in control: greetings, business info, transfer rules, booking control, review conversations, change settings.
10. Integrations — only verified ones (Google Calendar, Cal.com, Calendly, Zapier, Webhooks, email/SMS) with properly sourced logos.
11. FAQ accordions: keep existing number? book appointments? needs me personally? choose when answered? how does it know my business? can't answer? see what callers asked? out of hours? languages? how to start? — accurate answers.
12. Final CTA e.g. "Keep your hands on the job. We'll help with the calls." — "Get Started with Answervio".
13. Footer: logo, description, nav, solutions, verified contact info, privacy, terms, copyright, working login link.

## 10. Trade pages
Plumbers ("Fix the leak. Don't lose the next call." — burst pipes, boilers, drains, bathrooms, emergencies, service bookings). Electricians ("Stay focused on the wiring. We'll handle the ringing." — faults, consumer units, rewiring, inspections/EICR, estimates, EV chargers; safety escalation; no unsafe instructions or emergency promises). Heating engineers (breakdowns, annual servicing, faults, installs, maintenance, seasonal peaks; UK terminology). Roofers (leaks, storm damage, inspections, estimates, guttering, weather spikes). Builders (new projects, site visits, quotes, renovations, supplier/customer messages, on-site calls). Property maintenance (tenant requests, contractor enquiries, inspections, repairs, urgent escalation, structured intake).
Each: distinct hero & headline, pain points, realistic call example, relevant features, benefits, setup, FAQ, CTA, imagery, unique SEO metadata. Use structured content objects.

## 11. Copy standards
Original British copy, short confident headlines, specific situations, human language. No clichés, excess exclamation marks, unsupported guarantees. Emotional promise: "You can get on with your work knowing your customer calls are being handled." Never fabricate testimonials, ratings, revenue claims, customer counts, call totals, conversion %, badges, endorsements, awards — use truthful examples instead.

## 12. Pricing
Use verified Answervio pricing only (plan names, monthly/annual, usage, overage, features, setup, trial, tax). Toggle only if real monthly+annual exist and must calculate correctly. No invented discounts. Otherwise polished enquiry page.

## 13. Functionality
Working nav, mobile menu, signup/login links, internal & anchor links, accessible accordions, contact form with validation + loading/success/error states, connected to a real provider or secure server-side handler using env config (never fake success; if credentials missing, document and offer honest alternative such as a mailto fallback and clear error). Optional missed-call calculator only with editable, labelled-illustrative assumptions. No fake chat widget, no fake bookings, no fake live activity. No secrets committed.

## 14. Tech
Preferred (new project): Next.js App Router, React, TypeScript, Tailwind CSS, CSS custom-property tokens, minimal accessible primitives, Motion for React where meaningful, Lucide icons, optimised images, semantic HTML. Reusable components (Header, Nav, Footer, Buttons, CTA, feature/industry sections, call examples, interactive transcript, appointment card, FAQ, contact form, pricing, SEO metadata). Content separate from presentation; strong types; content must render server-side (not hidden behind animation). No DB/CMS.

## 15. Motion
Restrained, purposeful (nav, hero entrance, call→appointment demo, FAQ expansion, hover, mobile menu, confirmation states). No scroll-animation everywhere, bounces, loops, delayed reading, 3D. Respect prefers-reduced-motion; transform/opacity; never break keyboard/screen readers. Run animation review/performance skills afterwards.

## 16. Mobile-first
Test 320, 375, 390, 430, 768, 1024, 1440, 1920. No horizontal overflow, legible type, good crops, touch targets, clear CTAs, mobile-keyboard-friendly forms, intentional mobile composition.

## 17. SEO
Themes: AI receptionist for tradespeople; AI phone answering for plumbers; AI receptionist for electricians / heating engineers; AI answering service for roofers; AI appointment booking for tradespeople; AI call answering for small businesses; after-hours answering for contractors. Unique titles/descriptions, canonicals, heading hierarchy, sitemap.xml, robots, Open Graph, social images, internal links, alt text, Organization + SoftwareApplication JSON-LD (no rating/review/price data unless real). No promises of rich results.

## 18. Accessibility — WCAG 2.2 AA
Headings, keyboard, visible focus, labels, SR-friendly controls, 4.5:1 contrast, reduced motion, accessible errors, correct accordion state, landmarks, alt text. Run automated checks + manual journeys.

## 19. Performance targets (report real results only)
LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms, Lighthouse Perf 90+, A11y/BP/SEO 95+. Responsive modern images, font loading, minimal JS, lazy loading, caching.

## 20. Privacy/security
UK GDPR, cookie/analytics consent (no trackers before consent), contact form data, spam protection (honeypot/rate limit), call-recording & AI disclosure notes, no fabricated compliance claims or certifications, env vars for secrets. Flag legal fields needing company details.

## 21. Phases & deliverables
1 Audit/research → `docs/existing-site-audit.md`, `docs/competitive-research.md`, `docs/verified-product-capabilities.md`, `docs/design-skills.md`.
2 Strategy → `docs/website-strategy.md`, `docs/sitemap.md`.
3 Creative direction & design system → `DESIGN.md`.
4 Build every page.
5 Visual critique of rendered pages with the skills — fix issues, don't just report.
6 Browser testing (desktop/tablet/mobile screenshots, nav, forms, FAQ, CTAs, conversion journey). If no browser, say so.
7 Engineering: typecheck, lint, production build, tests, a11y checks, link checks, perf checks, design audits, motion review. Fix, don't suppress.
8 Creative-director review: "Would an experienced agency put this in its portfolio?" Fix weaknesses; avoid endless cycles.

## 22. Acceptance criteria
Premium distinctive homepage; instantly understood; clearly for tradespeople; four capabilities explained; consistent design; original trade pages; all nav/CTAs valid; app login/signup preserved; forms with real verifiable behaviour; responsive; accessible mobile nav; restrained motion; licensed relevant images; pricing accurate or omitted; nothing fabricated; no unsupported features; SEO foundations; a11y addressed; production build passes; no critical runtime errors; reviewed in a real browser; external dependencies documented. Don't mark anything complete unless checked.

## 23. Final deliverables
Source code; full responsive site; documented design system; original copy; trade pages; SEO foundation; real test results; asset inventory (sources, licences, credits); README (install, run, configure, deploy); final handover report (what was built, skills installed, pages completed, what was tested, what was verified about backend, links preserved, external config dependencies, risks/limitations).

## Working principles
Research before design; design before code; original content; understand the customer; verify capabilities; respect existing infrastructure; thoughtful simplicity; use skills actively; review rendered output; fix weaknesses; test real functionality; never fake trust signals or success states; consistent distinctive brand; mobile first-class; deliver the complete site.
Ask the user only for security-sensitive actions, unverifiable commercial choices, destructive changes, or unavailable credentials.

Benchmark reaction: "This company understands my business. This looks professional. I understand exactly what it does. I want to try it."
