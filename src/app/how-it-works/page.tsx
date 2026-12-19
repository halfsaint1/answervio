import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";
import { faqById } from "@/content/faq";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/how-it-works",
  title: "How Answervio works: forward the calls, set the rules",
  description:
    "Forward your calls, add your hours and prices, and set the rules. It answers, takes the details, books the visit and sends you a summary of every call.",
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
    title: "Add your prices and areas",
    body: "Add your hours, prices, areas and the jobs you do.",
    detail: [
      "Import your website, or upload PDFs, Word documents and text files.",
      "Add your services, prices, opening hours, areas and policies.",
      "Write the answers to the questions customers ask most often.",
    ],
  },
  {
    title: "Set the rules",
    body: "Write when it answers, what it books, and which calls come to you.",
    detail: [
      "Choose when it answers: every call, only out of hours, or when you're busy.",
      "Set your greeting and tone, and what it should always or never say.",
      "Choose which calls get booked, which become messages and which are put through to you.",
    ],
  },
  {
    title: "Switch it on",
    body: "From the next call, it follows the rules you just wrote.",
    detail: [
      "Every call is summarised in your dashboard, with the recording, transcript and caller details.",
      "Message alerts arrive by email, or by text if you switch SMS alerts on.",
      "Adjust your rules whenever you notice something to change.",
    ],
  },
];

const callMoments = [
  {
    title: "Picks up in your business name",
    body: "Answers straight away with your greeting and answers everyday questions about your services, areas, hours and call-out fee.",
  },
  {
    title: "Books the visit or routes urgent jobs",
    body: "Checks free slots in Google Calendar, Cal.com or Calendly and texts the caller a confirmation — or rings your mobile if the job matches your urgent rules.",
  },
  {
    title: "Leaves a clean note waiting for you",
    body: "As soon as the caller hangs up, you get their name, postcode, job details, recording and transcript ready to read between jobs.",
  },
];

const callNoteRows = [
  { label: "Caller", value: "Sarah Williams" },
  { label: "Postcode", value: "TR1\u20092AB" },
  { label: "Job", value: "Boiler not working — wants a visit this week" },
  { label: "Booked", value: "Tuesday, 3:00 pm (confirmation text sent)" },
];

export default function HowItWorksPage() {
  const faqs = ["keep-number", "choose-when", "cant-answer", "how-start"].map((id) => faqById(id)).filter((f) => f !== undefined);

  return (
    <>
      <PageHero
        title="Forward the calls. Then get back on the tools."
        intro="Add your hours and prices, and set which calls still ring your mobile. It picks up the ones you can't."
        photo={photos.plansReview}
        actions={
          <>
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              Start free trial
            </ButtonLink>
            <ButtonLink href="/features" variant="outline">
              See the features
            </ButtonLink>
          </>
        }
      />

      <section className="section bg-mist" aria-labelledby="setup-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="setup-heading" className="h2 max-w-[20ch]">
              Four steps to get going.
            </h2>
          </div>
          <ol className="mt-12 grid list-none gap-0 border-t border-[var(--line)] p-0">
            {setupSteps.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-6 border-b border-[var(--line)] py-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] md:gap-12"
              >
                <div>
                  <h3 className="h3 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[var(--ink)] text-[0.875rem] font-[600] text-white"
                    >
                      {i + 1}
                    </span>
                    {step.title}
                  </h3>
                  <p className="body-muted mt-3 max-w-[44ch]">{step.body}</p>
                </div>
                <ul className="grid content-start gap-3">
                  {step.detail.map((d) => (
                    <li key={d} className="flex gap-3 text-[0.96875rem] text-[var(--ink-2)]">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--brand)]" strokeWidth={2.5} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="body-muted mt-8 text-center">
            Want a list to work through? Use the <TextLink href="/resources#setup-checklist">setup checklist</TextLink>.
          </p>
        </div>
      </section>

      <section className="on-night section" aria-labelledby="flow-heading">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <h2 id="flow-heading" className="h2">
              What happens on a call
            </h2>
            <p className="mt-4 max-w-[48ch] text-[1.05rem] leading-relaxed text-[var(--on-night-2)]">
              From the first ring to the note on your phone, every call follows the rules you set.
            </p>
            <ol className="mt-8 grid list-none gap-0 p-0">
              {callMoments.map((moment) => (
                <li key={moment.title} className="border-t border-[var(--line-night)] py-5">
                  <h3 className="h3 text-[var(--on-night)]">{moment.title}</h3>
                  <p className="mt-2 max-w-[50ch] text-[0.96875rem] leading-relaxed text-[var(--on-night-2)]">{moment.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:pt-4">
            <div className="rounded-[0.9rem] bg-[#f8f8f0] p-6 text-[var(--ink)] sm:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#d8e1db] pb-4">
                <p className="font-[family-name:var(--font-display)] text-[1.0625rem] font-[620] tracking-[-0.015em]">
                  Call summary
                </p>
                <span className="text-[0.8125rem] text-[var(--ink-3)]">Tue 10:14 am</span>
              </div>
              <dl className="m-0 divide-y divide-[#e4eae5]">
                {callNoteRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-3.5 text-[0.9375rem]">
                    <dt className="text-[var(--ink-3)]">{row.label}</dt>
                    <dd className="m-0 font-[550] text-[var(--ink)]">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 border-t border-[#d8e1db] pt-4 text-[0.875rem] text-[var(--ink-2)]">
                Recording and full transcript saved in your dashboard.
              </div>
            </div>
            <Link href="/features#summaries" className="text-link mt-5 inline-flex items-center gap-1.5">
              More about call summaries <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="limits-heading">
        <div className="wrap">
          <div className="max-w-[44ch]">
            <h2 id="limits-heading" className="h2">
              What it won&rsquo;t do.
            </h2>
            <p className="lead mt-4">Three boundaries it keeps on every call, even if a caller asks.</p>
          </div>
          <ul className="mt-10 grid list-none gap-8 p-0 md:grid-cols-3">
            {[
              ["It isn't an emergency service.", "It won't send anyone out or give safety instructions you haven't written. Tell callers in danger to ring 999 or the relevant emergency line."],
              ["It won't invent prices or promises.", "It shares only the prices and policies you've given it, or passes the question to you."],
              ["It won't book time you don't have.", "Bookings only go into slots your connected calendar shows as free."],
            ].map(([t, b]) => (
              <li key={t} className="border-t border-[var(--line)] pt-5">
                <h3 className="h3">{t}</h3>
                <p className="body-muted mt-2.5">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-mist" aria-labelledby="hiw-faq-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <h2 id="hiw-faq-heading" className="h2 max-w-[14ch]">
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
