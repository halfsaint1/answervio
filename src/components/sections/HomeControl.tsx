import styles from "./Offer.module.css";

export function HomeControl() {
  return (
    <section className={styles.control} aria-labelledby="control-heading">
      <div className={styles.inner}>
        <h2 id="control-heading">You’re in control</h2>
        <div>
          <p>Changed your hours or your call-out fee? Update them whenever you like. You decide which calls come straight through to you and which can wait for a ring back.</p>
          <p>Between jobs, see your call summaries and bookings in one place.</p>
        </div>
      </div>
    </section>
  );
}
