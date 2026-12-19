import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleBySlug, publishedArticles } from "@/content/resources";
import { comparisons } from "@/content/comparisons";
import { SITE_URL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  return pageMetadata({ path: `/resources/${article.slug}`, title: article.title, description: article.description });
}

const displayDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage: "en-GB",
    mainEntityOfPage: `${SITE_URL}/resources/${article.slug}`,
    ...(article.published ? { datePublished: article.published, dateModified: article.published } : {}),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_URL}/resources/${article.slug}` },
    ],
  };

  const moreGuides = publishedArticles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <PageHero
        title={article.title}
        intro={article.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
        crumbCurrent="Guide"
      />
      <article className="wrap section-tight">
        <div className="prose-legal mx-auto max-w-[68ch]">
          {article.published ? (
            <p className="text-[0.9375rem] text-[var(--ink-3)]">
              Updated{" "}
              <time dateTime={article.published}>{displayDate.format(new Date(article.published))}</time>
            </p>
          ) : null}
          {article.body.map((block, i) => (
            <div key={i}>
              {block.heading ? <h2>{block.heading}</h2> : null}
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {block.bullets ? (
                <ul>
                  {block.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {block.table ? (
                <div className="my-6 overflow-x-auto rounded-[var(--r-s)] border border-[var(--line)] bg-[var(--bg)]">
                  <table className="w-full min-w-[28rem] border-collapse text-left text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-[var(--line)] bg-[var(--mist)]">
                        {block.table.headers.map((header) => (
                          <th key={header} scope="col" className="px-4 py-3 font-[620] text-[var(--ink)]">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-[var(--line)] last:border-b-0">
                          {row.map((cell, cellIdx) =>
                            cellIdx === 0 ? (
                              <th key={cell} scope="row" className="px-4 py-3 font-[600] text-[var(--ink)]">
                                {cell}
                              </th>
                            ) : (
                              <td key={cell} className="px-4 py-3 text-[var(--ink-2)] tabular-nums">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          ))}

          <div className="mt-12 border-t border-[var(--line)] pt-8">
            <h2 className="mt-0!">Related reading</h2>
            <ul>
              {moreGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/resources/${guide.slug}`}>{guide.title}</Link>
                </li>
              ))}
              {comparisons.map((item) => (
                <li key={item.slug}>
                  <Link href={`/compare/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/pricing">Answervio UK monthly plans and free trial</Link>
              </li>
            </ul>
          </div>
        </div>
      </article>
      <CtaBand />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
