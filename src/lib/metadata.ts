import type { Metadata } from "next";

type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Use the title as-is, without the "| Answervio" suffix. */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

export function pageMetadata({ path, title, description, absoluteTitle, noindex }: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | Answervio`,
      description,
      url: path,
      siteName: "Answervio",
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | Answervio`,
      description,
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
