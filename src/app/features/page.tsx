import Link from "next/link";
import { Check, Clock, FileText, Globe, MapPin } from "lucide-react";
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
    { Icon: Globe, k: "Website", v: "yourbusiness.co.uk" },
    { Icon: FileText, k: "Price list", v: "prices-2026.pdf" },
    { Icon: MapPin, k: "Areas covered", v: "Truro, Falmouth, St Austell" },
    { Icon: Clock, k: "Hours", v: "Mon–Fri, 8 am – 6 pm" },
  ];
  return (
    <div aria-hidden="true" className="float-card overflow-hidden text-[0.9375rem]">
      <div className="flex items-center justify-between gap-3 border-b border-[#edf2ee] px-4 py-3">
        <span className="text-[0.875rem] font-[630] text-[var(--ink)]">Business knowledge</span>
        <span className="text-[0.75rem] text-[var(--ink-3)]">Your files</span>
      </div>
      <ul className="grid gap-2 p-3">
        {items.map(({ Icon, k, v }) => (
          <li key={k} className="flex items-center gap-3 rounded-[8px] bg-[#f4f6f3] px-3 py-2.5">
            <Icon className="h-4 w-4 flex-none text-[var(--ink-3)]" />
            <span className="flex-none text-[var(--ink-3)]">{k}</span>
            <span className="ml-auto min-w-0 truncate font-[600] text-[var(--ink)]">{v}</span>
          </li>
        ))}
      </ul>
    </div>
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
        title="What it does on a call."
        intro="Six jobs on the phone, and the limit of each one. Hours, bookings, the job notes, and which calls still ring your mobile."
        actions={
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            Start free trial
          </ButtonLink>
        }
        aside={
          <nav aria-label="Features on this page" className="rounded-[1rem] bg-[#f4f3ee] p-5 sm:p-6">
            <p className="text-[0.875rem] font-[600] text-[var(--ink-3)]">On this page</p>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {featureDetails.map((f) => (
                <li key={f.key}>
                  <Link
                    href={`#${f.key}`}
                    className="flex min-h-11 items-center rounded-[0.55rem] px-2.5 py-2 text-[0.9375rem] leading-snug font-[550] text-[var(--ink)] no-underline transition-colors hover:bg-white"
                  >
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
              className="grid scroll-mt-24 grid-cols-1 items-center gap-10 border-b border-[var(--line)] py-14 last:border-b-0 md:py-20 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <h2 id={`${f.key}-heading`} className="h2">
                  {f.title}
                </h2>
                <p className="lead mt-4 max-w-[48ch]">{f.summary}</p>
                <ul className="mt-6 grid gap-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[var(--ink-2)]">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--brand)]" strokeWidth={2.5} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {f.limits ? (
                  <p className="mt-6 max-w-[54ch] border-l-2 border-[var(--line-strong)] pl-4 text-[0.9375rem] text-[var(--ink-2)]">
                    <strong className="font-[600] text-[var(--ink)]">Worth knowing: </strong>
                    {f.limits}
                  </p>
                ) : null}
              </div>
              <div className="stage grid min-h-[300px] place-items-center p-6 sm:min-h-[360px] sm:p-10">
                <div className="w-full max-w-[420px]">
                  <Visual />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand heading="Ring it yourself before you forward the line." body="Add your hours and prices, set the rules, and test it with a call from your mobile." />
    </>
  );
}
