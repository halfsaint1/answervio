# Asset inventory

The previous homepage images are retained as original AI-generated illustrations in a photographic style. None depicts an Answervio customer.

## Previous homepage images

All three files were generated with OpenAI’s built-in image generation tool and encoded as 1254 × 1254 WebP images. Next.js serves responsive versions from `public/images/photos/`.

| File | Placement | Scene |
| --- | --- | --- |
| `roofer-tiles.webp` | Previous hero | A roofer fitting a clay tile on a terraced house |
| `plumber-radiator.webp` | Previous hero | A plumber adjusting a valve beside a bay window |
| `joiner-oak.webp` | Booking preferences | A joiner planing an oak kitchen worktop |

## Unsplash photography

The photographs below come from Unsplash under the [Unsplash License](https://unsplash.com/license). It allows free commercial use without permission. Attribution isn't required but is given here. The licence on each photo page was checked on 23 November 2026.

Photos were downloaded from `images.unsplash.com` at 2000px wide (quality 78). Portrait images were re-encoded at 1400px wide. Next.js `<Image>` serves AVIF/WebP at responsive sizes.

| File (`public/images/photos/`) | Used on | Photographer | Unsplash photo |
| --- | --- | --- | --- |
| `hero-plumber-bathroom.jpg` | Previous hero | bhagya laxmi | [jaP5ClBdIyU](https://unsplash.com/photos/jaP5ClBdIyU) |
| `plumber-pipework.jpg` | Plumbers page, trade index | Timur Shakerzianov (@shaker_jpg) | [c314Gh8dXAo](https://unsplash.com/photos/c314Gh8dXAo) |
| `plumber-under-sink.jpg` | Not currently used | Timur Shakerzianov | [kxuz4YrLxSc](https://unsplash.com/photos/kxuz4YrLxSc) |
| `heating-plant-room.jpg` | Heating engineers page, trade index | Immo Wegmann (@tinkerman) | [U0jpGKtMtWE](https://unsplash.com/photos/U0jpGKtMtWE) |
| `electrician-wiring.jpg` | Electricians page, trade index | Emmanuel Ikwuegbu (@emmages) | [_2AlIm-F6pw](https://unsplash.com/photos/_2AlIm-F6pw) |
| `roofer-drill.jpg` | Roofers page, trade index | Raze Solar (@razesolar) | [Scaj0T40nFI](https://unsplash.com/photos/Scaj0T40nFI) |
| `roof-shingles.jpg` | Not currently used | Zohair Mirza (@zamclicks) | [4XMHsy4Rvi8](https://unsplash.com/photos/4XMHsy4Rvi8) |
| `builder-brickwork.jpg` | Builders page, trade index | Defrino Maasy (@defrino) | [ztdLZIanrXc](https://unsplash.com/photos/ztdLZIanrXc) |
| `deck-build.jpg` | Solutions hero | TROY ALLEN (@tisfortroy) | [Dbn68nqrA14](https://unsplash.com/photos/Dbn68nqrA14) |
| `maintenance-ladder.jpg` | Property maintenance page, trade index | Saemi Kim (@saemi_kim) | [4hcTkOw-EKE](https://unsplash.com/photos/4hcTkOw-EKE) |
| `site-break-phone.jpg` | Previous homepage | @treb_vinas24 (display name not retrieved) | [DzYT1tfcDq4](https://unsplash.com/photos/DzYT1tfcDq4) |
| `checking-phone.jpg` | Previous homepage | Emmanuel Ikwuegbu | [xdS9XEoKBLY](https://unsplash.com/photos/xdS9XEoKBLY) |
| `workwear-window.jpg` | Closing call-to-action band (desktop) | GN Group (@gnhearingglobal) | [aKUQGKeYgnY](https://unsplash.com/photos/aKUQGKeYgnY) |
| `plans-review.jpg` | How it works hero | GN Group | [9gCRnfwSkwo](https://unsplash.com/photos/9gCRnfwSkwo) |

Rejected: `rmkGUywYGeA`, a valve close-up, because an old fire extinguisher in the frame read as a safety cue.

## Illustrations and product visuals

The interior pages use original HTML and CSS for illustrative job sheets, call transcripts, calendar views, transfer rules and call summaries.

The names, postcodes and times in them are invented examples, including the brief's Sarah Williams / TR1 2AB script.

## Logo

| Asset | Source | Status |
| --- | --- | --- |
| `src/components/brand/Logo.tsx`, `src/app/icon.svg`, `public/brand/answervio-mark.svg` | Original for this project | A telephone cord loops into an A with two amber ringing marks. The lowercase wordmark uses Instrument Sans Bold. |
| `public/brand/legacy/answervio-wordmark.svg`, `favicon.svg`, `apple-touch-icon.png`, `og-image.png` | Copied unchanged from answervio.com | Preserved. The live SVG labels itself "Answervio (placeholder icon)" |

The homepage and footer repeat the telephone cord motif in custom SVG linework.

## Integration names

Google Calendar, Cal.com, Calendly, Zapier and webhooks appear as **text with generic Lucide icons, not brand logos**. No official logo files were downloaded. If logos are wanted, take them from each company's brand or press page and follow their usage rules.

## Fonts

| Font | Source | Licence |
| --- | --- | --- |
| Archivo (variable, wght 100–900) | Homepage headline, self-hosted from `assets/fonts/archivo-latin.woff2` with `next/font/local` | [SIL Open Font License 1.1](../public/archivo-OFL.txt) |

## Icons

| Library | Licence |
| --- | --- |
| [Lucide](https://lucide.dev) (`lucide-react`) | ISC |

## Social image

`src/app/opengraph-image.tsx` generates the 1200×630 Open Graph image at build time from text and the logo mark. It contains no third-party assets.
