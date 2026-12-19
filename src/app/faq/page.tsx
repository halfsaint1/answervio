import { PageHero } from "@/components/sections/PageHero";
import { FaqBrowser } from "@/components/sections/FaqBrowser";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqCategories, faqs } from "@/content/faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/faq",
  title: "Questions about your number, bookings and setup",
  description:
    "Keeping your number, when Answervio answers, booking appointments, urgent calls, languages, call summaries and getting started.",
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
        title="Questions about your number, bookings and setup."
        intro="When it answers, what it books, and the summary after the call. If your question isn't here, email us."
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
