import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { QaList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { comparisonBySlug, comparisons } from "@/content/comparisons";
import { APP_LINKS, SITE_URL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = comparisonBySlug(slug);
  if (!page) return {};
  return pageMetadata({ path: `/compare/${page.slug}`, title: page.title, description: page.description });
}

export default async function ComparePage({ params }: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  const page = comparisonBySlug(slug);
  if (!page) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
      { "@type": "ListItem", position: 3, name: page.shortTitle, item: `${SITE_URL}/compare/${page.slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const others = comparisons.filter((c) => c.slug !== page.slug);

  return (
    <>
      <PageHero
        title={page.title}
        intro={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
        crumbCurrent={page.shortTitle}
        actions={
          <>
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              Start free trial
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline">
              See UK pricing
            </ButtonLink>
          </>
        }
      />

      <section className="section-tight" aria-labelledby="comparison-table-heading">
        <div className="wrap">
          <h2 id="comparison-table-heading" className="h2">
            Side-by-side comparison
          </h2>
          <div className="mt-8 overflow-x-auto rounded-[var(--r-m)] border border-[var(--line)] bg-[var(--bg)]">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9688rem]">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--mist)]">
                  <th scope="col" className="w-[24%] px-5 py-4 font-[620] text-[var(--ink)]">
                    What matters
                  </th>
                  <th scope="col" className="w-[38%] px-5 py-4 font-[640] text-[var(--ink)]">
                    Answervio
                  </th>
                  <th scope="col" className="w-[38%] px-5 py-4 font-[620] text-[var(--ink-2)]">
                    {page.alternativeLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.rows.map((row) => (
                  <tr key={row.aspect} className="border-b border-[var(--line)] last:border-b-0">
                    <th scope="row" className="px-5 py-4 align-top font-[600] text-[var(--ink)]">
                      {row.aspect}
                    </th>
                    <td className="bg-[var(--sand)] px-5 py-4 align-top leading-relaxed text-[var(--ink)]">
                      {row.answervio}
                    </td>
                    <td className="px-5 py-4 align-top leading-relaxed text-[var(--ink-2)]">
                      {row.alternative}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-tight bg-mist" aria-labelledby="fit-heading">
        <div className="wrap">
          <h2 id="fit-heading" className="h2">
            Which option fits your business?
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card p-6 sm:p-8">
              <h3 className="h3">When Answervio is the better fit</h3>
              <ul className="mt-5 grid gap-3.5">
                {page.whenAnswervioFits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[var(--ink-2)]">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--brand-tint)] text-[var(--brand-ink)]"
                    >
                      <Check size={13} strokeWidth={2.6} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8">
              <h3 className="h3">When {page.alternativeLabel.toLowerCase()} still makes sense</h3>
              <ul className="mt-5 grid gap-3.5">
                {page.whenAlternativeFits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[var(--ink-2)]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--ink-3)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="compare-faq-heading">
        <div className="wrap mx-auto max-w-[52rem]">
          <h2 id="compare-faq-heading" className="h2">
            Common questions
          </h2>
          <div className="mt-8">
            <QaList items={page.faqs} />
          </div>
          {others.length > 0 ? (
            <p className="mt-8 text-[0.9688rem] text-[var(--ink-2)]">
              Also compare:{" "}
              {others.map((other, idx) => (
                <span key={other.slug}>
                  {idx > 0 ? " · " : null}
                  <Link href={`/compare/${other.slug}`} className="text-link">
                    {other.shortTitle}
                  </Link>
                </span>
              ))}
              {" · "}
              <Link href="/resources" className="text-link">
                All UK guides
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
