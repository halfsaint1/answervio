export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://answervio.com").replace(/\/$/, "");

/** Exact destinations used by the live answervio.com (verified 23 Nov 2026). */
export const APP_LINKS = {
  getStarted: "https://app.answervio.com",
  logIn: "https://app.answervio.com",
} as const;

export const CONTACT_EMAIL = "admin@answervio.com";

export const site = {
  name: "Answervio",
  tagline: "AI receptionist for tradespeople",
  description:
    "Answervio answers your business calls when you can't, handles everyday questions, captures job details and books appointments into your calendar. Urgent calls are put through to you.",
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Product",
    items: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Questions", href: "/faq" },
    ],
  },
  {
    heading: "Trades",
    items: [
      { label: "Plumbers", href: "/solutions/plumbers" },
      { label: "Electricians", href: "/solutions/electricians" },
      { label: "Heating engineers", href: "/solutions/heating-engineers" },
      { label: "Roofers", href: "/solutions/roofers" },
      { label: "Builders", href: "/solutions/builders" },
      { label: "Property maintenance", href: "/solutions/property-maintenance" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "Contact", href: "/contact" },
      { label: "Resources", href: "/resources" },
      { label: "Log in", href: APP_LINKS.logIn },
    ],
  },
  {
    heading: "Legal",
    items: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];
