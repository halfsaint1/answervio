import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Mail, MessageSquareText, Webhook, Zap } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeFeatures } from "@/components/sections/HomeFeatures";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { TradeIndex } from "@/components/sections/TradeIndex";
import { Steps } from "@/components/sections/Steps";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { CallDemo } from "@/components/product/CallDemo";
import { TextLink } from "@/components/ui/ButtonLink";
import { controlPoints, demoCall, demoRevealMap, integrations, problem } from "@/content/home";
import { homeFaqs } from "@/content/faq";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/",
  title: "Answervio: AI receptionist for tradespeople",
  absoluteTitle: true,
  description:
    "Answervio answers your business calls while you're on the job. It handles everyday questions, takes down job details and books appointments into your calendar. Built for UK trades.",
});

const integrationIcon = (role: string) => {
  if (role.startsWith("Bookings")) return CalendarDays;
  if (role.startsWith("Notifications")) return role.includes("SMS") ? MessageSquareText : Mail;
  return role.includes("own systems") ? Webhook : Zap;
};

export default function HomePage() {
  const problemPhoto = photos.siteBreakPhone;
  const controlPhoto = photos.checkingPhone;

  return (
    <>
      <HomeHero />

      <section className="section" aria-labelledby="problem-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
          <div>
            <h2 id="problem-heading" className="h2 max-w-[14ch]">
              {problem.heading}
            </h2>
            <div className="photo mt-10 aspect-[4/3] max-lg:hidden">
              <Image src={problemPhoto.src} alt={problemPhoto.alt} fill sizes="(min-width: 1280px) 520px, 40vw" />
            </div>
          </div>
          <div>
            <dl className="m-0 grid sm:grid-cols-2 sm:gap-x-10">
              {problem.moments.map((m) => (
                <div key={m.when} className="border-t border-[var(--rule-strong)] pt-5 pb-8">
                  <dt className="h4">{m.when}</dt>
                  <dd className="m-0 mt-2 text-[var(--ink-2)]">{m.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-[var(--radius-l)] bg-[var(--signal-tint)] p-6 sm:p-8">
              <p className="h3 max-w-[24ch] leading-[1.3]">{problem.turn}</p>
              <p className="mt-4 max-w-[52ch] text-[var(--ink-2)]">{problem.turnBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="on-petrol section" aria-labelledby="demo-heading" id="example-call">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
            <h2 id="demo-heading" className="h2 max-w-[16ch]">
              One call, start to finish.
            </h2>
            <p className="lead text-[var(--on-petrol-2)] lg:self-end">
              Play the call or step through it line by line. The job sheet fills in as the details are given.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <CallDemo call={demoCall} revealMap={demoRevealMap} title="Example call: boiler repair" />
          </div>
        </div>
      </section>

      <HomeFeatures />

      <BeforeAfter />

      <section className="section" aria-labelledby="trades-heading">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="trades-heading" className="h2 max-w-[14ch]">
              Built for the way your trade works.
            </h2>
            <TextLink href="/solutions">
              All solutions <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </TextLink>
          </div>
          <div className="mt-12">
            <TradeIndex />
          </div>
        </div>
      </section>

      <section className="on-petrol section" aria-labelledby="steps-heading">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="steps-heading" className="h2 max-w-[16ch]">
              Up and running in four steps.
            </h2>
            <Link href="/how-it-works" className="text-link inline-flex items-center gap-1.5">
              How it works in detail <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-14">
            <Steps tone="petrol" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="control-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <h2 id="control-heading" className="h2 max-w-[12ch]">
              You&rsquo;re always in control.
            </h2>
            <p className="lead mt-5 max-w-[40ch] text-[var(--ink-2)]">
              Answervio works from your rules. Change them from the dashboard whenever your business changes.
            </p>
            <div className="photo mt-10 aspect-[3/4] max-w-[420px] max-lg:hidden">
              <Image src={controlPhoto.src} alt={controlPhoto.alt} fill sizes="420px" />
            </div>
          </div>
          <dl className="m-0 grid content-start sm:grid-cols-2 sm:gap-x-10">
            {controlPoints.map((c) => (
              <div key={c.title} className="border-t border-[var(--rule-strong)] pt-5 pb-9">
                <dt className="h3">{c.title}</dt>
                <dd className="m-0 mt-3 text-[var(--ink-2)]">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-tight bg-[var(--paper-2)]" aria-labelledby="integrations-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="integrations-heading" className="h3">
              Works with the tools you already use
            </h2>
            <p className="mt-3 max-w-[40ch] text-[var(--ink-2)]">
              Connect a calendar for bookings, get alerts by email or text, and pass call details on with Zapier or webhooks.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {integrations.map((i) => {
              const Icon = integrationIcon(i.role);
              return (
                <li key={i.name} className="flex items-center gap-3.5 rounded-[var(--radius-m)] border border-[var(--rule)] bg-[var(--sheet)] px-4 py-3.5">
                  <Icon aria-hidden="true" className="h-5 w-5 flex-none text-[var(--ink-2)]" strokeWidth={2} />
                  <span>
                    <span className="block font-[650]">{i.name}</span>
                    <span className="block text-[0.875rem] text-[var(--ink-3)]">{i.role}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="faq-heading" className="h2 max-w-[10ch]">
              Questions, answered.
            </h2>
            <p className="mt-5 max-w-[34ch] text-[var(--ink-2)]">
              Something else on your mind? See <TextLink href="/faq">all questions</TextLink> or{" "}
              <TextLink href="/contact">get in touch</TextLink>.
            </p>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
