import { CalendarDays, Check, ClipboardList, MailOpen, PhoneCall, Smartphone, Wrench } from "lucide-react";
import styles from "./Offer.module.css";

const steps = [
  {
    title: "Connect your phone",
    body: "Keep the number on your van. Ask your provider to forward calls to Answervio only when you can’t pick up.",
    Main: Smartphone, Detail: PhoneCall,
  },
  {
    title: "Tell us about your work",
    body: "Import your website or jot down the jobs you take on, the postcodes you cover and your call-out fee.",
    Main: ClipboardList, Detail: Wrench,
  },
  {
    title: "Set your own rules",
    body: "Connect your diary and give instructions in your own words. “Book repairs, take a message for quotes and put urgent calls through to me.”",
    Main: CalendarDays, Detail: Check,
  },
  {
    title: "Try it before you go live",
    body: "Ring up as a customer and ask for a quote. Listen to the greeting, check the message you get, then switch it on when you’re happy.",
    Main: MailOpen, Detail: Check,
  },
];

export function HomeSetup() {
  return (
    <section className={styles.setup} aria-labelledby="setup-heading">
      <div className={styles.inner}>
        <h2 id="setup-heading">How it works</h2>
        <ol>
          {steps.map(({ title, body, Main, Detail }, index) => (
            <li key={title}>
              <div className={styles.sketch} aria-hidden="true">
                <svg viewBox="0 0 280 90" fill="none">
                  <path d="M1 56Q37 58 61 45C94 27 99 65 76 58S88 26 136 45S210 75 224 48S193 35 212 47Q237 64 279 39" />
                </svg>
                <Main size={58} strokeWidth={1.45} />
                <Detail size={26} strokeWidth={2.3} />
              </div>
              <h3><span>{index + 1}</span>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
