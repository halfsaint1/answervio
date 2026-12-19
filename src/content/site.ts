export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://answervio.com").replace(/\/$/, "");

const signup = "https://app.answervio.com/en/signup";
export const APP_LINKS = {
  signup,
  getStarted: signup,
  logIn: "https://app.answervio.com",
} as const;

export const CONTACT_EMAIL = "admin@answervio.com";

export const SOCIAL_LINKS = [
  { id: "facebook", label: "Answervio on Facebook", href: "https://www.facebook.com" },
  { id: "instagram", label: "Answervio on Instagram", href: "https://www.instagram.com" },
  { id: "linkedin", label: "Answervio on LinkedIn", href: "https://www.linkedin.com" },
  { id: "x", label: "Answervio on X", href: "https://x.com" },
] as const;

export const site = {
  name: "Answervio",
  tagline: "Someone answers while you're on the tools",
  description:
    "Answervio picks up your business calls, books the visit and puts the urgent ones through. Built for UK trades.",
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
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
