// The business's details in one place, so the footer, the schema.org markup
// and anything added later cannot drift apart. Google cross-checks the name,
// address and phone here against the Google Business Profile and other
// listings; when they disagree, local rankings suffer. Change them here only.

export const BUSINESS = {
  name: 'Polaris Painting & Decorating',
  legalName: 'Polaris Painting & Decorating',
  /** Used in schema.org foundingDate and in the footer copy. */
  founded: '2024',
  phoneDisplay: '0403 764 216',
  /** E.164, which is what schema.org and click-to-call want. */
  phone: '+61403764216',
  email: 'hao@polarispainting.com.au',
  locality: 'Macquarie Park',
  region: 'NSW',
  postalCode: '2113',
  country: 'AU',
  /** Rough centre of the service area, for schema.org geo. */
  latitude: -33.7777,
  longitude: 151.1247,
  /** A band, not a price. Google asks for $ to $$$$. */
  priceRange: '$$',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '17:00' },
  languages: ['en-AU', 'zh-Hans'],
  /**
   * The Google Business Profile, used for the "read all reviews" link when
   * the build has not fetched one from the Places API. Paste the share link
   * from the profile (a maps.app.goo.gl or google.com/maps link is fine).
   */
  googleProfileUrl: '',

  /** Profiles that confirm this is the same business. Add the Google Business
   *  Profile and Facebook URLs here once they are live — sameAs is one of the
   *  stronger local signals there is. */
  sameAs: [] as string[],
} as const;
