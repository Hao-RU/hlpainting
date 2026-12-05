// Pulls the latest Google reviews into src/content/reviews.json before the
// site is built. Runs first in `npm run build`.
//
// Needs two environment variables, set in Netlify under
// Site configuration → Environment variables:
//
//   GOOGLE_PLACES_API_KEY   a Google Cloud key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID         the Business Profile's place ID (starts ChIJ…)
//
// Without them the script prints a line and exits quietly, so local builds and
// anyone cloning the repo still work — the committed reviews.json is used.
//
// The key is only ever read here, at build time, on Netlify's server. It is
// never bundled into the site, so it cannot be lifted out of the page source.
// Keep it restricted to the Places API in the Google Cloud console anyway.
//
// A note on how often this runs: Google's terms do not allow their place data
// to be stored indefinitely, and prerendering reviews into static HTML is a
// form of storing it. The pages are rebuilt on every deploy; if the site goes
// a long time without one, add a scheduled build in Netlify (weekly is
// plenty) so the reviews on the page stay current.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'src', 'content', 'reviews.json');

const key = process.env.GOOGLE_PLACES_API_KEY;
const placeId = process.env.GOOGLE_PLACE_ID;

/** Leave the committed file alone and let the build carry on. */
function skip(why) {
  console.log(`fetch-reviews: ${why} — using the reviews committed in src/content/reviews.json`);
  process.exit(0);
}

if (!key || !placeId) skip('GOOGLE_PLACES_API_KEY or GOOGLE_PLACE_ID not set');

// Google returns at most five reviews and chooses which; there is no way to
// ask for more or to pick them. Asking for both languages means the Chinese
// page can show a Chinese review in the original where a customer wrote one.
const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
const fields = 'displayName,rating,userRatingCount,googleMapsUri,reviews';

let body;
try {
  const res = await fetch(`${url}?fields=${fields}&languageCode=en`, {
    headers: { 'X-Goog-Api-Key': key },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    skip(`Places API returned ${res.status} ${res.statusText} ${detail.slice(0, 200)}`);
  }
  body = await res.json();
} catch (err) {
  // A network wobble on Netlify must not take the whole site down.
  skip(`could not reach the Places API (${err.message})`);
}

const incoming = Array.isArray(body?.reviews) ? body.reviews : [];
const reviews = incoming
  .map((r) => ({
    author: r.authorAttribution?.displayName?.trim() ?? '',
    rating: typeof r.rating === 'number' ? r.rating : 0,
    // originalText is what the customer actually typed; text may be Google's
    // own translation of it. We always show the original.
    text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
    languageCode: r.originalText?.languageCode ?? r.text?.languageCode ?? null,
    publishedAt: r.publishTime ?? null,
    profileUrl: r.authorAttribution?.uri ?? null,
    photoUrl: r.authorAttribution?.photoUri ?? null,
  }))
  .filter((r) => r.author && r.text && r.rating > 0);

// If the response parsed but held nothing usable, the committed file is still
// better than an empty section on the live site.
if (reviews.length === 0) skip('the Places API returned no usable reviews');

const previous = JSON.parse(readFileSync(target, 'utf8'));
const next = {
  _comment: previous._comment,
  source: 'google',
  placeId,
  fetchedAt: new Date().toISOString(),
  rating: typeof body.rating === 'number' ? body.rating : null,
  ratingCount: typeof body.userRatingCount === 'number' ? body.userRatingCount : null,
  googleMapsUri: body.googleMapsUri ?? null,
  reviews,
};

writeFileSync(target, `${JSON.stringify(next, null, 2)}\n`);
console.log(
  `fetch-reviews: wrote ${reviews.length} review(s) for ${body.displayName?.text ?? placeId}` +
    `${next.rating ? ` (${next.rating}★ from ${next.ratingCount})` : ''}`,
);
