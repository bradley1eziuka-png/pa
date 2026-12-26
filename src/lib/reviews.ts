// ───────────────────────────────────────────────────────────────────────────
// Google reviews: the single source of truth for the hero badge and the
// reviews carousel. The rating and count shown anywhere on the site are
// derived from REVIEWS, so adding a review here updates every place.
//
// Rules: only genuine reviews, with the reviewer's own words unedited. A
// review copied from Google in truncated form is marked `excerpt: true` and
// the site labels it as an excerpt. Do not add schema.org Review or
// AggregateRating markup for these (self-serving reviews are not eligible).
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  // True when only part of the original Google review is shown.
  excerpt?: boolean;
};

export const REVIEWS: Review[] = [
  {
    name: "Joanne Frazile",
    rating: 5,
    text: "Very professional, shows integrity, and cleans up well afterwards",
    excerpt: true,
  },
  {
    name: "Matt Stookey",
    rating: 5,
    text: "Quin is great to work with and his team has great attention to detail. Would highly recommend if you are looking for a quality painter!",
  },
  {
    name: "BJ Brewton",
    rating: 5,
    text: "Quinzale Taylor is someone I call on regularly for my painting needs. He is knowledgeable, efficient, careful, tidy. I recommend him without exception.",
    excerpt: true,
  },
  {
    name: "Blair Kossis",
    rating: 5,
    text: "I've used Quin at P.A. Painting on a number of projects. He is punctual, clean, and fast!",
  },
  {
    name: "Jeriah McMillan",
    rating: 5,
    text: "Great service and a great guy!",
  },
];

export const REVIEW_COUNT = REVIEWS.length;
export const REVIEW_RATING = (
  REVIEWS.reduce((sum, r) => sum + r.rating, 0) / Math.max(REVIEW_COUNT, 1)
).toFixed(1);

// Painting P.A.'s public Google reviews / Business Profile URL. Empty until
// the owner supplies a valid link; the badge is not linked while it is empty.
export const GOOGLE_REVIEWS_URL = siteConfig.business.social.google;

export function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "")
  ).toUpperCase();
}
