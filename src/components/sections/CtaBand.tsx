import { CalendarDays, Check, PhoneIncoming } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";

type CtaBandProps = {
  heading?: string;
  body?: string;
  primaryLabel?: string;
};

export function CtaBand({
  heading = "Keep your hands on the job. We'll help with the calls.",
  body = "Set up Answervio with your own business details, choose when it answers and decide which calls come straight to you.",
  primaryLabel = "Get started with Answervio",
}: CtaBandProps) {
  return (
    <section className="stage rounded-none border-t border-[var(--line)]" aria-labelledby="cta-heading">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1320px] xl:block">
        <div className="float-card absolute top-[22%] left-6 flex -rotate-3 items-center gap-3 px-4 py-3 text-[0.875rem]">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--mist-2)]">
            <PhoneIncoming className="h-4 w-4" />
          </span>
          <span>
            <span className="block font-[600]">Call answered</span>
            <span className="block text-[var(--ink-3)]">In your business&rsquo;s name</span>
          </span>
        </div>
        <div className="float-card absolute right-6 bottom-[22%] flex rotate-2 items-center gap-3 px-4 py-3 text-[0.875rem]">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--brand-tint)] text-[var(--brand-ink)]">
            <CalendarDays className="h-4 w-4" />
          </span>
          <span>
            <span className="block font-[600]">Visit booked</span>
            <span className="block text-[var(--ink-3)]">Into a free slot</span>
          </span>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--brand)] text-white">
            <Check className="h-3 w-3" strokeWidth={3.5} />
          </span>
        </div>
      </div>
      <div className="wrap relative py-20 text-center md:py-28">
        <h2 id="cta-heading" className="h2 mx-auto max-w-[20ch]">
          {heading}
        </h2>
        <p className="lead mx-auto mt-5 max-w-[46ch]">{body}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            {primaryLabel}
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Ask us a question
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
