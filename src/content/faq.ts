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
      "Answervio is an AI receptionist for your business phone. It answers calls in a natural conversation, handles everyday questions using the information you give it, takes down the caller's details, books appointments into your calendar and puts important calls through to you.",
    ],
  },
  {
    id: "needs-me",
    category: "The basics",
    home: true,
    q: "Does it need me to be there?",
    a: [
      "No. Once it's set up, Answervio handles calls on its own using your business information and the rules you've written. You only get involved when a call is put through to you, or when you pick up a message or booking afterwards.",
    ],
  },
  {
    id: "ai-disclosure",
    category: "The basics",
    q: "Will callers know they're speaking to an AI?",
    a: [
      "You write the greeting, so you decide how it introduces itself. We recommend telling callers they're speaking with an automated assistant. Most people simply want their question answered, and being upfront keeps their trust.",
    ],
  },
  {
    id: "voicemail-difference",
    category: "The basics",
    q: "How is this different from voicemail or a phone menu?",
    a: [
      "Voicemail waits for you to call back, and phone menus make callers press buttons. Answervio holds a conversation: it answers the question, takes the details and can book the appointment while the caller is still on the line.",
    ],
  },
  {
    id: "keep-number",
    category: "Calls and your number",
    home: true,
    q: "Can I keep my existing number?",
    a: [
      "Yes. You can forward calls from the number your customers already use, so nothing on your van, website or cards needs to change. Call forwarding is set up with your phone provider, and the options available depend on that provider.",
      "You can also use a new number from Answervio where numbers are available in your area.",
    ],
  },
  {
    id: "choose-when",
    category: "Calls and your number",
    home: true,
    q: "Can I choose when Answervio answers?",
    a: [
      "Yes. Run it on every call, or only when you can't pick up, such as when you're on a job, the line is busy or you've finished for the day. You can change this whenever you like.",
    ],
  },
  {
    id: "out-of-hours",
    category: "Calls and your number",
    home: true,
    q: "Does it work out of hours?",
    a: [
      "Yes, if you want it to. Many people set Answervio to take calls in the evenings and at weekends, so callers get a helpful answer and you get a summary to deal with in the morning.",
    ],
  },
  {
    id: "cant-answer",
    category: "Calls and your number",
    home: true,
    q: "What happens if it can't answer a question?",
    a: [
      "That's up to you. Answervio can take a clear message and email it to you, or put the caller through to the number you choose. You decide where that line sits.",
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
      "Answervio can reply in the caller's language. If you serve customers who speak a particular language, ask us and we'll confirm whether it's supported for your setup.",
    ],
  },
  {
    id: "book-appointments",
    category: "Bookings",
    home: true,
    q: "Can it book appointments?",
    a: [
      "Yes. Answervio works with Google Calendar, Cal.com and Calendly. It checks what's free, offers the caller available times, books the appointment and texts them a confirmation. It can handle reschedules and cancellations too.",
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
      "You teach it. Import your website, upload PDFs, Word documents or text files, and add your services, prices, opening hours, areas you cover, policies and instructions in the dashboard. It answers from those facts, and you can update them whenever your business changes.",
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
      "Yes. Every call gets a summary in your dashboard, alongside the recording, transcript, caller details and any booking. When Answervio takes a message you get an email alert, and you can switch on SMS alerts too.",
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
      "Create your account at app.answervio.com. Then connect your calls, teach Answervio about your business, decide how calls should be handled and switch it on. If you'd like to talk it through first, get in touch.",
    ],
  },
  {
    id: "technical",
    category: "Getting started",
    q: "Do I need to be technical?",
    a: [
      "No. Rules are written in plain language, and business information can come straight from your website. The one step outside Answervio is turning on call forwarding with your phone provider, which is usually a short setting or dial code.",
    ],
  },
  {
    id: "cost",
    category: "Getting started",
    q: "How much does it cost?",
    a: [
      "We don't publish prices on this site yet. Tell us a little about your business and we'll explain what it would cost and what's included.",
    ],
  },
];

export const homeFaqs = faqs.filter((f) => f.home);
export const faqById = (id: string) => faqs.find((f) => f.id === id);
