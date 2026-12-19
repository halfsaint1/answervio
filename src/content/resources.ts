export type ArticleStatus = "draft" | "published";

export type ArticleBlock = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  status: ArticleStatus;
  published?: string;
  reviewedBy?: string;
  body: ArticleBlock[];
};

/**
 * Articles only appear on the site when status is "published".
 * Add researched, reviewed articles here; drafts are never routed or listed.
 */
export const articles: Article[] = [
  {
    slug: "ai-receptionist-cost-uk",
    title: "How much does an AI receptionist cost in the UK?",
    description:
      "A clear breakdown of UK AI receptionist pricing in GBP — including what 100 minutes actually covers, extra-minute rates, and how it compares to answering services and voicemail.",
    status: "published",
    published: "2026-12-19",
    body: [
      {
        paragraphs: [
          "For a UK tradesperson or local service business, an AI receptionist typically costs between £20 and £80 a month depending on call volume. Answervio starts at £22 a month for 100 included minutes, with Growth at £39 (250 minutes) and Pro at £79 (600 minutes) — all after a free 7-day, 30-minute trial with no card needed.",
          "Most tradespeople want to know two practical things before signing up: how many real customer calls a monthly allowance covers, and whether there are hidden extras for evenings, weekends or diary bookings.",
        ],
      },
      {
        heading: "Answervio monthly plans (UK, GBP)",
        paragraphs: [
          "Every plan includes answering in your business name, taking caller details and postcodes, booking into Google Calendar, Cal.com or Calendly, urgent mobile transfers, and call summaries with recordings and transcripts.",
        ],
        table: {
          headers: ["Plan", "Monthly price", "Included minutes", "Extra minutes", "Typical calls / month*"],
          rows: [
            ["Free trial", "£0 (7 days)", "Up to 30 mins", "Stops when trial ends", "10 – 15 calls"],
            ["Starter", "£22", "100 mins", "25p / min", "35 – 50 calls"],
            ["Growth", "£39", "250 mins", "20p / min", "85 – 125 calls"],
            ["Pro", "£79", "600 mins", "15p / min", "200 – 300 calls"],
          ],
        },
      },
      {
        heading: "How many minutes does a typical trade call use?",
        paragraphs: [
          "*Based on an average enquiry or booking call lasting two to three minutes. Quick quote requests or message-taking calls often wrap up in under ninety seconds, while full diary bookings with postcode and job notes typically take two to three minutes.",
          "If you only forward calls when you are busy, driving or closed for the evening, Starter (100 minutes) is usually plenty for a sole trader or two-person team.",
        ],
      },
      {
        heading: "Comparing against the alternatives",
        paragraphs: [
          "When weighing up cost, compare monthly fees against the value of one missed job rather than against free voicemail:",
        ],
        bullets: [
          "Voicemail: £0 extra on your phone plan, but most new callers hang up and ring the next firm on Google. Missing one £180 boiler service or fault find costs more than eight months of Answervio Starter.",
          "Traditional UK answering service: often charges per call plus extra fees for evenings, weekends, bank holidays or call transfers, and rarely books directly into your live diary.",
          "Part-time office receptionist: strong for larger multi-van firms, but wages, holiday cover and employer costs quickly run into hundreds or thousands of pounds each month.",
        ],
      },
      {
        heading: "Are there any phone provider charges?",
        paragraphs: [
          "Answervio does not charge a setup fee to use your existing van number. Because calls reach Answervio via standard call forwarding, check your UK mobile or landline tariff to confirm whether forwarded minutes come out of your inclusive allowance or are billed separately.",
        ],
      },
    ],
  },
  {
    slug: "conditional-call-forwarding-uk-mobiles",
    title: "How to set up call forwarding on EE, O2, Vodafone and Three",
    description:
      "Keep the number on your van and forward calls to Answervio only when you can’t pick up. Standard UK conditional divert codes and how to test your setup.",
    status: "published",
    published: "2026-12-19",
    body: [
      {
        paragraphs: [
          "You do not need to change the phone number on your van, website or Google Business Profile to use Answervio. UK mobile networks support conditional call forwarding, which lets your phone ring as normal and sends calls to Answervio only when you are busy, don’t answer, or have no signal.",
        ],
      },
      {
        heading: "Two ways to forward your calls",
        paragraphs: [
          "Choose whichever mode fits how you work — you can switch between them at any time:",
        ],
        bullets: [
          "Conditional forwarding (most popular for sole traders): your phone rings first. If you decline, don’t pick up after around 15–20 seconds, or lose signal on site, the call forwards to Answervio.",
          "Unconditional forwarding (all calls): every incoming call goes straight to Answervio — ideal when you are on a full-day install, driving long distance, or knocked off for the evening.",
        ],
      },
      {
        heading: "Standard UK GSM call-forwarding codes",
        paragraphs: [
          "On most UK mobile networks (EE, O2, Vodafone, Three and major MVNOs), you can set forwarding in your phone’s Call Forwarding settings or by dialling these standard network codes — replacing NUMBER with your Answervio forwarding number:",
        ],
        table: {
          headers: ["When to forward", "Dial to turn on", "Dial to turn off"],
          rows: [
            ["When you don’t answer", "**61*NUMBER#", "##61#"],
            ["When you’re busy / decline", "**67*NUMBER#", "##67#"],
            ["When phone is off / no signal", "**62*NUMBER#", "##62#"],
            ["All calls (always forward)", "**21*NUMBER#", "##21#"],
            ["Cancel every divert at once", "—", "##002#"],
          ],
        },
      },
      {
        heading: "Network tips before you switch on",
        paragraphs: [
          "Most pay-monthly business and consumer plans on EE, O2, Vodafone and Three allow conditional diverts, though some PAYG or budget SIMs restrict them or bill forwarded minutes outside your bundle. Check with your network if a code shows an error, and confirm whether forwarded calls are included in your plan.",
          "Before going live, ring your business number from another phone, let it ring out without answering, and check that Answervio picks up in your business name and sends the summary to your dashboard.",
        ],
      },
    ],
  },
  {
    slug: "what-to-put-in-your-ai-receptionist-rules",
    title: "What to tell your AI receptionist before you switch it on",
    description:
      "The five rules UK plumbers, electricians, heating engineers and builders should write down so every caller gets accurate answers, clean bookings and urgent transfers.",
    status: "published",
    published: "2026-12-19",
    body: [
      {
        paragraphs: [
          "An AI receptionist is only as accurate as the information you give it. Spending ten minutes writing down five clear rules before you switch Answervio on prevents awkward guesses, wasted quotes outside your patch, and missed emergency work.",
        ],
      },
      {
        heading: "1. The jobs you take on — and the ones you don’t",
        paragraphs: [
          "List your core services plainly, along with any work you decline. If you are a domestic heating engineer who services combi boilers but doesn’t touch oil boilers or commercial plant rooms, say so explicitly. That saves both you and the caller a wasted callback.",
        ],
      },
      {
        heading: "2. Your exact postcodes or towns",
        paragraphs: [
          "Give a clear list of towns or postcode prefixes (for example: BS1–BS16, Bath, Keynsham). Ask Answervio to capture the caller’s full postcode on every job so you can check travel time before ringing back or arriving.",
        ],
      },
      {
        heading: "3. What to say about prices and call-out fees",
        paragraphs: [
          "Decide up front whether Answervio should quote fixed prices (such as an annual boiler service or EICR), give a starting call-out fee, or take details for a written quote. Plain rules like “Standard diagnostic visit is £85; everything else needs a quote after seeing the job” work best.",
        ],
      },
      {
        heading: "4. Which calls count as urgent",
        paragraphs: [
          "Write down the exact situations that should ring straight through to your mobile — for example, active water leaks, no heating in winter for vulnerable households, or full power loss. Include any mandatory safety instruction too, such as telling callers who smell gas to leave the property and ring the National Gas Emergency Service on 0800 111 999.",
        ],
      },
      {
        heading: "5. What gets booked vs what becomes a message",
        paragraphs: [
          "Connect Google Calendar, Cal.com or Calendly and decide which call types can be booked straight into free slots (routine repairs, boiler services, site surveys) and which should be saved as a message for you to review first (large renovations, insurance quotes or multi-day builds).",
        ],
      },
    ],
  },
];

