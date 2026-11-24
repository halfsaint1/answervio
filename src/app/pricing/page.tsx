import { Calculator, FileSignature, ListChecks, PhoneForwarded } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { APP_LINKS, CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing",
  description:
    "Ask for current Answervio pricing for your business. We'd rather give you an accurate answer than a vague 'from' price.",
});

const questions = [
  {
    Icon: ListChecks,
    q: "What's included in the price?",
    a: "Ask which features come with each plan, such as calendar booking, transfers, SMS alerts and call recordings.",
  },
  {
    Icon: Calculator,
    q: "How is usage counted?",
    a: "Ask whether the price is based on calls, minutes or a flat fee, and what happens if you go over in a busy month.",
  },
  {
    Icon: FileSignature,
    q: "Is there a contract?",
    a: "Ask about minimum terms, notice periods and whether you can pause it in a quiet season.",
  },
  {
    Icon: PhoneForwarded,
    q: "What about my phone line?",
    a: "Call forwarding is set up with your own phone provider. Check whether they charge for forwarded calls.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pricing, straight from us."
        intro={
          <>
            <p>We don&rsquo;t publish prices on this site yet. Ask us and we&rsquo;ll send current pricing for a business like yours, by email.</p>
          </>
        }
        actions={
          <>
            <ButtonLink href="#pricing-enquiry" arrow>
              Ask for pricing
            </ButtonLink>
            <ButtonLink href={APP_LINKS.getStarted} variant="outline">
              Get started
            </ButtonLink>
          </>
        }
      />

      <section className="section-tight" aria-labelledby="questions-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="questions-heading" className="h2 max-w-[20ch]">
              Worth asking any call service.
            </h2>
            <p className="body-muted">Whoever you choose to answer your phone, these four questions will help you compare like with like.</p>
          </div>
          <dl className="m-0 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {questions.map(({ Icon, q, a }) => (
              <div key={q} className="card p-6">
                <span className="icon-tile icon-tile-brand" aria-hidden="true">
                  <Icon strokeWidth={2} />
                </span>
                <dt className="h4 mt-5">{q}</dt>
                <dd className="body-muted m-0 mt-2 text-[0.96875rem]">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="pricing-enquiry" className="section-tight scroll-mt-20 bg-mist" aria-labelledby="enquiry-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-14">
          <div>
            <p className="eyebrow">Enquiry</p>
            <h2 id="enquiry-heading" className="h2 mt-3 max-w-[12ch]">
              Ask for pricing.
            </h2>
            <p className="body-muted mt-5 max-w-[40ch]">
              Tell us a little about your business, such as your trade and roughly how many calls you get, and we&rsquo;ll reply by email.
            </p>
            <p className="body-muted mt-5">
              Prefer email? Write to <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
            </p>
          </div>
          <div className="card p-5 shadow-[var(--shadow-card)] sm:p-8">
            <ContactForm initialTopic="Pricing" />
          </div>
        </div>
      </section>
    </>
  );
}
