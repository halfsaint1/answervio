// The product app must enforce these terms when a receptionist goes live.
export const trial = { days: 7, minutes: 30 } as const;
export const monthlyPlans = [
  { name: "Starter", priceGBP: 22, minutes: 100, extraPence: 25 },
  { name: "Growth", priceGBP: 39, minutes: 250, extraPence: 20 },
  { name: "Pro", priceGBP: 79, minutes: 600, extraPence: 15 },
] as const;

export const [starterPlan] = monthlyPlans;
export const trialTerms = `Your free trial starts when you switch on your receptionist. It ends after ${trial.days} days or ${trial.minutes} minutes of calls, whichever comes first. No card is needed and you won’t be charged automatically.`;
export const starterTerms = `${starterPlan.name} costs £${starterPlan.priceGBP} a month for ${starterPlan.minutes} minutes, then ${starterPlan.extraPence}p per extra minute.`;
