import Link from "next/link";
import { CalendarCheck2, NotebookPen, PhoneForwarded, PhoneIncoming } from "lucide-react";
import styles from "./Landing.module.css";

const services = [
  {
    icon: PhoneIncoming,
    title: "A warm hello",
    body: "Answervio uses your greeting and listens to what the caller needs. It can tell them whether you cover their road and what you charge for a call-out.",
  },
  {
    icon: NotebookPen,
    title: "The details you’ll need",
    body: "You get a note with their name, number, postcode and a description of the job. When you ring back, they won’t have to repeat themselves.",
  },
  {
    icon: CalendarCheck2,
    title: "A visit in the diary",
    body: "Answervio checks your diary, agrees a time with your customer and texts them the details.",
  },
  {
    icon: PhoneForwarded,
    title: "A direct line for urgent jobs",
    body: "If it’s something you’ve said can’t wait, Answervio puts the caller through to your mobile.",
  },
];

export function WhatItDoes() {
  return (
    <section className={`wrap ${styles.split}`} aria-labelledby="what-heading">
      <div>
        <span className={styles.label}>Phone answering</span>
        <h2 id="what-heading">A proper answer, even when your hands are full.</h2>
        <Link className={styles.link} href="/features">What Answervio can do</Link>
      </div>
      <ul className={styles.services}>
        {services.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Icon aria-hidden="true" size={28} strokeWidth={1.7} />
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
