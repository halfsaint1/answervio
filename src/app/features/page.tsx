import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { AnswerVisual, DetailsVisual, DiaryVisual, TransferVisual } from "@/components/sections/FeatureVisuals";
import { JobSheet } from "@/components/product/JobSheet";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";
import { featureDetails } from "@/content/features";
import type { FeatureKey } from "@/content/trades";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/features",
  title: "Features: call answering, booking and call summaries",
  description:
    "Call answering, appointment booking with Google Calendar, Cal.com and Calendly, caller details, transfers, business knowledge and call summaries. What Answervio does, and what it doesn't.",
});

function KnowledgeVisual() {
  const items = [
    ["Website", "yourbusiness.co.uk"],
    ["Price list", "prices-2026.pdf"],
    ["Areas covered", "Truro, Falmouth, St Austell"],
    ["Hours", "Mon–Fri, 8 am – 6 pm"],
  ];
  return (
    <ul aria-hidden="true" className="grid grid-cols-1 gap-2 text-[0.9375rem]">
      {items.map(([k, v]) => (
        <li key={k} className="flex items-center justify-between gap-4 rounded-[var(--radius-m)] border border-[var(--rule)] bg-[var(--sheet)] px-4 py-3">
          <span className="flex-none text-[var(--ink-3)]">{k}</span>
          <span className="min-w-0 truncate font-[620]">{v}</span>
        </li>
      ))}
    </ul>
  );
}

function SummaryVisual() {
  return (
    <JobSheet
      sheet={{
        title: "Call summary",
        reference: "Example",
        rows: [
          { label: "Caller", value: "Dan Okafor" },
          { label: "Reason", value: "Leak under kitchen sink" },
          { label: "Outcome", value: "Booked: tomorrow, 8–10 am" },
        ],
        status: "Booked",
        statusNote: "Recording and transcript saved",
      }}
    />
  );
}

const visuals: Record<FeatureKey, () => React.JSX.Element> = {
  "call-answering": AnswerVisual,
  booking: DiaryVisual,
  "caller-details": DetailsVisual,
  transfers: TransferVisual,
  "business-knowledge": KnowledgeVisual,
  summaries: SummaryVisual,
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Everything it does, in plain English."
        intro="Six things Answervio does on every call, and the limits of each. No hidden extras and no promises it can't keep."
        actions={
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            Get started
          </ButtonLink>
        }
        aside={
          <nav aria-label="Features on this page" className="rounded-[var(--radius-l)] border border-[var(--rule-on-petrol)] p-6">
            <p className="text-[0.875rem] font-[650] text-[var(--on-petrol-2)]">On this page</p>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {featureDetails.map((f) => (
                <li key={f.key}>
                  <Link href={`#${f.key}`} className="inline-flex min-h-11 items-center font-[620] underline-offset-4 hover:underline">
                    {f.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="wrap">
        {featureDetails.map((f, i) => {
          const Visual = visuals[f.key];
          return (
            <section
              key={f.key}
              id={f.key}
              aria-labelledby={`${f.key}-heading`}
              className="grid scroll-mt-24 grid-cols-1 gap-10 border-b border-[var(--rule)] py-16 last:border-b-0 md:py-24 lg:grid-cols-2 lg:gap-20"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <h2 id={`${f.key}-heading`} className="h2">
                  {f.title}
                </h2>
                <p className="lead mt-5 max-w-[48ch] text-[var(--ink-2)]">{f.summary}</p>
                <ul className="mt-8 grid gap-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 flex-none rounded-full bg-[var(--signal)]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {f.limits ? (
                  <p className="mt-8 max-w-[52ch] border-l-2 border-[var(--rule-strong)] pl-4 text-[0.9688rem] text-[var(--ink-2)]">
                    <strong className="font-[650] text-[var(--ink)]">Worth knowing: </strong>
                    {f.limits}
                  </p>
                ) : null}
              </div>
              <div
                className={
                  f.key === "summaries"
                    ? "self-center sm:px-8"
                    : "self-center rounded-[var(--radius-l)] bg-[var(--paper-2)] p-5 sm:p-8"
                }
              >
                <Visual />
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand heading="See it working on your own calls." body="Add your business details, set your rules and test it by ringing it yourself." />
    </>
  );
}
