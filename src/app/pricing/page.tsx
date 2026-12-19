import { ContactForm } from "@/components/forms/ContactForm";
import { TextLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_URL } from "@/content/site";
import { monthlyPlans, starterPlan, trial } from "@/content/pricing";
import { comparisons } from "@/content/comparisons";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing",
  description: `Try Answervio free for ${trial.days} days with up to ${trial.minutes} call minutes. Compare monthly plans from £${starterPlan.priceGBP}, included minutes and extra minute rates. No card needed.`,
});

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/pricing#offers`,
  name: "Answervio",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/pricing`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: monthlyPlans.map((plan) => ({
    "@type": "Offer",
    name: `Answervio ${plan.name}`,
    description: `${plan.minutes} included call minutes a month, then ${plan.extraPence}p per extra minute.`,
    price: plan.priceGBP,
    priceCurrency: "GBP",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/pricing`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: plan.priceGBP,
      priceCurrency: "GBP",
      billingDuration: "P1M",
    },
  })),
};

export default function PricingPage() {
  return (
    <>
      <PricingPlans standalone />

      <section id="pricing-enquiry" className="section-tight scroll-mt-20 bg-mist" aria-labelledby="enquiry-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-14">
          <div>
            <h2 id="enquiry-heading" className="h2 max-w-[18ch]">
              Ask about a plan.
            </h2>
            <p className="body-muted mt-5 max-w-[40ch]">
              Tell us your trade and roughly how many calls you get. We’ll email you with a recommendation or a custom quote. Your phone provider can confirm any charges for forwarding calls.
            </p>
            <p className="body-muted mt-5">
              Prefer email? Write to <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
            </p>
            <div className="mt-7 border-t border-[var(--line)] pt-6">
              <p className="text-[0.9375rem] font-[600] text-[var(--ink)]">Comparing your options?</p>
              <ul className="mt-2.5 grid gap-2 text-[0.9375rem]">
                {comparisons.map((item) => (
                  <li key={item.slug}>
                    <TextLink href={`/compare/${item.slug}`}>{item.shortTitle}</TextLink>
                  </li>
                ))}
                <li>
                  <TextLink href="/resources/ai-receptionist-cost-uk">UK AI receptionist cost guide</TextLink>
                </li>
              </ul>
            </div>
          </div>
          <div className="rounded-[1rem] border border-[var(--line)] bg-[var(--bg)] p-6 sm:p-8">
            <ContactForm initialTopic="Pricing" />
          </div>
        </div>
      </section>
      <JsonLd data={pricingSchema} />
    </>
  );
}
