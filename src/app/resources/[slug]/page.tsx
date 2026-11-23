import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { articleBySlug, publishedArticles } from "@/content/resources";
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

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <PageHero title={article.title} intro={article.description} crumbs={[{ label: "Resources", href: "/resources" }]} crumbCurrent="Guide" />
      <article className="wrap section-tight">
        <div className="prose-legal mx-auto max-w-[68ch]">
          {article.published ? <p className="text-[0.9375rem]">Published {article.published}</p> : null}
          {article.body.map((block, i) => (
            <div key={i}>
              {block.heading ? <h2>{block.heading}</h2> : null}
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </article>
      <CtaBand />
    </>
  );
}
