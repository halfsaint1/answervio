import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { JobSheet } from "@/components/product/JobSheet";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";
import { faqById } from "@/content/faq";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/how-it-works",
  title: "How Answervio works: AI call answering for trades",
  description:
    "Forward your calls, teach Answervio about your business and set your rules. It answers, takes the details, books appointments and sends you a summary of every call.",
});

const setupSteps = [
  {
    title: "Connect your calls",
    body: "Keep the number your customers already know and forward calls to Answervio, or use a new number where one is available.",
    detail: [
      "Forward every call, or only when you don't answer or the line is busy, depending on what your phone provider supports.",
      "Your provider sets how forwarding works on your line. Check with them if you're unsure.",
    ],
  },
  {
    title: "Teach Answervio about your business",
    body: "Give it the facts it needs to answer like someone who works for you.",
    detail: [
      "Import your website, or upload PDFs, Word documents and text files.",
      "Add your services, prices, opening hours, areas and policies.",
      "Write the answers to the questions customers ask most often.",
    ],
  },
  {
    title: "Decide how calls are handled",
    body: "Plain-language rules, not a phone menu.",
    detail: [
      "Choose when it answers: every call, only out of hours, or when you're busy.",
      "Set your greeting and tone, and what it should always or never say.",
      "Choose which calls get booked, which become messages and which are put through to you.",
    ],
  },
  {
    title: "Start answering and capturing enquiries",
    body: "Switch it on and get on with the job.",
    detail: [
      "Every call is summarised in your dashboard, with the recording, transcript and caller details.",
      "Message alerts arrive by email, or by text if you switch SMS alerts on.",
      "Adjust your rules whenever you notice something to change.",
    ],
  },
];

const callFlow = [
  { title: "Answers", body: "Picks up in your business's name with your greeting." },
  { title: "Listens", body: "Works out what the caller needs in a natural conversation." },
  { title: "Answers questions", body: "Uses your information on services, areas, hours and prices." },
  { title: "Takes details", body: "Name, number and the job, plus any questions you've added." },
  { title: "Acts on your rules", body: "Books a free slot, takes a message, or puts the call through to you." },
  { title: "Reports back", body: "A summary in your dashboard and an alert if you need one." },
];

const sampleSheet = {
  title: "Call summary",
  reference: "Example",
  rows: [
    { label: "Caller", value: "Sarah Williams" },
    { label: "Reason", value: "Boiler not working, wants a visit this week" },
    { label: "Postcode", value: "TR1 2AB" },
    { label: "Outcome", value: "Booked: Tuesday, 3:00 pm" },
    { label: "Follow-up", value: "None needed" },
  ],
  status: "Booked" as const,
  statusNote: "Confirmation text sent",
};

export default function HowItWorksPage() {
  const faqs = ["keep-number", "choose-when", "cant-answer", "how-start"].map((id) => faqById(id)).filter((f) => f !== undefined);

  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Set it up once. Then let it pick up."
        intro="Answervio learns your business, follows your rules and answers the calls you can't. Here's how it fits around the way you already work."
        photo={photos.plansReview}
        actions={
          <>
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              Get started
            </ButtonLink>
            <ButtonLink href="/features" variant="outline">
              See the features
            </ButtonLink>
          </>
        }
      />

      <section className="section" aria-labelledby="setup-heading">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Setup</p>
            <h2 id="setup-heading" className="h2 max-w-[18ch]">
              Four steps to get going.
            </h2>
          </div>
          <ol className="mt-12 grid list-none gap-4 p-0">
            {setupSteps.map((step, i) => (
              <li
                key={step.title}
                className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10"
              >
                <p className="mono flex h-fit items-center gap-2 text-[var(--brand-ink)]">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${i === setupSteps.length - 1 ? "bg-[var(--brand)]" : "border-[1.5px] border-[var(--brand)]"}`} />
                  Step {i + 1}
                </p>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="body-muted mt-3">{step.body}</p>
                </div>
                <ul className="grid gap-3 rounded-[var(--r-s)] bg-[var(--mist)] p-4 sm:p-5">
                  {step.detail.map((d) => (
                    <li key={d} className="flex gap-3 text-[0.96875rem]">
                      <span aria-hidden="true" className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--brand-tint)] text-[var(--brand-ink)]">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="body-muted mt-6 text-center">
            Want a list to work through? Use the <TextLink href="/resources#setup-checklist">setup checklist</TextLink>.
          </p>
        </div>
      </section>

      <section className="on-night section" aria-labelledby="flow-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">On every call</p>
            <h2 id="flow-heading" className="h2 mt-3 max-w-[16ch]">
              What happens on a call.
            </h2>
            <ol className="mt-10 grid list-none gap-3 p-0 sm:grid-cols-2">
              {callFlow.map((s) => (
                <li key={s.title} className="rounded-[var(--r-m)] border border-[var(--line-night)] bg-[var(--night-2)] p-5">
                  <h3 className="h4">{s.title}</h3>
                  <p className="mt-2 text-[0.96875rem] text-[var(--on-night-2)]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:pt-24">
            <JobSheet sheet={sampleSheet} />
            <p className="mt-4 text-[0.9375rem] text-[var(--on-night-2)]">
              An illustrative summary. In your dashboard it sits next to the recording and full transcript.
            </p>
            <Link href="/#example-call" className="text-link mt-6 inline-flex items-center gap-1.5">
              Step through the example call <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="limits-heading">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Limits</p>
            <h2 id="limits-heading" className="h2 mt-3 max-w-[14ch]">
              What it won&rsquo;t do.
            </h2>
            <p className="lead mt-5 max-w-[44ch]">Knowing the limits is part of trusting it with your phone.</p>
          </div>
          <ul className="grid-bordered m-0 content-start p-0">
            {[
              ["It isn't an emergency service.", "It won't send anyone out or give safety instructions you haven't written. Tell callers in danger to ring 999 or the relevant emergency line."],
              ["It won't invent prices or promises.", "It shares only the prices and policies you've given it, or passes the question to you."],
              ["It won't book time you don't have.", "Bookings only go into slots your connected calendar shows as free."],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-4 p-6">
                <span aria-hidden="true" className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[var(--danger-tint)] text-[var(--danger)]">
                  <X className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <span>
                  <span className="h4 block">{t}</span>
                  <span className="body-muted mt-2 block">{b}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-mist" aria-labelledby="hiw-faq-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="hiw-faq-heading" className="h3 mt-3">
              Common setup questions
            </h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
