import Link from "next/link";
import { Check } from "lucide-react";
import { starterPlan, trial } from "@/content/pricing";
import { BusinessSearch } from "@/components/forms/BusinessSearch";
import styles from "./Offer.module.css";

const benefits = [
  "Answers in your business name",
  "Takes the caller’s details and postcode",
  "Books visits in your diary",
  "Puts urgent calls through to you",
  "Sends a summary after each call",
];

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <h1 id="hero-heading">
          <strong>AI call answering for UK trades</strong>{" "}
          <span className={styles.offer}>
            Try it free for {trial.days} days
            <svg aria-hidden="true" fill="none" viewBox="0 0 570 25" preserveAspectRatio="none">
              <path d="M3 16C143 5 292 12 383 13S459 0 439 5C423 9 438 29 490 16Q532 6 567 9" />
            </svg>
          </span>
        </h1>
        <ul className={styles.assurances}>
          <li><Check aria-hidden="true" size={18} />No card needed</li>
          <li><Check aria-hidden="true" size={18} />Keep your number</li>
          <li><Check aria-hidden="true" size={18} />Up to {trial.minutes} free minutes</li>
        </ul>
        <div className={styles.panel}>
          <div className={styles.entry}>
            <BusinessSearch />
          </div>
          <div className={styles.plan}>
            <h2>AI receptionist</h2>
            <p className={styles.price}>From <strong>£{starterPlan.priceGBP}</strong> a month</p>
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}><Check aria-hidden="true" size={16} />{benefit}</li>
              ))}
            </ul>
            <p className={styles.paid}>{starterPlan.name} includes {starterPlan.minutes} minutes. <Link href="/pricing">Compare plans</Link></p>
          </div>
        </div>
      </div>
    </section>
  );
}
