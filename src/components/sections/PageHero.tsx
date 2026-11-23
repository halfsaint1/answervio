import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/types";

type Crumb = { label: string; href: string };

type PageHeroProps = {
  title: string;
  intro?: ReactNode;
  actions?: ReactNode;
  photo?: Photo;
  crumbs?: Crumb[];
  aside?: ReactNode;
  /** Short label for the current page in the breadcrumb. */
  crumbCurrent?: string;
};

export function PageHero({ title, intro, actions, photo, crumbs, aside, crumbCurrent }: PageHeroProps) {
  const side = photo || aside;
  return (
    <section className="on-petrol" aria-labelledby="page-heading">
      <div
        className={`wrap grid gap-10 pt-10 pb-14 md:pt-14 md:pb-20 ${
          side ? "items-center lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14" : ""
        }`}
      >
        <div>
          {crumbs ? (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-[0.875rem] text-[var(--on-petrol-2)]">
                {crumbs.map((c) => (
                  <li key={c.href} className="flex items-center gap-2">
                    <Link href={c.href} className="underline-offset-4 hover:underline">
                      {c.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                ))}
                <li aria-current="page" className="text-[var(--on-petrol)]">
                  {crumbCurrent ?? title}
                </li>
              </ol>
            </nav>
          ) : null}
          <h1
            id="page-heading"
            className="max-w-[16ch] text-[clamp(2.4rem,1.5rem+3.8vw,4.5rem)] leading-[0.98] font-[760] tracking-[-0.02em] [font-variation-settings:'wdth'_74]"
          >
            {title}
          </h1>
          {intro ? <div className="lead mt-6 max-w-[40rem] text-[var(--on-petrol-2)]">{intro}</div> : null}
          {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
        </div>
        {photo ? (
          <div className="photo aspect-[5/4] lg:aspect-[4/3]">
            <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1280px) 580px, (min-width: 1024px) 45vw, 100vw" />
          </div>
        ) : (
          aside ?? null
        )}
      </div>
    </section>
  );
}
