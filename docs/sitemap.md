# Sitemap

All routes are statically prerendered except `/api/contact` (server route handler).

```
/                                   Home
├── /how-it-works                   Setup steps, what happens on a call, what you see afterwards
├── /features                       Six capability sections with in-page anchors:
│     #call-answering  #booking  #caller-details  #transfers  #business-knowledge  #summaries
├── /solutions                      Trade index
│     ├── /solutions/plumbers
│     ├── /solutions/electricians
│     ├── /solutions/heating-engineers
│     ├── /solutions/roofers
│     ├── /solutions/builders
│     └── /solutions/property-maintenance
├── /pricing                        Honest pricing enquiry (no verified prices published)
├── /resources                      Setup checklist + scalable article index (no unreviewed articles published)
│     └── /resources/[slug]         Only articles with status "published" are generated (none yet)
├── /faq                            Categorised, filterable questions
├── /contact                        Contact form + verified email fallback
├── /privacy                        DRAFT — legal review required
├── /terms                          DRAFT — legal review required
├── /cookies                        DRAFT — legal review required
├── /api/contact                    POST only: validation, honeypot, rate limit, Resend delivery
├── /sitemap.xml                    Generated (app/sitemap.ts)
├── /robots.txt                     Generated (app/robots.ts)
└── /opengraph-image                Generated social image
```

## Navigation

**Header:** Logo · How it works · Features · Solutions · Pricing · Resources | Log in (`https://app.answervio.com`) · Get started (`https://app.answervio.com`)

**Mobile:** a full-height menu with the same items plus both app actions; focus is trapped while open, Escape closes, and focus returns to the toggle.

**Footer columns:** Product (How it works, Features, Pricing, FAQ) · Trades (all six) · Company (Contact, Resources, Log in) · Legal (Privacy, Terms, Cookies) · contact email.

## Excluded on purpose

- `/demo`: there is no real self-serve demo, so no page pretends to offer one.
- Feature subpages: one strong `/features` page with anchors is more useful than six thin pages.
- Blog filler: `/resources` publishes nothing until an article is researched and reviewed.
