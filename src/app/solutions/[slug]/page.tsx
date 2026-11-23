import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { QaList } from "@/components/sections/FaqList";
import { JobSheet } from "@/components/product/JobSheet";
import { Transcript } from "@/components/product/Transcript";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS, SITE_URL } from "@/content/site";
import { tradeBySlug, trades } from "@/content/trades";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return trades.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trade = tradeBySlug(slug);
  if (!trade) return {};
  return pageMetadata({ path: `/solutions/${trade.slug}`, title: trade.seo.title, description: trade.seo.description });
}

export default async function TradePage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const trade = tradeBySlug(slug);
  if (!trade) notFound();

  const others = trades.filter((t) => t.slug !== trade.slug);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Solutions", item: `${SITE_URL}/solutions` },
      { "@type": "ListItem", position: 2, name: trade.name, item: `${SITE_URL}/solutions/${trade.slug}` },
    ],
  };

  return (
    <>
      <PageHero
        title={trade.hero.headline}
        intro={trade.hero.intro}
        photo={trade.hero.photo}
        crumbs={[{ label: "Solutions", href: "/solutions" }]}
        crumbCurrent={trade.name}
        actions={
          <>
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              Get started
            </ButtonLink>
            <ButtonLink href="#example-call" variant="outline">
              See an example call
            </ButtonLink>
          </>
        }
      />

      <section className="section" aria-labelledby="pains-heading">
        <div className="wrap">
          <h2 id="pains-heading" className="h2 max-w-[20ch]">
            The calls that get in the way of the work.
          </h2>
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {trade.pains.map((p) => (
              <div key={p.title} className="border-t border-[var(--rule-strong)] pt-5 pb-8">
                <dt className="h4">{p.title}</dt>
                <dd className="m-0 mt-2 text-[var(--ink-2)]">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="example-call" className="on-petrol section scroll-mt-20" aria-labelledby="call-heading">
        <div className="wrap">
          <h2 id="call-heading" className="h2 max-w-[18ch]">
            A typical call, handled.
          </h2>
          <p className="lead mt-5 max-w-[52ch] text-[var(--on-petrol-2)]">
            An illustrative script showing how Answervio could handle a call for a {trade.singular}. Not a recording or a real customer.
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
            <div className="rounded-[var(--radius-l)] border border-[var(--rule-on-petrol)] bg-[var(--petrol-2)] px-5 sm:px-6">
              <Transcript lines={trade.call.lines} />
            </div>
            <div className="lg:pt-10">
              <JobSheet sheet={trade.call.sheet} />
              {trade.call.aside ? <p className="mt-4 text-[0.9375rem] text-[var(--on-petrol-2)]">{trade.call.aside}</p> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="features-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <div>
            <h2 id="features-heading" className="h2 max-w-[14ch]">
              What helps most.
            </h2>
            <ul className="mt-8 grid gap-3">
              {trade.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--success)]" strokeWidth={3} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid content-start gap-0">
            {trade.features.map((f) => (
              <li key={f.key} className="border-t border-[var(--rule-strong)] py-7 last:border-b">
                <h3 className="h3">{f.title}</h3>
                <p className="mt-3 max-w-[56ch] text-[var(--ink-2)]">{f.body}</p>
                <Link href={`/features#${f.key}`} className="text-link mt-3 inline-flex items-center gap-1.5 text-[0.9375rem]">
                  How this works <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">: {f.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-[var(--paper-2)]" aria-labelledby="setup-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <div>
            <h2 id="setup-heading" className="h3 max-w-[20ch]">
              Setting it up for {trade.name.toLowerCase()}
            </h2>
            <p className="mt-3 max-w-[40ch] text-[var(--ink-2)]">
              The settings worth getting right on day one. You can change any of them later.
            </p>
          </div>
          <ul className="grid gap-3">
            {trade.setup.map((s) => (
              <li key={s} className="flex gap-4 rounded-[var(--radius-m)] border border-[var(--rule)] bg-[var(--sheet)] px-5 py-4">
                <span aria-hidden="true" className="mt-1 h-4 w-4 flex-none rounded-[3px] border-[1.5px] border-[var(--ink)]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="trade-faq-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="trade-faq-heading" className="h2 max-w-[12ch]">
              Questions from {trade.name.toLowerCase()}.
            </h2>
            <p className="mt-5 max-w-[34ch] text-[var(--ink-2)]">
              More in the <Link href="/faq" className="text-link">full FAQ</Link>.
            </p>
          </div>
          <QaList items={trade.faqs} />
        </div>
      </section>

      <section className="section-tight border-t border-[var(--rule)]" aria-labelledby="other-trades-heading">
        <div className="wrap">
          <h2 id="other-trades-heading" className="h4">
            Other trades
          </h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/solutions/${t.slug}`}
                  className="group flex items-center gap-3 rounded-[var(--radius-m)] border border-[var(--rule-strong)] py-1.5 pr-4 pl-1.5 font-[620] no-underline hover:border-[var(--ink)]"
                >
                  <span className="photo h-10 w-10 rounded-[var(--radius-s)]">
                    <Image src={t.hero.photo.src} alt="" fill sizes="40px" />
                  </span>
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading={trade.close.heading} body={trade.close.body} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
