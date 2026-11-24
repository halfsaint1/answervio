import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ClipboardList } from "lucide-react";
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
  const firstRow = trade.call.sheet.rows[0];

  return (
    <>
      <PageHero
        title={trade.hero.headline}
        intro={trade.hero.intro}
        photo={trade.hero.photo}
        crumbs={[{ label: "Solutions", href: "/solutions" }]}
        crumbCurrent={trade.name}
        photoCard={
          <div className="float-card flex items-center gap-3 p-3">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-[var(--brand-tint)] text-[var(--brand-ink)]">
              <ClipboardList className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="mono block text-[var(--ink-3)]">Illustrative {firstRow.label.toLowerCase()}</span>
              <span className="mt-0.5 block text-[0.9375rem] font-[600]">{firstRow.value}</span>
            </span>
            <span className="chip chip-booked">{trade.call.sheet.status}</span>
          </div>
        }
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
          <div className="section-head">
            <p className="eyebrow">For {trade.name.toLowerCase()}</p>
            <h2 id="pains-heading" className="h2 max-w-[22ch]">
              The calls that get in the way of the work.
            </h2>
          </div>
          <dl className="m-0 mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trade.pains.map((p) => (
              <div key={p.title} className="card-mist p-6">
                <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-[var(--brand)]" />
                <dt className="h4 mt-5">{p.title}</dt>
                <dd className="body-muted m-0 mt-2 text-[0.96875rem]">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="example-call" className="on-night section scroll-mt-20" aria-labelledby="call-heading">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Example call</p>
            <h2 id="call-heading" className="h2 max-w-[18ch]">
              A typical call, handled.
            </h2>
            <p className="lead">
              An illustrative script showing how Answervio could handle a call for a {trade.singular}. Not a recording or a real customer.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
            <div className="call-window px-4 py-3 sm:px-6 sm:py-4">
              <Transcript lines={trade.call.lines} />
            </div>
            <div className="lg:pt-10">
              <JobSheet sheet={trade.call.sheet} />
              {trade.call.aside ? <p className="mt-4 text-[0.9375rem] text-[var(--on-night-2)]">{trade.call.aside}</p> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="features-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Benefits</p>
            <h2 id="features-heading" className="h2 mt-3 max-w-[14ch]">
              What helps most.
            </h2>
            <ul className="mt-8 grid gap-3">
              {trade.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--brand)] text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid content-start gap-4">
            {trade.features.map((f) => (
              <li key={f.key} className="card p-6 sm:p-7">
                <h3 className="h3">{f.title}</h3>
                <p className="body-muted mt-3 max-w-[60ch]">{f.body}</p>
                <Link href={`/features#${f.key}`} className="text-link mt-4 inline-flex items-center gap-1.5 text-[0.9375rem]">
                  How this works <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">: {f.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-mist" aria-labelledby="setup-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Setup</p>
            <h2 id="setup-heading" className="h3 mt-3 max-w-[20ch]">
              Setting it up for {trade.name.toLowerCase()}
            </h2>
            <p className="body-muted mt-3 max-w-[40ch]">The settings worth getting right on day one. You can change any of them later.</p>
          </div>
          <ul className="grid-bordered m-0 list-none p-0">
            {trade.setup.map((s) => (
              <li key={s} className="flex gap-4 px-5 py-4">
                <span aria-hidden="true" className="mt-1 h-4 w-4 flex-none rounded-[5px] border-[1.5px] border-[var(--line-strong)]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="trade-faq-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="trade-faq-heading" className="h2 mt-3 max-w-[14ch]">
              Questions from {trade.name.toLowerCase()}.
            </h2>
            <p className="body-muted mt-5 max-w-[34ch]">
              More in the <Link href="/faq" className="text-link">full FAQ</Link>.
            </p>
          </div>
          <QaList items={trade.faqs} />
        </div>
      </section>

      <section className="section-tight border-t border-[var(--line)]" aria-labelledby="other-trades-heading">
        <div className="wrap">
          <h2 id="other-trades-heading" className="h4">
            Other trades
          </h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/solutions/${t.slug}`}
                  className="group flex items-center gap-3 rounded-full border border-[var(--line)] bg-white py-1.5 pr-4 pl-1.5 font-[500] no-underline transition-colors hover:border-[var(--ink-3)]"
                >
                  <span className="photo h-9 w-9 rounded-full">
                    <Image src={t.hero.photo.src} alt="" fill sizes="36px" />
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
