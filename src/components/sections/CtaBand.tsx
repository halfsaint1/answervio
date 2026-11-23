import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_LINKS } from "@/content/site";
import { photos } from "@/content/photos";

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
  const photo = photos.workwearWindow;
  return (
    <section className="on-petrol" aria-labelledby="cta-heading">
      <div className="wrap grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 id="cta-heading" className="h2 max-w-[18ch]">
            {heading}
          </h2>
          <p className="lead mt-6 max-w-[46ch] text-[var(--on-petrol-2)]">{body}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={APP_LINKS.getStarted} arrow>
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Ask us a question
            </ButtonLink>
          </div>
        </div>
        <div className="photo hidden aspect-[4/5] max-h-[460px] lg:block">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 440px, 36vw" />
        </div>
      </div>
    </section>
  );
}
