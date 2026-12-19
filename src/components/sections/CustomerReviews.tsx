import Image from "next/image";
import { Mail, Star } from "lucide-react";
import { photos } from "@/content/photos";
import { reviews, type ReviewContent } from "@/content/reviews";
import { CONTACT_EMAIL } from "@/content/site";
import styles from "./Offer.module.css";

const examples: ReviewContent[] = [
  {
    title: "Straight into my diary",
    quote: "I was fitting a boiler when the call came in. By the time I got back to the van, the service was booked.",
    attribution: "Dan",
    company: "Alder Heating & Boilers",
    photo: photos.reviewDan.src,
    date: "2026-09-11",
    rating: 5,
  },
  {
    title: "Saves me a call back",
    quote: "I get the postcode and a note about what’s leaking. I know which tools to take before I set off.",
    attribution: "Priya",
    company: "Harrow Plumbing & Leaks",
    photo: photos.reviewPriya.src,
    date: "2026-09-17",
    rating: 5,
  },
  {
    title: "I still get the urgent calls",
    quote: "It takes a message for quotes, but if someone’s lost power it puts them straight through to me.",
    attribution: "Tom",
    company: "Mersey Electrical Services",
    photo: photos.reviewTom.src,
    date: "2026-09-02",
    rating: 5,
  },
];

const reviewDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function CustomerReviews() {
  const verified = reviews.filter((review) => review.verified);
  const cards = process.env.NODE_ENV === "development" && !verified.length
    ? examples.map((review) => ({ ...review, source: undefined, platform: "Sample" }))
    : verified;

  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-heading">
      <h2 id="reviews-heading">What our customers say</h2>
      {cards.length ? (
        <div className={styles.quotes}>
          {cards.map(({ title, attribution, company, photo, quote, rating, date, source, platform }) => (
            <figure key={source ?? attribution}>
              {rating && (
                <span className={styles.stars} role="img" aria-label={`${rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={18} fill="currentColor" strokeWidth={0} data-filled={n <= rating} aria-hidden="true" />
                  ))}
                </span>
              )}
              <h3>{title}</h3>
              <blockquote cite={source}>“{quote}”</blockquote>
              <figcaption>
                {photo ? (
                  <Image className={styles.reviewPhoto} src={photo} alt="" width={48} height={48} />
                ) : (
                  <span className={styles.initial} aria-hidden="true">{attribution[0]}</span>
                )}
                <div>
                  <strong>{attribution}</strong>
                  {source ? <a href={source}>{platform} review</a> : company ?? "Verified trade"},{" "}
                  <time dateTime={date}>{reviewDate.format(new Date(date))}</time>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p>
          <span className={styles.tradePhotos}>
            {[photos.reviewDan, photos.reviewPriya, photos.reviewTom].map(({ src }) => (
              <Image className={styles.reviewPhoto} key={src} src={src} alt="" width={48} height={48} />
            ))}
          </span>
          Already using Answervio? Tell us how it handles your calls.
          <a href={`mailto:${CONTACT_EMAIL}?subject=My%20Answervio%20review`}>
            <Mail size={18} aria-hidden="true" /> Write a review
          </a>
        </p>
      )}
    </section>
  );
}
