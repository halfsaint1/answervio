import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";

type CtaBandProps = {
  heading?: string;
  body?: string;
  primaryLabel?: string;
};

export function CtaBand({
  heading = "You're on a job. The phone still gets answered.",
  body = "Add your hours and prices, and choose which calls still ring your mobile.",
  primaryLabel = "Start free trial",
}: CtaBandProps) {
  return (
    <section className="border-t border-[var(--line)] bg-[var(--sand)]" aria-labelledby="cta-heading">
      <div className="wrap py-16 text-center md:py-22">
        <h2
          id="cta-heading"
          className="mx-auto font-[family-name:var(--font-display)] text-[clamp(1.6rem,2.6vw,2.35rem)] font-[580] leading-[1.14] tracking-[-0.03em] text-[var(--ink)]"
        >
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-[1.0625rem] leading-relaxed text-[var(--ink-2)]">{body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={APP_LINKS.getStarted} arrow>
            {primaryLabel}
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Email us first
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
