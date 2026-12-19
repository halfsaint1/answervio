import { CalendarCheck2, Check, Paperclip, PhoneCall, PhoneIncoming } from "lucide-react";
import styles from "./Offer.module.css";

const WAVE_BARS = [30, 58, 86, 48, 100, 68, 38, 82, 54, 92, 44, 72, 34, 62, 40];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const TIMES = ["9 am", "11 am", "1 pm", "3 pm"] as const;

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
              <div className={styles.pickupScene}>
                <div className={styles.pickupLeft}>
                  <span className={styles.studioWhisper}>On a job</span>
                  <div className={styles.signalRings}>
                    <span className={styles.ringOuter} />
                    <span className={styles.ringMid} />
                    <span className={styles.ringCore}>
                      <PhoneIncoming size={18} strokeWidth={1.9} />
                    </span>
                  </div>
                  <span className={styles.callerNum}>07700 900123</span>
                </div>

                <div className={styles.answerSlip}>
                  <strong>Answervio answers</strong>
                  <p>Takes details or books a slot</p>
                  <div className={styles.voiceBars}>
                    {WAVE_BARS.map((height, idx) => (
                      <span
                        key={idx}
                        className={styles.voiceBar}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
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
              <div className={styles.diaryScene}>
                <div className={styles.diarySheet}>
                  <div className={styles.diaryHeader}>
                    <CalendarCheck2 size={14} strokeWidth={2.1} />
                    <span>Book a visit</span>
                  </div>
                  <div className={styles.diaryDays}>
                    <span />
                    {DAYS.map((day) => (
                      <span key={day}>{day}</span>
                    ))}
                  </div>
                  {TIMES.map((time, rowIdx) => (
                    <div key={time} className={styles.diaryRow}>
                      <span className={styles.diaryTime}>{time}</span>
                      {DAYS.map((day, colIdx) => {
                        const booked = rowIdx === 3 && colIdx === 1;
                        const busy =
                          (rowIdx === 0 && (colIdx === 0 || colIdx === 2 || colIdx === 4)) ||
                          (rowIdx === 1 && (colIdx === 1 || colIdx === 3)) ||
                          (rowIdx === 2 && (colIdx === 0 || colIdx === 2));
                        return (
                          <span
                            key={day}
                            className={
                              booked
                                ? styles.slotBooked
                                : busy
                                  ? styles.slotBusy
                                  : styles.slotOpen
                            }
                          >
                            {booked ? <Check size={11} strokeWidth={2.8} /> : null}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className={styles.diaryConfirm}>
                  <span className={styles.diaryBookedPill}>
                    <CalendarCheck2 size={12} strokeWidth={2.2} />
                    Visit booked for Tue 3:00 pm
                  </span>
                  <span className={styles.diarySmsCaption}>
                    Confirmation texted to the caller
                  </span>
                </div>
              </div>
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
              <div className={styles.transferScene}>
                <div className={styles.urgentSlip}>
                  <span className={styles.urgentTag}>Urgent call</span>
                  <p>
                    &ldquo;Water&rsquo;s leaking from the boiler onto the kitchen floor. Can someone come today?&rdquo;
                  </p>
                </div>

                <div className={styles.handsetCard}>
                  <span className={styles.handsetMonogram}>DM</span>
                  <strong className={styles.handsetName}>Dave Miller</strong>
                  <span className={styles.handsetSub}>Your mobile</span>
                  <span className={styles.handsetState}>Put through</span>
                  <span className={styles.handsetMeta}>
                    <Paperclip size={10} strokeWidth={2.2} />
                    Postcode attached
                  </span>
                  <span className={styles.handsetDial}>
                    <PhoneCall size={14} strokeWidth={2.1} />
                  </span>
                </div>
              </div>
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
