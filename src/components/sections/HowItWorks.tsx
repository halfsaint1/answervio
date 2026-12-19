import Link from "next/link";
import { CalendarDays, Check, Clock3, Globe2, Phone, PhoneForwarded, Search } from "lucide-react";

function StepVisual({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mt-6 overflow-hidden rounded-[12px] border border-[#e7ebf2] bg-[linear-gradient(180deg,#ffffff_0%,#f8f9fc_100%)] p-4 shadow-[0_1px_1px_rgb(18_26_44_/_0.03),0_12px_32px_-18px_rgb(18_26_44_/_0.28)] sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_255_255_/_0.9),transparent)]"
      />
      {children}
    </div>
  );
}

const steps = [
  {
    n: "01",
    Icon: Globe2,
    title: "Type your business name",
    body: "We find your business and learn your services, hours and areas. Not listed? Use your website instead.",
    visual: (
      <StepVisual>
        <div className="rounded-[8px] border border-[#e7ebf2] bg-[#ffffff] px-3.5 py-3 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.8)]">
          <div className="flex items-center gap-2.5">
            <Search aria-hidden="true" className="size-4 text-[#8b93a7]" strokeWidth={2} />
            <span className="text-[0.96875rem] font-[600] tracking-[-0.01em] text-[#121a2c]">Harris Heating</span>
            <span className="ml-auto text-[0.8125rem] text-[#8b93a7]">Bristol</span>
          </div>
        </div>
        <div className="mt-3 flex items-start gap-3 rounded-[8px] border border-[#e7ebf2] bg-[#ffffff] p-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eef1ff] text-[var(--brand)]">
            <Globe2 className="size-4" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.9375rem] font-[650] text-[#121a2c]">Harris Heating, Bristol</p>
            <p className="mt-0.5 text-[0.8125rem] text-[#8b93a7]">Boilers · servicing · emergency call-outs</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {["Services", "Opening hours", "Areas covered"].map((label) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf3] px-2 py-0.5 text-[0.6875rem] font-[650] tracking-[0.01em] text-[#039855]"
                >
                  <Check className="size-3" strokeWidth={3} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </StepVisual>
    ),
  },
  {
    n: "02",
    Icon: Phone,
    title: "Choose how to answer",
    body: "Tell Answervio how you greet customers and which calls you’d like put through.",
    visual: (
      <StepVisual>
        <Link href="/how-it-works" className="text-link">See how to set your preferences</Link>
      </StepVisual>
    ),
  },
  {
    n: "03",
    Icon: PhoneForwarded,
    title: "Forward your calls",
    body: "Keep your number. Answervio only picks up when you can't.",
    visual: (
      <StepVisual>
        <div className="rounded-[10px] border border-[#e7ebf2] bg-[#ffffff] p-3.5 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.9)]">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#eef1ff] text-[var(--brand)]">
              <Clock3 className="size-[18px]" strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.8125rem] font-[500] text-[#8b93a7]">When I can&rsquo;t answer</p>
              <p className="mt-0.5 text-[0.96875rem] font-[650] tracking-[-0.01em] text-[#121a2c]">Send calls to Answervio</p>
            </div>
            <span
              aria-hidden="true"
              className="relative h-7 w-[48px] shrink-0 rounded-full bg-[var(--brand)] shadow-[inset_0_1px_2px_rgb(18_26_44_/_0.18)]"
            >
              <span className="absolute top-[3px] right-[3px] size-[22px] rounded-full bg-[#ffffff] shadow-[0_1px_3px_rgb(18_26_44_/_0.28)]" />
            </span>
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[0.8125rem] font-[650] text-[#039855]">
          <span className="grid size-4 place-items-center rounded-full bg-[#ecfdf3]">
            <Check className="size-2.5" strokeWidth={3.5} />
          </span>
          Your number stays the same
        </p>
      </StepVisual>
    ),
  },
  {
    n: "04",
    Icon: CalendarDays,
    title: "Win the job",
    body: "Answervio books the job or takes the details, then sends you a summary in seconds.",
    visual: (
      <StepVisual>
        <div className="rounded-[10px] border border-[#e7ebf2] bg-[#ffffff] p-4 shadow-[0_10px_28px_-18px_rgb(18_26_44_/_0.35)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[1rem] font-[650] tracking-[-0.015em] text-[#121a2c]">Sarah Jones</p>
              <p className="mt-1 text-[0.875rem] text-[#5b6578]">Leaking radiator · Hitchin</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[0.6875rem] font-[700] tracking-[0.02em] text-[#039855] uppercase">
              <Check className="size-3" strokeWidth={3} />
              Booked
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-[#e7ebf2] pt-3 text-[0.875rem] text-[#5b6578]">
            <CalendarDays aria-hidden="true" className="size-4 text-[var(--brand)]" strokeWidth={2} />
            Tomorrow · 10:00
          </div>
        </div>
      </StepVisual>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden border-t border-[#eef1f6] bg-[#f6f7fa] py-20 md:py-24" aria-labelledby="how-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(59_89_245_/_0.06),transparent_55%)]"
      />
      <div className="wrap relative">
        <div className="mx-auto max-w-[38rem] text-center">
          <p className="text-[0.75rem] font-[650] tracking-[0.14em] text-[var(--brand-ink)] uppercase">Setup</p>
          <h2
            id="how-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,1.4rem+1.8vw,2.5rem)] font-[500] tracking-[-0.025em] text-[#121a2c]"
          >
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-[34ch] text-[1.0625rem] leading-relaxed text-[#5b6578]">
            Live in minutes. No tech skills needed.
          </p>
        </div>

        <ol className="mt-14 grid list-none gap-5 p-0 sm:grid-cols-2 sm:gap-6 lg:gap-7">
          {steps.map((step) => (
            <li
              key={step.n}
              className="group min-w-0 rounded-[16px] border border-[#e4e8f0] bg-white p-6 shadow-[0_1px_2px_rgb(18_26_44_/_0.03),0_18px_40px_-28px_rgb(18_26_44_/_0.22)] sm:p-7 lg:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-[#eef1ff] text-[var(--brand)] ring-1 ring-[var(--brand)]/10">
                  <step.Icon aria-hidden="true" className="size-[18px]" strokeWidth={2} />
                </span>
                <span className="font-[family-name:var(--font-display)] text-[0.8125rem] font-[600] tracking-[0.12em] text-[#8b93a7] uppercase">
                  Step {step.n}
                </span>
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(1.25rem,1.1rem+0.55vw,1.45rem)] font-[500] tracking-[-0.02em] text-[#121a2c]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[40ch] text-[0.96875rem] leading-relaxed text-[#5b6578]">{step.body}</p>
              {step.visual}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
