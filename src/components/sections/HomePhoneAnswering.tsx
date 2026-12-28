import styles from "./Offer.module.css";
import { Booking, Pickup, Transfer } from "./CallIllustrations";

export function HomePhoneAnswering() {
  return (
    <section className={styles.answering} aria-labelledby="answering-heading">
      <div className={styles.inner}>
        <div className={styles.answeringHead}>
          <h2 id="answering-heading">
            Answers calls the way your best receptionist would
          </h2>
          <p className={styles.answeringIntro}>
            It picks up when you can&rsquo;t, books the visit during the call, and puts urgent jobs straight through to you.
          </p>
        </div>

        <div className={styles.answeringGrid}>
          {/* Column 1: Immediate pickup */}
          <article className={styles.answeringItem}>
            <div className={styles.studioCanvas} aria-hidden="true">
              <Pickup />
            </div>

            <div className={styles.answeringCopy}>
              <h3>Picks up when your hands are full</h3>
              <p>
                Answer every call, or only when you&rsquo;re busy, driving, or knocked off for the evening.
              </p>
            </div>
          </article>

          {/* Column 2: In-call booking */}
          <article className={styles.answeringItem}>
            <div className={styles.studioCanvas} aria-hidden="true">
              <Booking />
            </div>

            <div className={styles.answeringCopy}>
              <h3>Visits booked without phone tag</h3>
              <p>
                Checks your free slots in Google Calendar, Cal.com or Calendly, books the visit and texts the caller.
              </p>
            </div>
          </article>

          {/* Column 3: Urgent transfer */}
          <article className={styles.answeringItem}>
            <div className={styles.studioCanvas} aria-hidden="true">
              <Transfer />
            </div>

            <div className={styles.answeringCopy}>
              <h3>Straight to you when it&rsquo;s urgent</h3>
              <p>
                You set which calls count as urgent. Those ring your mobile with the caller&rsquo;s reason and postcode.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
