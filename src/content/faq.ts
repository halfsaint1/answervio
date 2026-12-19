import { starterTerms, trialTerms } from "./pricing";

export type Faq = {
  id: string;
  q: string;
  a: string[];
  category: FaqCategory;
  /** Shown in the short FAQ on the homepage. */
  home?: boolean;
};

export type FaqCategory =
  | "The basics"
  | "Calls and your number"
  | "Bookings"
  | "Your business information"
  | "After the call"
  | "Getting started";

export const faqCategories: FaqCategory[] = [
  "The basics",
  "Calls and your number",
  "Bookings",
  "Your business information",
  "After the call",
  "Getting started",
];

export const faqs: Faq[] = [
  {
    id: "what-is-answervio",
    category: "The basics",
    q: "What is Answervio?",
    a: [
      "Answervio answers your business phone from the hours, prices and rules you set. It takes the caller's name and the job, books a visit in your calendar, and puts urgent calls through to your mobile.",
    ],
  },
  {
    id: "needs-me",
    category: "The basics",
    home: true,
    q: "Do I have to sit by the phone?",
    a: [
      "It answers from the hours, prices and rules you've already set. You only jump in when a call is put through, or when you read the summary later.",
    ],
  },
  {
    id: "ai-disclosure",
    category: "The basics",
    q: "Will callers know they're speaking to an AI?",
    a: [
      "You write the greeting. Say it's an automated assistant. Callers want a time booked, and they want to know who they're talking to.",
    ],
  },
  {
    id: "voicemail-difference",
    category: "The basics",
    q: "How is this different from voicemail or a phone menu?",
    a: [
      "Voicemail waits for you to call back, and a phone menu makes callers press buttons. Answervio answers the question, takes the details and can book the appointment while the caller is still on the line.",
    ],
  },
  {
    id: "keep-number",
    category: "Calls and your number",
    home: true,
    q: "Can I keep the number on my van?",
    a: [
      "Yes. Forward the number customers already call — nothing on the van, website or cards needs reprinting. How you switch forwarding on depends on your phone provider.",
      "If you'd rather, we can give you a new local number where one's available.",
    ],
  },
  {
    id: "choose-when",
    category: "Calls and your number",
    home: true,
    q: "Can I choose when it answers?",
    a: [
      "Yes. Every call, or only when you're on a job, the line's busy, or you've knocked off. Change it whenever you like — no call-centre contract to renegotiate.",
    ],
  },
  {
    id: "out-of-hours",
    category: "Calls and your number",
    home: true,
    q: "What about evenings and weekends?",
    a: [
      "Leave it on after hours if you want. Callers still get an answer; you get a summary to deal with over breakfast instead of a pile of missed-call texts.",
    ],
  },
  {
    id: "cant-answer",
    category: "Calls and your number",
    home: true,
    q: "What if it doesn't know the answer?",
    a: [
      "You choose: it emails you a message, or it rings your mobile.",
    ],
  },
  {
    id: "urgent",
    category: "Calls and your number",
    q: "What about urgent calls?",
    a: [
      "You set the rules for what counts as urgent, for example a leak that won't stop or a customer with no heating. Answervio can put those calls straight through to you, or take an urgent message and alert you.",
      "It doesn't send anyone out or give safety advice. If a situation may be dangerous, you can include instructions for it to tell callers to contact the emergency services or the relevant emergency line.",
    ],
  },
  {
    id: "languages",
    category: "Calls and your number",
    home: true,
    q: "Can it speak other languages?",
    a: [
      "Yes — it can answer in the caller's language. If you've got customers who speak something specific, ask us and we'll tell you whether it's ready for your setup.",
    ],
  },
  {
    id: "book-appointments",
    category: "Bookings",
    home: true,
    q: "Can it book appointments?",
    a: [
      "Yes. It works with Google Calendar, Cal.com and Calendly. It checks what's free, offers a time, books it and texts a confirmation. Reschedules and cancellations too.",
    ],
  },
  {
    id: "control-bookings",
    category: "Bookings",
    q: "Can I control what gets booked?",
    a: [
      "Yes. Bookings only go into the times your calendar shows as free. In your rules you decide which calls it should book, and which should become a message or callback request instead, such as large jobs you'd rather price on site.",
    ],
  },
  {
    id: "knows-business",
    category: "Your business information",
    home: true,
    q: "How does it know about my business?",
    a: [
      "You teach it. Import the website, drop in PDFs or Word docs, and add services, prices, hours, areas and policies in the dashboard. It sticks to those facts — update them whenever the business changes.",
    ],
  },
  {
    id: "prices",
    category: "Your business information",
    q: "Can it tell callers my prices?",
    a: [
      "If you want it to. It can give an exact price, a starting price or a price range, or take the details so you can price the job yourself. You choose for each service.",
    ],
  },
  {
    id: "see-what-asked",
    category: "After the call",
    home: true,
    q: "Can I see what callers asked?",
    a: [
      "Yes. Every call lands as a summary in the dashboard — recording, transcript, caller details and any booking. Messages trigger an email; SMS alerts are there if you want them.",
    ],
  },
  {
    id: "recordings",
    category: "After the call",
    q: "Are calls recorded?",
    a: [
      "Call recordings and transcripts appear in your dashboard. If you use recordings, you should let callers know, for example in your greeting. Our privacy notice explains how call data is handled.",
    ],
  },
  {
    id: "connect-tools",
    category: "After the call",
    q: "Can call details go into my other tools?",
    a: [
      "Yes. Answervio connects through Zapier and webhooks, so call details can be sent on to the other software you use.",
    ],
  },
  {
    id: "how-start",
    category: "Getting started",
    home: true,
    q: "How do I get started?",
    a: [
      "Open an account at app.answervio.com. Connect the calls, add your hours and prices, set the rules and switch it on. Want to ask something first? Email us.",
    ],
  },
  {
    id: "technical",
    category: "Getting started",
    q: "Do I need to be technical?",
    a: [
      "You write the rules the way you'd explain them to a new starter. The step outside Answervio is turning on call forwarding with your phone provider.",
    ],
  },
  {
    id: "free-trial",
    category: "Getting started",
    q: "How does the free trial work?",
    a: [trialTerms, "Choose a monthly plan to keep taking calls after your trial. If you don’t choose one, call answering stops and you pay nothing."],
  },
  {
    id: "cost",
    category: "Getting started",
    q: "How much does it cost?",
    a: [
      starterTerms,
      "All plans include bookings, urgent call transfers and call summaries. Compare the monthly allowances and extra minute rates on the pricing page.",
    ],
  },
];

export const homeFaqs = faqs.filter((f) => f.home);
export const faqById = (id: string) => faqs.find((f) => f.id === id);
