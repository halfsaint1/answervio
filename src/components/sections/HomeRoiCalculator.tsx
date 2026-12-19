import { ArrowUp } from "lucide-react";
import { starterPlan } from "@/content/pricing";
import styles from "./Offer.module.css";

export function HomeRoiCalculator() {
  return (
    <section className={styles.roi} aria-labelledby="roi-heading">
      <div className={styles.inner}>
        <div className={styles.roiCompact}>
          <h2 id="roi-heading">
            One missed £180 job costs eight months of Answervio.
          </h2>
          <div className={styles.roiCopy}>
            <p>
              When a new customer hits voicemail, they ring the next firm on Google. Starter is{" "}
              <strong>£{starterPlan.priceGBP} a month</strong> for {starterPlan.minutes} minutes — catch one boiler
              service, leak or fault find you&rsquo;d have missed and it has paid for itself.
            </p>
            <a href="#business-search" className={styles.roiAction}>
              Try it free for 7 days <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
