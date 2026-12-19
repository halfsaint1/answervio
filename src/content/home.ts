import type { CallExample } from "./types";
import { starterTerms } from "./pricing";

export const homeHero = {
  eyebrow: "For UK trades",
  /** Two hard lines — outcome first, then the concrete loss. */
  headlineLines: ["Never lose a job", "to a missed call."],
  /** One short line under the headline: what happens on the call. */
  intro:
    "Answervio picks up while you work, books the visit, and puts the urgent ones through to your mobile.",
  primaryLabel: "Try the free week",
  secondaryLabel: "Hear a sample call",
  orbLabel: "Start call",
  asideEyebrow: "Free week",
  asideTitle: "Seven days, no card",
  asideNote: starterTerms,
  asidePoints: [
    "Keep the number on your van",
    "Live the same afternoon",
    "Answers from your website and price list",
    "Books into your free slots",
    "A short summary after every call",
  ],
};

/**
 * "What it does" — the four front-desk jobs, two either side of a product panel.
 * Every claim here is in docs/verified-product-capabilities.md. The centre
 * panel is a mock of the dashboard, so it is labelled illustrative.
 */
export const whatItDoes = {
  eyebrow: "What it does",
  heading: "The four jobs you hate leaving the van for",
  intro: "Pick up, book, write it down, or put it through. That's the lot.",
  items: [
    {
      icon: "phone",
      title: "Picks up when you can't",
      body: "Every call, or only the ones that would otherwise ring out. It answers from your website and the files you upload.",
    },
    {
      icon: "calendar",
      title: "Books the visit on the call",
      body: "It looks at your free slots, offers a time, books it and texts the caller so you don't have to chase.",
    },
    {
      icon: "clipboard",
      title: "Writes down what matters",
      body: "Name, number, what's wrong and the postcode, written down for when you ring back.",
    },
    {
      icon: "transfer",
      title: "Puts people through when it should",
      body: "If they need you, it rings your mobile with the reason. Otherwise it takes a clear message.",
    },
  ],
  /** Mock dashboard cards in the centre panel. */
  panel: {
    answeredLabel: "Call answered",
    answeredMeta: "2:14",
    summaryLabel: "Call summary",
    summaryTitle: "Boiler not working",
    summaryBody: "First-time caller, wants a visit this week",
    slotLabel: "Tue 3:00 PM",
    caption: "Example",
  },
};

/** The hero's compact call-to-booking sequence. */
export const heroSequence = [
  { label: "Incoming call", detail: "07:42, from a new customer" },
  { label: "Request", detail: "Boiler not working" },
  { label: "Written down", detail: "Sarah Williams, TR1 2AB" },
  { label: "Slot offered", detail: "Tuesday, 3:00 pm" },
  { label: "Booked", detail: "Confirmation text sent" },
];

export const problem = {
  heading: "Your phone doesn't stop just because you're busy.",
  moments: [
    { when: "On a job", text: "Hands full, water off, the customer watching. The phone buzzes in your pocket and you let it ring." },
    { when: "Driving", text: "Between jobs on a busy road. You can't take down an address at 50 mph." },
    { when: "Up a ladder", text: "Halfway up, both hands on the job. Climbing down for every call isn't happening." },
    { when: "After hours", text: "Tea on the table, kids in the bath. Answer it, or lose the job to whoever does." },
  ],
  turn: "Answervio picks up while you stay on the job.",
  turnBody:
    "It answers from your hours, prices and the areas you cover, writes down the address and the fault, and books a free slot when there is one. You read the summary when you stop.",
};

