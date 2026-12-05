// The Google reviews shown on the site.
//
// They come from content/reviews.json, which scripts/fetch-reviews.mjs
// rewrites from the Google Business Profile at build time when the Netlify
// environment has GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID set. Without
// those the committed file is used as-is, so the site always builds.
//
// Two rules about this data:
//  - The review text is the customer's own words. It is never edited,
//    shortened or translated, on either version of the site.
//  - It is not marked up as schema.org Review or AggregateRating. Google's
//    structured-data guidelines do not allow a site to mark up reviews it
//    collected from Google itself, and doing it risks a manual action. The
//    star rating here is for readers, not for search results.

import data from '../content/reviews.json';
import { BUSINESS } from './business';
import { HTML_LANG, type Lang } from './i18n';

export interface Review {
  author: string;
  rating: number;
  text: string;
  /** BCP-47 code of the language the review was written in, when known. */
  languageCode?: string | null;
  /** ISO timestamp, when known. Null means no date is shown — better than a
   *  made-up one, which is what the hardcoded "1 week ago" had become. */
  publishedAt?: string | null;
  /** The reviewer's Google profile, if Google gave us one. */
  profileUrl?: string | null;
  photoUrl?: string | null;
}

export interface ReviewData {
  source: 'manual' | 'google';
  placeId: string | null;
  fetchedAt: string | null;
  rating: number | null;
  ratingCount: number | null;
  /** The profile's page on Google Maps, which the fetch fills in. */
  googleMapsUri?: string | null;
  reviews: Review[];
}

const loaded = data as unknown as ReviewData;

/** Reviews with something to show, newest first where dates are known. */
export const REVIEWS: Review[] = loaded.reviews
  .filter((r) => r.text?.trim() && r.author?.trim())
  .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));

export const REVIEW_SOURCE = loaded.source;
export const REVIEW_RATING = loaded.rating;
export const REVIEW_COUNT = loaded.ratingCount;

/** Where "read all reviews" points: what Google returned, else the profile
 *  URL in business.ts, else nothing and the link is left off. */
export const REVIEW_PROFILE_URL: string | null = loaded.googleMapsUri || BUSINESS.googleProfileUrl || null;

/**
 * "3 months ago" / "3个月前", worked out from the timestamp rather than typed
 * in, so it cannot go stale. Returns null when the date is unknown.
 */
export function relativeTime(iso: string | null | undefined, lang: Lang): string | null {
  if (!iso) return null;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return null;

  const days = Math.round((then - Date.now()) / 86_400_000);
  const [value, unit]: [number, Intl.RelativeTimeFormatUnit] =
    Math.abs(days) < 7
      ? [days, 'day']
      : Math.abs(days) < 30
        ? [Math.round(days / 7), 'week']
        : Math.abs(days) < 365
          ? [Math.round(days / 30), 'month']
          : [Math.round(days / 365), 'year'];

  try {
    return new Intl.RelativeTimeFormat(HTML_LANG[lang], { numeric: 'auto' }).format(value, unit);
  } catch {
    return null;
  }
}
