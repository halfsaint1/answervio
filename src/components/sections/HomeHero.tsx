import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";
import { heroSequence, homeHero } from "@/content/home";
import { photos } from "@/content/photos";

export function HomeHero() {
  const photo = photos.heroPlumber;
  return (
    <section className="on-petrol relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="wrap grid items-center gap-12 pt-12 pb-16 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-20 lg:pb-24">
        <div>
          <h1 id="hero-heading" className="display max-w-[11ch]">
            {homeHero.headline}
          </h1>
          <p className="lead mt-7 max-w-[34rem] text-[var(--on-petrol-2)]">{homeHero.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              Get started
            </ButtonLink>
            <ButtonLink href="/how-it-works" variant="outline">
              See how it works
            </ButtonLink>
          </div>
          <ul className="mt-9 grid gap-2.5 text-[0.9688rem]">
            {homeHero.reassurances.map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--signal)]" strokeWidth={3} />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative sm:pb-16 lg:pb-0">
          <div className="photo aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw"
              className="object-[50%_35%]"
            />
          </div>

          <figure className="enter relative mx-3 -mt-14 mb-0 sm:absolute sm:right-auto sm:-bottom-2 sm:left-[-1rem] sm:m-0 sm:w-[22rem] lg:bottom-[-2.5rem] lg:left-[-1.25rem] xl:left-[-3.5rem]" style={{ ["--d" as string]: "250ms" }}>
            <div className="docket">
              <div className="docket-head">
                <p className="docket-title">Call to booking</p>
                <span className="text-[0.75rem] font-[600] text-[var(--ink-3)]">Illustrative</span>
              </div>
              <ol className="seq m-0 list-none p-0">
                {heroSequence.map((s, i) => (
                  <li key={s.label} data-last={i === heroSequence.length - 1}>
                    <span className="dot" aria-hidden="true" />
                    <span>
                      <span className="block text-[0.8125rem] text-[var(--ink-3)]">{s.label}</span>
                      <span className="block font-[620] [font-variation-settings:'wdth'_88]">{s.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="sr-only">An illustrative example of a call becoming a booking. Not a real customer.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
