import Link from "next/link";
import { BookOpenText, Check, Clock, FileText, Globe, Info, MapPin } from "lucide-react";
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
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
        <span className="flex items-center gap-2.5 text-[0.875rem] font-[600]">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[var(--brand-tint)] text-[var(--brand-ink)]">
            <BookOpenText className="h-4 w-4" />
          </span>
          Business knowledge
        </span>
        <span className="chip">Example</span>
      </div>
      <ul className="grid gap-2 p-3">
        {items.map(({ Icon, k, v }) => (
          <li key={k} className="flex items-center gap-3 rounded-[10px] bg-[var(--mist)] px-3 py-2.5">
            <Icon className="h-4 w-4 flex-none text-[var(--ink-3)]" />
            <span className="flex-none text-[var(--ink-3)]">{k}</span>
            <span className="ml-auto min-w-0 truncate font-[600]">{v}</span>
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
        eyebrow="Features"
        title="Everything it does, in plain English."
        intro="Six things Answervio does on every call, and the limits of each. No hidden extras and no promises it can't keep."
        actions={
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            Get started
          </ButtonLink>
        }
        aside={
          <nav aria-label="Features on this page" className="card p-5 shadow-[var(--shadow-card)] sm:p-6">
            <p className="mono text-[var(--ink-3)]">On this page</p>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {featureDetails.map((f) => (
                <li key={f.key}>
                  <Link
                    href={`#${f.key}`}
                    className="flex min-h-11 items-start gap-2.5 rounded-[var(--r-s)] px-3 py-2.5 leading-snug font-[500] no-underline transition-colors hover:bg-[var(--mist)]"
                  >
                    <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 flex-none rounded-full bg-[var(--brand)]" />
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
              className="grid scroll-mt-24 grid-cols-1 items-center gap-10 border-b border-[var(--line)] py-16 last:border-b-0 md:py-24 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="mono text-[var(--brand-ink)]">
                  {String(i + 1)} of {featureDetails.length}
                </p>
                <h2 id={`${f.key}-heading`} className="h2 mt-3">
                  {f.title}
                </h2>
                <p className="lead mt-5 max-w-[48ch]">{f.summary}</p>
                <ul className="mt-7 grid gap-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--brand-tint)] text-[var(--brand-ink)]">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {f.limits ? (
                  <p className="mt-8 flex max-w-[54ch] gap-3 rounded-[var(--r-m)] bg-[var(--mist)] p-4 text-[0.9688rem] text-[var(--ink-2)]">
                    <Info aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 flex-none text-[var(--ink-3)]" />
                    <span>
                      <strong className="font-[600] text-[var(--ink)]">Worth knowing: </strong>
                      {f.limits}
                    </span>
                  </p>
                ) : null}
              </div>
              <div className="stage grid min-h-[320px] place-items-center border border-[var(--line)] p-5 sm:min-h-[400px] sm:p-12">
                <div className="w-full max-w-[440px]">
                  <Visual />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand heading="See it working on your own calls." body="Add your business details, set your rules and test it by ringing it yourself." />
    </>
  );
}
