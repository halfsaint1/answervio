import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { publishedArticles, setupChecklist } from "@/content/resources";
import { comparisons } from "@/content/comparisons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/resources",
  title: "Setup checklist: hours, prices and urgent calls",
  description:
    "A practical checklist for setting up Answervio: your services, areas, prices, urgent-call rules, calendar and testing before you switch it on.",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        title="A checklist before you switch it on."
        intro="Hours, prices, the areas you cover, and which calls still ring your mobile."
      />

      <section id="setup-checklist" className="section scroll-mt-20" aria-labelledby="checklist-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="checklist-heading" className="h2 max-w-[18ch]">
              The setup checklist.
            </h2>
            <p className="lead">
              Everything worth deciding before Answervio takes its first call. Print it, or work through it with your dashboard open.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {setupChecklist.map((group, idx) => (
              <section key={group.title} aria-labelledby={`cl-${group.title}`} className="border-t border-[var(--line)] pt-6">
                <h3 id={`cl-${group.title}`} className="h3 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[var(--ink)] text-[0.78rem] font-[600] text-white"
                  >
                    {idx + 1}
                  </span>
                  {group.title}
                </h3>
                <p className="mt-2 text-[0.95rem] text-[var(--ink-3)]">{group.intro}</p>
                <ul className="mt-4 grid gap-2.5 text-[0.96875rem] text-[var(--ink-2)]">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-[var(--brand-ink)]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {publishedArticles.length > 0 ? (
        <section className="section-tight bg-mist" aria-labelledby="guides-heading">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)] lg:gap-16">
            <div>
              <h2 id="guides-heading" className="h2">
                UK trade guides
              </h2>
              <p className="body-muted mt-3 max-w-[34ch]">
                Plain-English guides on UK pricing, mobile call forwarding and writing clear rules.
              </p>
            </div>
            <ul className="grid gap-0">
              {publishedArticles.map((a) => (
                <li key={a.slug} className="border-t border-[var(--line)]">
                  <Link href={`/resources/${a.slug}`} className="group flex items-start justify-between gap-6 py-6 no-underline">
                    <span>
                      <span className="h3 block group-hover:underline">{a.title}</span>
                      <span className="mt-1.5 block text-[var(--ink-2)]">{a.description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-[var(--ink-3)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-tight" aria-labelledby="comparisons-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)] lg:gap-16">
          <div>
            <h2 id="comparisons-heading" className="h2">
              Comparisons
            </h2>
            <p className="body-muted mt-3 max-w-[34ch]">
              How Answervio stacks up against traditional answering services and voicemail.
            </p>
          </div>
          <ul className="grid gap-0">
            {comparisons.map((item) => (
              <li key={item.slug} className="border-t border-[var(--line)]">
                <Link href={`/compare/${item.slug}`} className="group flex items-start justify-between gap-6 py-6 no-underline">
                  <span>
                    <span className="h3 block group-hover:underline">{item.title}</span>
                    <span className="mt-1.5 block text-[var(--ink-2)]">{item.description}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-[var(--ink-3)]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
