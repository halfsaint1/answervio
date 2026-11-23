export const contactTopics = ["Pricing", "Getting set up", "Something else"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export const contactTrades = [
  "Plumbing",
  "Electrical",
  "Heating",
  "Roofing",
  "Building",
  "Property maintenance",
  "Another trade or service",
] as const;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  business: string;
  trade: string;
  topic: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = { name: 100, email: 200, phone: 40, business: 120, message: 4000 } as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,40}$/;

export function validateContact(input: ContactInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name.trim()) errors.name = "Enter your name.";
  else if (input.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!input.email.trim()) errors.email = "Enter your email address so we can reply.";
  else if (input.email.length > LIMITS.email || !EMAIL_RE.test(input.email.trim()))
    errors.email = "Enter an email address in the format name@example.co.uk.";

  if (input.phone.trim() && !PHONE_RE.test(input.phone.trim()))
    errors.phone = "Enter a phone number using digits, spaces and +, or leave it blank.";

  if (input.business.length > LIMITS.business) errors.business = `Keep this under ${LIMITS.business} characters.`;

  if (input.trade && !(contactTrades as readonly string[]).includes(input.trade)) errors.trade = "Choose a trade from the list.";

  if (!(contactTopics as readonly string[]).includes(input.topic)) errors.topic = "Choose what your message is about.";

  if (!input.message.trim()) errors.message = "Tell us how we can help.";
  else if (input.message.trim().length < 10) errors.message = "Add a little more detail so we can help.";
  else if (input.message.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message} characters.`;

  return errors;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: FieldErrors }
  | { ok: false; code: "rate_limited" | "not_configured" | "delivery_failed" | "bad_request"; message: string };
