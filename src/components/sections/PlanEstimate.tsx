"use client";

import { useState } from "react";
import { monthlyPlans, starterPlan } from "@/content/pricing";
import styles from "./Landing.module.css";

export function PlanEstimate() {
  const [minutes, setMinutes] = useState<number>(starterPlan.minutes);
  const best = monthlyPlans.map((plan) => {
    const extra = Math.max(0, minutes - plan.minutes);
    return { plan, extra, total: plan.priceGBP * 100 + extra * plan.extraPence };
  }).reduce((a, b) => a.total < b.total ? a : b);

  return (
    <details className={styles.estimate}>
      <summary>Estimate my monthly cost</summary>
      <label htmlFor="monthly-minutes">Monthly call minutes <strong>{minutes}</strong></label>
      <input
        id="monthly-minutes"
        type="range"
        min={0}
        max={1200}
        step={10}
        value={minutes}
        onChange={(event) => setMinutes(event.currentTarget.valueAsNumber)}
      />
      <output htmlFor="monthly-minutes">
        <strong>{best.plan.name} at £{(best.total / 100).toFixed(2)} a month</strong>
        {best.extra > 0
          ? ` including ${best.extra} extra minutes at ${best.plan.extraPence}p each.`
          : " covers these calls with no extra minutes to pay for."}
      </output>
    </details>
  );
}