export const demoCall: CallExample = {
  lines: [
    { who: "caller", text: "Hi, my boiler isn't working. Can somebody come out this week?" },
    { who: "answervio", text: "I can book someone in. What's your name and postcode?" },
    { who: "caller", text: "It's Sarah Williams, TR1 2AB." },
    { who: "answervio", text: "I've got Tuesday at 3. Does that work?" },
    { who: "caller", text: "Yes, that's perfect." },
    { who: "answervio", text: "You're booked for Tuesday at 3. I'll text you now." },
  ],
  sheet: {
    title: "Job sheet",
    reference: "Example",
    rows: [
      { label: "Job", value: "Boiler not working" },
      { label: "Customer", value: "Sarah Williams" },
      { label: "Postcode", value: "TR1 2AB" },
      { label: "Visit", value: "Tuesday, 3:00 pm" },
    ],
    status: "Booked",
    statusNote: "Confirmation text sent",
  },
};

/** Which transcript line reveals which sheet row (index into sheet.rows; -1 = status). */
export const demoRevealMap: number[][] = [[0], [], [1, 2], [3], [], [-1]];

export const homeFeatures = {
  heading: "Hours, the diary, the job notes, and the calls that still need you.",
  items: [
    {
      key: "everyday",
      title: "Hours, areas and the call-out",
      body: "When you're open, where you work, and what you charge to come out. It answers from the website and price list you give it.",
      href: "/features#call-answering",
    },
    {
      key: "appointments",
      title: "A slot in the diary",
      body: "It checks Google Calendar, Cal.com or Calendly, offers a free slot and books it, then texts the customer a confirmation.",
      href: "/features#booking",
    },
    {
      key: "details",
      title: "Name, number and the job",
      body: "Postcode and what's wrong, plus any questions you add. The summary sits in your dashboard after the call.",
      href: "/features#caller-details",
    },
    {
      key: "important",
      title: "Urgent calls on your mobile",
      body: "You write which calls count as urgent. Those ring the number you choose. The rest wait as a message.",
      href: "/features#transfers",
    },
  ],
} as const;

export const beforeAfter = {
  heading: "The same call, two different endings.",
  rows: [
    { stage: "The call", before: "Rings out to voicemail while you're on a job.", after: "Answered straight away, in your business's name." },
    { stage: "The question", before: "No answer, so the caller tries the next firm.", after: "What you do, where and when, explained from your information." },
    { stage: "The details", before: "A missed number, if you're lucky. No name, no job.", after: "Name, number, postcode and the job, written down." },
    { stage: "The booking", before: "A callback, then another call to agree a time.", after: "Booked into a free slot, when one is available." },
    { stage: "You", before: "An evening of callbacks and guesswork.", after: "Told what happened, with a summary of every call." },
  ],
};

export const controlPoints = [
  { title: "Your greeting", body: "Choose how it answers, the tone it uses and what it calls your business." },
  { title: "Your business information", body: "Services, prices, hours, areas and policies, updated whenever you like." },
  { title: "Your transfer rules", body: "Decide which calls come straight to you, and which become a message." },
  { title: "Your bookings", body: "It only books into free time in your calendar, and only the calls you say." },
  { title: "Every conversation", body: "Read the summary or transcript, or listen back to the recording." },
  { title: "Change it any time", body: "No contract with a call centre to renegotiate. Adjust the settings yourself." },
];

export const steps = [
  {
    title: "Connect your calls",
    body: "Forward calls from the number customers already have, or use a new number where one is available in your area.",
  },
  {
    title: "Teach Answervio your business",
    body: "Import your website, add your services, prices, hours and areas, and the questions callers ask most.",
  },
  {
    title: "Set the rules",
    body: "In plain language, set when it answers, what it asks, when it books and which calls come to you.",
  },
  {
    title: "Switch it on",
    body: "Every call follows your rules, and the summary is in your dashboard.",
  },
];

export const integrations = [
  { name: "Google Calendar", role: "Bookings" },
  { name: "Cal.com", role: "Bookings" },
  { name: "Calendly", role: "Bookings" },
  { name: "Email alerts", role: "Notifications" },
  { name: "SMS alerts", role: "Notifications, if switched on" },
  { name: "Zapier", role: "Send call details to other apps" },
  { name: "Webhooks", role: "Send call details to your own systems" },
];
