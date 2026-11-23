# Asset inventory

Every image, font, icon and logo used on the site, with its source and licence. Nothing on the site is AI-generated imagery. No photograph is presented as an Answervio customer.

## Photography

All photographs come from Unsplash under the [Unsplash License](https://unsplash.com/license). It allows free commercial use without permission. Attribution isn't required but is given here. The licence on each photo page was checked on 23 November 2026.

Photos were downloaded from `images.unsplash.com` at 2000px wide (quality 78). Portrait images were re-encoded at 1400px wide. Next.js `<Image>` serves AVIF/WebP at responsive sizes.

| File (`public/images/photos/`) | Used on | Photographer | Unsplash photo |
| --- | --- | --- | --- |
| `hero-plumber-bathroom.jpg` | Home hero | bhagya laxmi | [jaP5ClBdIyU](https://unsplash.com/photos/jaP5ClBdIyU) |
| `plumber-pipework.jpg` | Plumbers page, trade index | Timur Shakerzianov (@shaker_jpg) | [c314Gh8dXAo](https://unsplash.com/photos/c314Gh8dXAo) |
| `plumber-under-sink.jpg` | Not currently used | Timur Shakerzianov | [kxuz4YrLxSc](https://unsplash.com/photos/kxuz4YrLxSc) |
| `heating-plant-room.jpg` | Heating engineers page, trade index | Immo Wegmann (@tinkerman) | [U0jpGKtMtWE](https://unsplash.com/photos/U0jpGKtMtWE) |
| `electrician-wiring.jpg` | Electricians page, trade index | Emmanuel Ikwuegbu (@emmages) | [_2AlIm-F6pw](https://unsplash.com/photos/_2AlIm-F6pw) |
| `roofer-drill.jpg` | Roofers page, trade index | Raze Solar (@razesolar) | [Scaj0T40nFI](https://unsplash.com/photos/Scaj0T40nFI) |
| `roof-shingles.jpg` | Not currently used | Zohair Mirza (@zamclicks) | [4XMHsy4Rvi8](https://unsplash.com/photos/4XMHsy4Rvi8) |
| `builder-brickwork.jpg` | Builders page, trade index | Defrino Maasy (@defrino) | [ztdLZIanrXc](https://unsplash.com/photos/ztdLZIanrXc) |
| `deck-build.jpg` | Solutions hero | TROY ALLEN (@tisfortroy) | [Dbn68nqrA14](https://unsplash.com/photos/Dbn68nqrA14) |
| `maintenance-ladder.jpg` | Property maintenance page, trade index | Saemi Kim (@saemi_kim) | [4hcTkOw-EKE](https://unsplash.com/photos/4hcTkOw-EKE) |
| `site-break-phone.jpg` | Home, problem section | @treb_vinas24 (display name not retrieved) | [DzYT1tfcDq4](https://unsplash.com/photos/DzYT1tfcDq4) |
| `checking-phone.jpg` | Home, control section | Emmanuel Ikwuegbu | [xdS9XEoKBLY](https://unsplash.com/photos/xdS9XEoKBLY) |
| `workwear-window.jpg` | Closing call-to-action band (desktop) | GN Group (@gnhearingglobal) | [aKUQGKeYgnY](https://unsplash.com/photos/aKUQGKeYgnY) |
| `plans-review.jpg` | How it works hero | GN Group | [9gCRnfwSkwo](https://unsplash.com/photos/9gCRnfwSkwo) |

Rejected: `rmkGUywYGeA`, a valve close-up, because an old fire extinguisher in the frame read as a safety cue.

Before launch, consider:

- Replacing the hero with a commissioned UK photo. The current one is credible but generic, and some photos show non-UK sites.
- Deleting the two unused files.

## Illustrations and product visuals

The job sheets, call transcripts, diary grid, transfer rule, call summaries and the hero's call-to-booking sequence are original HTML and CSS built for this site. They are not screenshots of the Answervio app. Each is labelled "Illustrative" or "Illustrative example".

The names, postcodes and times in them are invented examples, including the brief's Sarah Williams / TR1 2AB script.

## Logo

| Asset | Source | Status |
| --- | --- | --- |
| `src/components/brand/Logo.tsx`, `src/app/icon.svg`, `public/brand/answervio-mark.svg` | Original for this project | **Proposal.** It refines the live site's mark: a rounded tile, handset and amber dot. The wordmark is set in Archivo as live text |
| `public/brand/legacy/answervio-wordmark.svg`, `favicon.svg`, `apple-touch-icon.png`, `og-image.png` | Copied unchanged from answervio.com | Preserved. The live SVG labels itself "Answervio (placeholder icon)" |

The handset path in the mark is Lucide's `phone` icon (ISC licence). Answervio should approve the logo, or replace it with a final brand asset, before launch.

## Integration names

Google Calendar, Cal.com, Calendly, Zapier and webhooks appear as **text with generic Lucide icons, not brand logos**. No official logo files were downloaded. If logos are wanted, take them from each company's brand or press page and follow their usage rules.

## Fonts

| Font | Source | Licence |
| --- | --- | --- |
| Archivo (variable, wght 100–900, wdth 62–125) | Google Fonts, self-hosted at build time by `next/font` | SIL Open Font License 1.1 |

## Icons

| Library | Licence |
| --- | --- |
| [Lucide](https://lucide.dev) (`lucide-react`) | ISC |

## Social image

`src/app/opengraph-image.tsx` generates the 1200×630 Open Graph image at build time from text and the logo mark. It contains no third-party assets.
