import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { monthlyPlans, starterPlan, trialTerms } from "@/content/pricing";
import { PlanEstimate } from "./PlanEstimate";
import styles from "./Landing.module.css";

export function PricingPlans({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className={`${styles.page} ${styles.pricing}`} aria-labelledby="pricing-heading">
      <div className={`wrap ${styles.split}`}>
        <div>
          <Heading id="pricing-heading">Call answering from £{starterPlan.priceGBP} a month</Heading>
          <p>{trialTerms}</p>
          <Link href={standalone ? "/#business-search" : "#business-search"} className={styles.start}>
            Start my free trial <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <div>
          <dl className={styles.plans}>
            {monthlyPlans.map(({ name, priceGBP, minutes, extraPence }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>£{priceGBP}<small> / month</small></dd>
                <dd>{minutes} minutes included · {extraPence}p per extra minute</dd>
              </div>
            ))}
          </dl>
          <p className={styles.included}>Every plan includes bookings, urgent call transfers and a summary after each call.</p>
          <PlanEstimate />
          <Link className={styles.link} href={standalone ? "#pricing-enquiry" : "/pricing#pricing-enquiry"}>
            Ask about pricing or get a custom quote
          </Link>
        </div>
      </div>
    </section>
  );
}
