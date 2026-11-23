import type { CallExample } from "./types";

export const homeHero = {
  headline: "You're on the job. We're on the phone.",
  intro:
    "Answervio answers your customers' calls, handles everyday questions, takes down the job details and books available appointments. Even when you're on site or finished for the day.",
  reassurances: [
    "Every call, or only when you can't pick up",
    "Books into Google Calendar, Cal.com or Calendly",
    "Urgent calls put through to you",
  ],
};

/** The hero's compact call-to-booking sequence. */
export const heroSequence = [
  { label: "Incoming call", detail: "07:42, from a new customer" },
  { label: "Request", detail: "Boiler not working" },
  { label: "Details captured", detail: "Sarah Williams, TR1 2AB" },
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
  turn: "Answervio gives customers a helpful answer while you keep working.",
  turnBody:
    "It answers in a natural conversation, deals with the everyday questions, writes down what the job is and books it in if you have a slot. You get a summary, not a voicemail.",
};

export const demoCall: CallExample = {
  lines: [
    { who: "caller", text: "Hi, my boiler isn't working. Can somebody come out this week?" },
    { who: "answervio", text: "Of course. I can help arrange a visit. Could I take your name and postcode first?" },
    { who: "caller", text: "It's Sarah Williams, TR1 2AB." },
    { who: "answervio", text: "Thank you. I have an available appointment on Tuesday at 3 pm. Would that work for you?" },
    { who: "caller", text: "Yes, that's perfect." },
    { who: "answervio", text: "You're booked in for Tuesday at 3 pm. I'll send your confirmation now." },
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
  heading: "Everything your front desk needs to handle. Without the extra interruption.",
  items: [
    {
      key: "everyday",
      title: "Everyday calls, handled",
      body: "Opening hours, areas covered, what you charge to come out: Answervio answers from the information you give it, in a natural conversation.",
      href: "/features#call-answering",
    },
    {
      key: "appointments",
      title: "Appointments, in your diary",
      body: "It checks Google Calendar, Cal.com or Calendly, offers a free slot and books it, then texts the customer a confirmation.",
      href: "/features#booking",
    },
    {
      key: "details",
      title: "Job details, captured",
      body: "Name, number, postcode and what needs doing, plus any questions you add. Every call is summarised in your dashboard.",
      href: "/features#caller-details",
    },
    {
      key: "important",
      title: "Important calls, passed through",
      body: "Write the rules for urgent calls, and they're put through to the number you choose. Everything else becomes a clear message.",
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
    title: "Decide how calls are handled",
    body: "In plain language, set when it answers, what it asks, when it books and which calls come to you.",
  },
  {
    title: "Start answering and capturing enquiries",
    body: "Switch it on. Every call is answered by your rules and summarised in your dashboard.",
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