export const publishedArticles = articles.filter((a) => a.status === "published");
export const articleBySlug = (slug: string) => publishedArticles.find((a) => a.slug === slug);

export type ChecklistGroup = { title: string; intro: string; items: string[] };

export const setupChecklist: ChecklistGroup[] = [
  {
    title: "Before you start",
    intro: "Ten minutes with a notepad saves an hour of tweaking later.",
    items: [
      "Write down the services you offer, and the ones you don't.",
      "List the towns or postcodes you cover.",
      "Decide which prices you're happy to share: exact, a starting price, a range, or none.",
      "Note your working hours, and what should happen outside them.",
    ],
  },
  {
    title: "Calls and your number",
    intro: "Decide when Answervio should pick up.",
    items: [
      "Choose: every call, or only when you're busy or out of hours.",
      "Check with your phone provider how to forward calls from your current number.",
      "Pick the number urgent calls should be put through to.",
    ],
  },
  {
    title: "Teaching it your business",
    intro: "It can only repeat what you've written down.",
    items: [
      "Import your website.",
      "Upload price lists, service sheets or policies as PDF, Word or text files.",
      "Add the five questions customers ask you most, with your answers.",
      "Write anything it must always or never say.",
    ],
  },
  {
    title: "Rules for urgent calls",
    intro: "Plain language works. Be specific.",
    items: [
      "Describe the situations you treat as urgent in your trade.",
      "Say what should happen: put through to you, or an urgent message.",
      "Include any safety instruction you want passed on, such as calling the emergency services or the gas emergency line.",
    ],
  },
  {
    title: "Bookings",
    intro: "Only offer what you can keep.",
    items: [
      "Connect Google Calendar, Cal.com or Calendly.",
      "Make sure your calendar shows the time you're genuinely free.",
      "Decide which jobs get booked and which become quote requests or callbacks.",
    ],
  },
  {
    title: "Before you switch it on",
    intro: "Test it the way a customer would.",
    items: [
      "Ring it yourself with a routine job, a price question and an urgent call.",
      "Read the summaries and transcripts back.",
      "Adjust the rules, then switch it on.",
    ],
  },
];
