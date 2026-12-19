import type { FeatureKey } from "./trades";

export type FeatureDetail = {
  key: FeatureKey;
  title: string;
  summary: string;
  points: string[];
  /** Plain statement of limits, shown so nobody is surprised. */
  limits?: string;
};

export const featureDetails: FeatureDetail[] = [
  {
    key: "call-answering",
    title: "Call answering",
    summary:
      "Answervio picks up and answers the question: hours, prices, or what's wrong. Run it on every call, or only when you can't get to the phone.",
    points: [
      "Every call, or only out of hours, when the line is busy or when you're on a job",
      "Your greeting, your tone, your business name",
      "Answers everyday questions from the information you've given it",
      "Can reply in the caller's language",
    ],
    limits: "It isn't an emergency service and doesn't give repair or safety instructions unless you've written them.",
  },
  {
    key: "booking",
    title: "Appointment booking",
    summary:
      "Connect Google Calendar, Cal.com or Calendly. Answervio checks what's free, offers times, books the appointment and texts the caller a confirmation.",
    points: [
      "Only offers times your calendar shows as free",
      "Handles reschedules and cancellations",
      "Text confirmation to the caller",
      "You decide which calls get booked and which become a message or callback request",
    ],
    limits: "A booking is an appointment in your calendar. It doesn't dispatch anyone or confirm a price unless you've told it to.",
  },
  {
    key: "caller-details",
    title: "Caller details",
    summary:
      "Names, contact details, what the caller needs and when. Ask it to collect anything else your jobs need, such as a postcode, access arrangements or how urgent it is.",
    points: [
      "Name, number and reason for calling on every call",
      "Extra questions you write in plain language",
      "Details saved against the call in your dashboard",
      "Quote calls come back with the address and what they want doing",
    ],
  },
  {
    key: "transfers",
    title: "Transfers and messages",
    summary:
      "Urgent or unusual calls can be put through to the number you choose. Or Answervio takes a clear message and alerts you by email.",
    points: [
      "You decide what counts as urgent",
      "Put calls through when a caller asks for a person",
      "Messages alerted by email, with SMS alerts if you switch them on",
      "Change the rules whenever you like",
    ],
  },
  {
    key: "business-knowledge",
    title: "Business knowledge",
    summary:
      "Import your website, upload PDFs, Word documents or text files, and add your services, prices, hours, areas and policies in the dashboard.",
    points: [
      "Answers come from the hours, prices and files you've added",
      "Quotes as an exact price, a starting price, a range, or passed to you",
      "Staff instructions for anything it should always or never say",
      "Change the hours and prices yourself when they change",
    ],
  },
  {
    key: "summaries",
    title: "Summaries and notifications",
    summary:
      "Every call is summarised in your dashboard, next to the recording, transcript, caller details and any booking. No pile of voicemails to listen through.",
    points: [
      "A summary of every call",
      "Recordings and transcripts in one place",
      "Email alerts when a message is taken, SMS alerts if you switch them on",
      "Send call details on to other tools through Zapier or webhooks",
    ],
  },
];
