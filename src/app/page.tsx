import { ArrowUp } from "lucide-react";
import { HomeCallPlayer } from "@/components/sections/HomeCallPlayer";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomePhoneAnswering } from "@/components/sections/HomePhoneAnswering";
import { HomeControl } from "@/components/sections/HomeControl";
import { HomeSetup } from "@/components/sections/HomeSetup";
import { HomeRoiCalculator } from "@/components/sections/HomeRoiCalculator";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { starterPlan, starterTerms, trial, trialTerms } from "@/content/pricing";
import styles from "@/components/sections/Offer.module.css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/",
  title: "Answervio | AI receptionist for UK tradespeople",
  absoluteTitle: true,
  description: `Try Answervio’s AI receptionist free for ${trial.days} days with up to ${trial.minutes} minutes of calls. No card needed. Plans from £${starterPlan.priceGBP} a month for UK trades.`,
});

const questions = [
  {
    id: "free-trial",
    q: "How does the free trial work?",
    a: [trialTerms],
  },
  {
    id: "after-trial",
    q: "What happens when my trial ends?",
    a: [`Choose a monthly plan to keep your receptionist answering calls. ${starterTerms} If you don’t choose a plan, call answering stops and you pay nothing.`],
  },
  {
    id: "keep-number",
    q: "Can I keep the number on my van?",
    a: ["Yes. Forward calls from your usual number and customers can ring you as they always have. Your phone provider can help and confirm any forwarding charges."],
  },
  {
    id: "choose-when",
    q: "Can I still answer first?",
    a: ["Yes. Let your phone ring as usual and have Answervio pick up if you’re busy. You can also use it just for evenings and weekends."],
  },
  {
    id: "bookings",
    q: "What goes in my diary?",
    a: ["You choose. You might let Answervio book repairs but ask it to take a message for quotes. It checks free slots in Google Calendar, Calendly or Cal.com before booking."],
  },
  {
    id: "messages",
    q: "How will I know who rang?",
    a: ["You get a summary with the caller’s details, what they need and any visit booked. You can read it between jobs and ring back when you’re ready."],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a.join(" ") },
  })),
};

export default function HomePage() {
  return (
    <div className={styles.page}>
      <HomeHero />
      <HomeCallPlayer />
      <HomeSetup />
      <HomePhoneAnswering />
      <HomeRoiCalculator />
      <HomeControl />
      <CustomerReviews />
      <section className={styles.questions} aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently asked questions about AI Receptionist UK</h2>
        <FaqList items={questions} />
        <div className={styles.actions}>
          <a href="#business-search" className={styles.start}>
            Start my free trial <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
      <JsonLd data={faqSchema} />
    </div>
  );
}
