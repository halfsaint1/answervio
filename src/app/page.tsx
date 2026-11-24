import Image from "next/image";
import {
  ArrowRight,
  AudioLines,
  BookOpenText,
  CalendarCheck,
  CalendarDays,
  Car,
  HardHat,
  Mail,
  MessageSquareText,
  Moon,
  PhoneForwarded,
  SlidersHorizontal,
  Webhook,
  Wrench,
  Zap,
} from "lucide-react";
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

const momentIcons = [Wrench, Car, HardHat, Moon];
const controlIcons = [MessageSquareText, BookOpenText, PhoneForwarded, CalendarCheck, AudioLines, SlidersHorizontal];

export default function HomePage() {
  const problemPhoto = photos.siteBreakPhone;
  const controlPhoto = photos.checkingPhone;

  return (
    <>
      <HomeHero />

      <section className="border-b border-[var(--line)] py-10 md:py-12" aria-labelledby="integrations-heading">
        <div className="wrap">
          <h2 id="integrations-heading" className="text-center text-[0.9375rem] font-[500] text-[var(--ink-2)]">
            Works with the tools you already use
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-8 md:gap-x-11">
            {integrations.map((i) => {
              const Icon = integrationIcon(i.role);
              return (
                <li key={i.name} className="flex items-start gap-2.5 sm:items-center">
                  <Icon aria-hidden="true" className="h-5 w-5 flex-none text-[var(--ink-3)]" strokeWidth={2} />
                  <span className="leading-tight">
                    <span className="block text-[1.0625rem] font-[600] tracking-[-0.015em]">{i.name}</span>
                    <span className="block text-[0.8125rem] text-[var(--ink-3)]">{i.role}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="problem-heading">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">The problem</p>
            <h2 id="problem-heading" className="h2 max-w-[20ch]">
              {problem.heading}
            </h2>
          </div>
          <dl className="m-0 mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problem.moments.map((m, i) => {
              const Icon = momentIcons[i] ?? Wrench;
              return (
                <div key={m.when} className="card-mist p-6">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon strokeWidth={2} />
                  </span>
                  <dt className="h4 mt-5">{m.when}</dt>
                  <dd className="body-muted m-0 mt-2 text-[0.96875rem]">{m.text}</dd>
                </div>
              );
            })}
          </dl>

          <div className="card mt-5 grid overflow-hidden md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="photo aspect-[16/10] rounded-none md:aspect-auto md:min-h-[320px]">
              <Image src={problemPhoto.src} alt={problemPhoto.alt} fill sizes="(min-width: 1200px) 520px, (min-width: 768px) 44vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center bg-[var(--sand)] p-6 sm:p-10 lg:p-12">
              <p className="eyebrow">With Answervio</p>
              <p className="mt-4 max-w-[24ch] text-[clamp(1.45rem,1.2rem+1vw,2rem)] leading-[1.2] font-[600] tracking-[-0.025em]">{problem.turn}</p>
              <p className="body-muted mt-4 max-w-[52ch]">{problem.turnBody}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-mist">
        <HomeFeatures />
      </div>

      <section className="on-night section" aria-labelledby="demo-heading" id="example-call">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Example call</p>
            <h2 id="demo-heading" className="h2 max-w-[18ch]">
              One call, start to finish.
            </h2>
            <p className="lead">Play the call or step through it line by line. The job sheet fills in as the details are given.</p>
          </div>
          <div className="mt-12 lg:mt-14">
            <CallDemo call={demoCall} revealMap={demoRevealMap} title="Example call: boiler repair" />
          </div>
        </div>
      </section>

      <BeforeAfter />

      <section className="section" aria-labelledby="trades-heading">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Solutions</p>
              <h2 id="trades-heading" className="h2 mt-3 max-w-[18ch]">
                Built for the way your trade works.
              </h2>
            </div>
            <TextLink href="/solutions">
              All solutions <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </TextLink>
          </div>
          <div className="mt-10">
            <TradeIndex />
          </div>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="steps-heading">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 id="steps-heading" className="h2 mt-3 max-w-[18ch]">
                Up and running in four steps.
              </h2>
            </div>
            <TextLink href="/how-it-works">
              How it works in detail <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </TextLink>
          </div>
          <div className="mt-10">
            <Steps />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="control-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="eyebrow">Control</p>
            <h2 id="control-heading" className="h2 mt-3 max-w-[14ch]">
              You&rsquo;re always in control.
            </h2>
            <p className="lead mt-5 max-w-[40ch]">
              Answervio works from your rules. Change them from the dashboard whenever your business changes.
            </p>
            <div className="stage mt-10 max-w-[420px] border border-[var(--line)] p-2.5 max-lg:hidden">
              <div className="photo aspect-[4/3] rounded-[calc(var(--r-l)-6px)]">
                <Image src={controlPhoto.src} alt={controlPhoto.alt} fill sizes="400px" />
              </div>
            </div>
          </div>
          <dl className="grid-bordered m-0 content-start self-start sm:grid-cols-2">
            {controlPoints.map((c, i) => {
              const Icon = controlIcons[i] ?? SlidersHorizontal;
              return (
                <div key={c.title} className="p-6 lg:p-7">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon strokeWidth={2} />
                  </span>
                  <dt className="h4 mt-5">{c.title}</dt>
                  <dd className="body-muted m-0 mt-2 text-[0.96875rem]">{c.body}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="faq-heading">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="h2">
              Questions, answered.
            </h2>
            <p className="body-muted">
              Something else on your mind? See <TextLink href="/faq">all questions</TextLink> or{" "}
              <TextLink href="/contact">get in touch</TextLink>.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-[52rem]">
            <FaqList items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
