import Image from "next/image";
import { CalendarDays, Check, CircleCheck, MessageSquareText, PhoneIncoming, Send, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS, site } from "@/content/site";
import { demoCall, heroSequence, homeHero } from "@/content/home";
import { photos } from "@/content/photos";

const stageIcons = [PhoneIncoming, MessageSquareText, UserRound, CalendarDays, CircleCheck];

export function HomeHero() {
  const photo = photos.heroPlumber;
  const last = heroSequence.length - 1;
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(to_bottom,#fff_0%,#fff_38%,var(--mist)_100%)]"
      aria-labelledby="hero-heading"
    >
      <div className="wrap pt-12 text-center md:pt-20">
        <p className="pill enter mx-auto">
          <span className="pill-dot" aria-hidden="true">
            <PhoneIncoming className="h-3.5 w-3.5" strokeWidth={2.25} />
          </span>
          {site.tagline}
        </p>
        <h1 id="hero-heading" className="display mx-auto mt-6 max-w-[15ch]">
          {homeHero.headline}
        </h1>
        <p className="lead mx-auto mt-6 max-w-[40rem]">{homeHero.intro}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            Get started
          </ButtonLink>
          <ButtonLink href="/how-it-works" variant="outline">
            See how it works
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-7 flex w-fit max-w-full flex-col items-start gap-x-6 gap-y-2 text-left text-[0.9375rem] text-[var(--ink-2)] sm:w-auto sm:max-w-[56rem] sm:flex-row sm:flex-wrap sm:justify-center">
          {homeHero.reassurances.map((r) => (
            <li key={r} className="flex items-center gap-2">
              <Check aria-hidden="true" className="h-4 w-4 flex-none text-[var(--brand)]" strokeWidth={2.75} />
              {r}
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-12 pb-16 md:mt-16 md:pb-20">
        <figure className="stage m-0 border border-[var(--line)] p-3 sm:p-5 lg:rounded-[var(--r-xl)] lg:p-8">
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
            <div className="relative">
              <div className="photo aspect-[16/11] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[440px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  sizes="(min-width: 1200px) 470px, (min-width: 1024px) 40vw, 100vw"
                  className="object-[50%_35%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="float-card enter absolute top-3 left-3 flex items-center gap-2.5 px-3 py-2 text-left sm:top-4 sm:left-4"
                style={{ ["--d" as string]: "200ms" }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand)] shadow-[0_0_0_4px_var(--brand-tint)]" />
                <span className="text-[0.8125rem] leading-tight">
                  <span className="block font-[600]">Incoming call</span>
                  <span className="block text-[var(--ink-3)]">You&rsquo;re on a job</span>
                </span>
              </div>
              <div
                aria-hidden="true"
                className="float-card enter absolute right-4 bottom-4 left-4 hidden max-w-[19rem] p-3.5 text-left text-[0.875rem] sm:block lg:right-auto lg:-bottom-3 lg:left-6"
                style={{ ["--d" as string]: "380ms" }}
              >
                <span className="mono block text-[var(--ink-3)]">Caller</span>
                <span className="mt-1 block leading-snug">{demoCall.lines[0].text}</span>
              </div>
            </div>

            <div className="float-card enter flex flex-col overflow-hidden rounded-[var(--r-l)] text-left" style={{ ["--d" as string]: "280ms" }}>
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 sm:px-5">
                <span className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="text-[0.875rem] font-[600]">Call to booking</span>
                <span className="chip">Illustrative</span>
              </div>
              <ol className="m-0 grid flex-1 list-none content-center gap-0 p-0">
                {heroSequence.map((s, i) => {
                  const Icon = stageIcons[i] ?? CircleCheck;
                  const done = i === last;
                  return (
                    <li key={s.label} className="flex items-center gap-3.5 border-b border-[var(--line)] px-4 py-3 last:border-b-0 sm:px-5 sm:py-3.5">
                      <span className={`icon-tile ${done ? "icon-tile-brand" : ""}`} aria-hidden="true">
                        <Icon strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.8125rem] text-[var(--ink-3)]">{s.label}</span>
                        <span className="block font-[600] tracking-[-0.01em]">{s.detail}</span>
                      </span>
                      {done ? (
                        <span className="chip chip-booked max-sm:hidden">
                          <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                          Booked
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
              <div className="flex items-center gap-2.5 border-t border-[var(--line)] bg-[var(--mist)] px-4 py-3 text-[0.875rem] text-[var(--ink-2)] sm:px-5">
                <Send aria-hidden="true" className="h-4 w-4 flex-none text-[var(--brand)]" />
                Summary saved to your dashboard
              </div>
            </div>
          </div>
          <figcaption className="sr-only">An illustrative example of a call becoming a booking. Not a real customer.</figcaption>
        </figure>
      </div>
    </section>
  );
}
