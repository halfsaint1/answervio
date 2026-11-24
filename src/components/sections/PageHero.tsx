import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
  /** Small eyebrow above the title. */
  eyebrow?: string;
  /** Illustrative card floated over the photo. Decorative; hidden from assistive tech. */
  photoCard?: ReactNode;
};

export function PageHero({ title, intro, actions, photo, crumbs, aside, crumbCurrent, eyebrow, photoCard }: PageHeroProps) {
  const side = photo || aside;
  const centred = !side;
  return (
    <section
      className="border-b border-[var(--line)] bg-[linear-gradient(to_bottom,#fff_0%,#fff_45%,var(--mist)_100%)]"
      aria-labelledby="page-heading"
    >
      <div
        className={`wrap grid gap-10 pt-10 pb-14 md:pt-16 md:pb-20 ${
          side ? "items-center lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14" : "justify-items-center text-center"
        }`}
      >
        <div className={centred ? "grid justify-items-center" : ""}>
          {crumbs ? (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-[0.875rem] text-[var(--ink-3)]">
                {crumbs.map((c) => (
                  <li key={c.href} className="flex items-center gap-1.5">
                    <Link href={c.href} className="rounded-full px-1 underline-offset-4 hover:text-[var(--ink)] hover:underline">
                      {c.label}
                    </Link>
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </li>
                ))}
                <li aria-current="page" className="font-[500] text-[var(--ink)]">
                  {crumbCurrent ?? title}
                </li>
              </ol>
            </nav>
          ) : null}
          {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
          <h1 id="page-heading" className={`page-title ${centred ? "max-w-[20ch]" : "max-w-[18ch]"}`}>
            {title}
          </h1>
          {intro ? <div className={`lead mt-6 ${centred ? "max-w-[44rem]" : "max-w-[40rem]"}`}>{intro}</div> : null}
          {actions ? (
            <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${centred ? "justify-center" : ""}`}>{actions}</div>
          ) : null}
        </div>
        {photo ? (
          <div className="stage border border-[var(--line)] p-2.5 sm:p-3">
            <div className="photo aspect-[5/4] rounded-[calc(var(--r-l)-6px)] lg:aspect-[4/3]">
              <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1200px) 540px, (min-width: 1024px) 44vw, 100vw" />
            </div>
            {photoCard ? (
              <div aria-hidden="true" className="enter absolute right-5 bottom-5 left-5 sm:right-auto sm:max-w-[20rem]" style={{ ["--d" as string]: "200ms" }}>
                {photoCard}
              </div>
            ) : null}
          </div>
        ) : (
          aside ?? null
        )}
      </div>
    </section>
  );
}
