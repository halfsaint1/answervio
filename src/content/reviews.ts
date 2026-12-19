export type ReviewContent = {
  title: string;
  quote: string;
  attribution: string;
  company?: string;
  /** Local trade image or a photo the reviewer has approved for use. */
  photo?: string;
  date: string;
  rating?: 1 | 2 | 3 | 4 | 5;
};

type Review = ReviewContent & {
  platform: string;
  source: `https://${string}`;
  verified: boolean;
};

// Use approved, verbatim Answervio reviews. Include the original URL and ISO date (YYYY-MM-DD).
export const reviews: Review[] = [];
