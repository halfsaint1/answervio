export type ArticleStatus = "draft" | "published";

export type Article = {
  slug: string;
  title: string;
  description: string;
  status: ArticleStatus;
  published?: string;
  reviewedBy?: string;
  body: { heading?: string; paragraphs: string[] }[];
};

/**
 * Articles only appear on the site when status is "published".
 * Add researched, reviewed articles here; drafts are never routed or listed.
 */
export const articles: Article[] = [];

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
    intro: "The more it knows, the better it answers.",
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
