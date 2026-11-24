import { PageHero } from "@/components/sections/PageHero";
import { FaqBrowser } from "@/components/sections/FaqBrowser";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqCategories, faqs } from "@/content/faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/faq",
  title: "Questions about AI call answering for trades",
  description:
    "Straight answers about Answervio: keeping your number, when it answers, booking appointments, urgent calls, languages, call summaries and getting started.",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Straight answers."
        intro="How Answervio handles your calls, your number, your bookings and your business information. If your question isn't here, ask us."
      />
      <section className="section-tight" aria-label="Frequently asked questions">
        <div className="wrap">
          <FaqBrowser faqs={faqs} categories={faqCategories} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
