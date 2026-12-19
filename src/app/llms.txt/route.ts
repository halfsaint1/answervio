import { CONTACT_EMAIL, SITE_URL, site } from "@/content/site";
import { monthlyPlans, trial } from "@/content/pricing";
import { publishedArticles } from "@/content/resources";
import { comparisons } from "@/content/comparisons";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants and answer engines (llmstxt.org). Built from the same content as the site. */
export function GET() {
  const plans = monthlyPlans
    .map((p) => `- ${p.name}: £${p.priceGBP} a month, ${p.minutes} minutes included, then ${p.extraPence}p per extra minute`)
    .join("\n");
  const guides = publishedArticles
    .map((a) => `- [${a.title}](${SITE_URL}/resources/${a.slug}): ${a.description}`)
    .join("\n");
  const compareLinks = comparisons
    .map((c) => `- [${c.title}](${SITE_URL}/compare/${c.slug}): ${c.description}`)
    .join("\n");

  const body = `# ${site.name}

> ${site.name} is an AI receptionist and call answering service for UK tradespeople. ${site.description}

## Facts
- Product: AI receptionist / AI call answering for trades businesses
- Market: United Kingdom (prices in GBP, UK English)
- Who it is for: plumbers, electricians, heating engineers, roofers, builders and property maintenance firms
- Free trial: ${trial.days} days or ${trial.minutes} minutes of calls, whichever comes first. No card needed, no automatic charge.
- Contact: ${CONTACT_EMAIL}

## What it does on a call
- Answers in your business name, every call or only when you are busy or closed
- Takes the caller's name, number, postcode and what the job is
- Checks free slots in Google Calendar, Cal.com or Calendly and books the visit, then texts the caller a confirmation
- Puts urgent calls through to your mobile, using rules you set
- Sends a summary after each call, with the recording and transcript in your dashboard
- Works with your existing number through call forwarding

## Monthly plans
${plans}

## Key pages
- [Home](${SITE_URL}/)
- [How it works](${SITE_URL}/how-it-works)
- [Features](${SITE_URL}/features)
- [Pricing](${SITE_URL}/pricing)
- [Resources & setup checklist](${SITE_URL}/resources)
- [Frequently asked questions](${SITE_URL}/faq)
- [Contact](${SITE_URL}/contact)

## UK guides
${guides}

## Comparisons
${compareLinks}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
