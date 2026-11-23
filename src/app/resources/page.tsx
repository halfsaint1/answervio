import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { TextLink } from "@/components/ui/ButtonLink";
import { publishedArticles, setupChecklist } from "@/content/resources";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/resources",
  title: "Resources: setting up AI call answering",
  description:
    "A practical checklist for setting up Answervio: your services, areas, prices, urgent-call rules, calendar and testing before you switch it on.",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        title="Useful, not filler."
        intro="Practical guides for getting the most from Answervio. We only publish what we've checked, so this list grows slowly."
      />

      <section id="setup-checklist" className="section scroll-mt-20" aria-labelledby="checklist-heading">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <h2 id="checklist-heading" className="h2 max-w-[14ch]">
              The setup checklist.
            </h2>
            <p className="lead text-[var(--ink-2)] lg:self-end">
              Everything worth deciding before Answervio takes its first call. Print it, or work through it with your dashboard open.
            </p>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {setupChecklist.map((group) => (
              <section key={group.title} aria-labelledby={`cl-${group.title}`} className="border-t-2 border-[var(--ink)] pt-5">
                <h3 id={`cl-${group.title}`} className="h3">
                  {group.title}
                </h3>
                <p className="mt-2 text-[var(--ink-3)]">{group.intro}</p>
                <ul className="mt-5 grid gap-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-1 h-4 w-4 flex-none rounded-[3px] border-[1.5px] border-[var(--ink)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight bg-[var(--paper-2)]" aria-labelledby="guides-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="guides-heading" className="h3">
            Guides
          </h2>
          {publishedArticles.length > 0 ? (
            <ul className="grid gap-0">
              {publishedArticles.map((a) => (
                <li key={a.slug} className="border-t border-[var(--rule-strong)]">
                  <Link href={`/resources/${a.slug}`} className="group flex items-start justify-between gap-6 py-6 no-underline">
                    <span>
                      <span className="h4 block group-hover:underline">{a.title}</span>
                      <span className="mt-1 block text-[var(--ink-2)]">{a.description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 flex-none" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <p className="max-w-[52ch] text-[var(--ink-2)]">
                No guides are published yet. New ones appear here only after they&rsquo;ve been researched and checked, so you won&rsquo;t
                find padding.
              </p>
              <p className="mt-4">
                Got a question you&rsquo;d like answered? <TextLink href="/contact">Tell us</TextLink>, or read the{" "}
                <TextLink href="/faq">FAQ</TextLink>.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
