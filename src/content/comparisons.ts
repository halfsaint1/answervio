import { monthlyPlans, starterPlan, trial } from "./pricing";

export type ComparisonRow = {
  aspect: string;
  answervio: string;
  alternative: string;
};

export type ComparisonPage = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  alternativeLabel: string;
  summary: string;
  rows: ComparisonRow[];
  whenAnswervioFits: string[];
  whenAlternativeFits: string[];
  faqs: { q: string; a: string }[];
};

const starterLine = `£${starterPlan.priceGBP}/month for ${starterPlan.minutes} minutes (${starterPlan.extraPence}p per extra minute)`;

export const comparisons: ComparisonPage[] = [
  {
    slug: "ai-receptionist-vs-answering-service",
    title: "AI receptionist vs call answering service for UK trades",
    shortTitle: "AI receptionist vs answering service",
    description:
      `Compare an AI receptionist from £${starterPlan.priceGBP} a month against a traditional UK telephone answering service: hours, diary booking, urgent transfers and monthly cost.`,
    alternativeLabel: "Traditional answering service",
    summary:
      `Both pick up when you can’t answer the phone. The main differences are live diary booking during the call, predictable out-of-hours pricing, and how fast you can update your rules when your diary or call-out fee changes.`,
    rows: [
      {
        aspect: "Typical UK pricing",
        answervio: `From ${starterLine}; Growth £${monthlyPlans[1].priceGBP}/month (${monthlyPlans[1].minutes} mins); Pro £${monthlyPlans[2].priceGBP}/month (${monthlyPlans[2].minutes} mins).`,
        alternative: "Usually charged per call or in daytime minute bundles, often with surcharges for evenings, weekends and bank holidays.",
      },
      {
        aspect: "Free trial",
        answervio: `${trial.days} days or ${trial.minutes} minutes free with no card needed.`,
        alternative: "Often requires a setup fee, deposit or monthly contract before going live.",
      },
      {
        aspect: "Evenings, weekends & bank holidays",
        answervio: "Included at the same rate, 24/7, or switched on only for the hours you choose.",
        alternative: "Frequently billed at higher out-of-hours rates or limited to weekday office hours.",
      },
      {
        aspect: "Booking visits during the call",
        answervio: "Checks free slots in Google Calendar, Cal.com or Calendly, books the visit and texts the caller a confirmation.",
        alternative: "Usually takes a message and emails it to you, leaving you to ring back and agree a time.",
      },
      {
        aspect: "Urgent call transfers",
        answervio: "Transfers emergencies straight to your mobile using plain-English rules you control, with caller reason and postcode.",
        alternative: "Can patch calls through on higher tiers, often with an extra per-transfer fee.",
      },
      {
        aspect: "Updating prices, areas & hours",
        answervio: "Edit your rules or upload a new price list in your dashboard; changes take effect on the next call.",
        alternative: "Usually requires emailing an account manager to update operator scripts.",
      },
      {
        aspect: "Call records",
        answervio: "Summary, full transcript and audio recording in your dashboard after every call.",
        alternative: "Short typed message via email or SMS; recordings are not always included.",
      },
    ],
    whenAnswervioFits: [
      "You are a sole trader or small UK trade team losing jobs while driving, on a roof or under a boiler.",
      "You want routine visits booked directly into Google Calendar, Cal.com or Calendly without evening phone tag.",
      "You want predictable monthly GBP pricing that covers evenings and weekends without per-call surcharges.",
      "You want to change your availability, postcodes or urgent rules yourself in a minute.",
    ],
    whenAlternativeFits: [
      "You run a large multi-department office that needs bespoke human switchboard handling across dozens of staff.",
      "Your callers regularly need long, unstructured discussions that go far beyond quotes, bookings and emergency triage.",
    ],
    faqs: [
      {
        q: "Can I keep my existing business phone number?",
        a: "Yes. You forward calls from your usual mobile or landline to Answervio — either all calls, or only when you are busy, unanswered or switched off.",
      },
      {
        q: "Will callers know they are speaking to an AI receptionist?",
        a: "Answervio greets callers naturally in your business name and follows your instructions. As the business owner, you decide your greeting and any disclosure wording you want callers to hear.",
      },
      {
        q: "What happens if a caller has a genuine emergency?",
        a: "You write the rules for what counts as urgent in your trade — such as a leaking boiler or loss of power — and Answervio puts those calls straight through to your mobile with the caller’s details.",
      },
      {
        q: "How many calls does 100 minutes cover?",
        a: "Most trade enquiry or booking calls last two to three minutes, so Starter’s 100 included minutes typically covers around 35 to 50 calls a month.",
      },
    ],
  },
  {
    slug: "answervio-vs-voicemail",
    title: "AI call answering vs voicemail for UK tradespeople",
    shortTitle: "AI receptionist vs voicemail",
    description:
      "Why new UK trade customers hang up on voicemail, and what changes when an AI receptionist answers, takes the postcode and books the visit.",
    alternativeLabel: "Standard mobile voicemail",
    summary:
      "Voicemail is free on your phone plan, but most homeowners ringing a plumber, electrician or heating engineer will not leave a message — they ring the next firm on Google instead.",
    rows: [
      {
        aspect: "First impression when you’re on a job",
        answervio: "Picks up in your business name straight away and helps the caller while they are ready to book.",
        alternative: "Plays a recorded greeting; most new callers hang up and try the next tradesperson on the list.",
      },
      {
        aspect: "Details captured",
        answervio: "Asks for the caller’s name, phone number, postcode and a clear description of the job.",
        alternative: "Often a mumbled number, no postcode, or a hang-up with no details at all.",
      },
      {
        aspect: "Booking the job",
        answervio: "Checks your live diary (Google Calendar, Cal.com or Calendly), books a free slot and texts the caller.",
        alternative: "Zero bookings — every enquiry turns into evening callback phone tag.",
      },
      {
        aspect: "Handling urgent jobs",
        answervio: "Recognises the urgent situations you define and rings your mobile straight away.",
        alternative: "Treats a burst pipe the same as a routine quote — buried in voicemail until you check your phone.",
      },
      {
        aspect: "Time spent after work",
        answervio: "Read a clean written summary of each call between jobs and only ring back the enquiries that need you.",
        alternative: "Listen through voicemails in the van or after dinner and chase people who have already booked someone else.",
      },
      {
        aspect: "Monthly cost",
        answervio: `From £${starterPlan.priceGBP}/month after a free ${trial.days}-day (${trial.minutes}-minute) trial.`,
        alternative: "Included with your mobile plan, but losing one £180 job costs more than eight months of Starter.",
      },
    ],
    whenAnswervioFits: [
      "You get calls from Google, Checkatrade, van signage or word of mouth while your hands are full.",
      "You are tired of coming off a job to missed calls with no voicemail and lost enquiries.",
      "You want urgent work put through while routine quotes wait neatly as written summaries.",
    ],
    whenAlternativeFits: [
      "You are fully booked for months ahead and do not want any new customer enquiries.",
      "You only ever work with existing trade contractors who text or WhatsApp you directly.",
    ],
    faqs: [
      {
        q: "Can I still answer my phone first when I’m free?",
        a: "Yes. With conditional call forwarding, your phone rings as normal and Answervio only picks up when you don’t answer, decline the call or have no signal.",
      },
      {
        q: "Does Answervio replace my voicemail?",
        a: "Yes — when you forward unanswered calls to Answervio, callers speak to your receptionist instead of hitting your network voicemail box.",
      },
      {
        q: "What if I want to turn it off for a day or change my hours?",
        a: "You can update your opening hours, rules or forwarding settings whenever you like, and cancel a monthly plan without a long lock-in.",
      },
      {
        q: "How quickly can I try it?",
        a: `You can set up your receptionist and test it yourself in minutes with a free ${trial.days}-day trial (up to ${trial.minutes} minutes of calls, no card needed).`,
      },
    ],
  },
];

export const comparisonBySlug = (slug: string) => comparisons.find((c) => c.slug === slug);
