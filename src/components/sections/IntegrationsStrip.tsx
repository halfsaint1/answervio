import styles from "./Landing.module.css";

export function IntegrationsStrip() {
  return (
    <section className={styles.integrations} aria-labelledby="integrations-heading">
      <div className="wrap">
        <h2 id="integrations-heading">Keep the diary you know.</h2>
        <p>Connect Google Calendar, Cal.com or Calendly. You can get a message by email or text, or send the job details to your other tools with Zapier or webhooks.</p>
      </div>
    </section>
  );
}
