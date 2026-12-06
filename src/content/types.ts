// The shape of every word on the site, in one place. English and Chinese each
// fill this in (content/en.ts, content/zh.ts), so TypeScript complains at build
// time if one language gains a line and the other is forgotten.

export interface NavCopy {
  services: string;
  process: string;
  gallery: string;
  testimonials: string;
  faq: string;
  quoteCta: string;
  toggleMenu: string;
  /** aria-label on the language switch, e.g. "Switch to Chinese" */
  switchLanguage: string;
}

export interface SplashCopy {
  slogan: string;
  cta: string;
  scrollDown: string;
}

export interface HeroCopy {
  badge: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trust: [string, string, string];
  warrantyTitle: string;
  warrantySub: string;
  imageAlt: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  features: [string, string, string];
}

export interface ServicesCopy {
  label: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  quoteLink: string;
  items: ServiceItem[];
}

export interface StepItem {
  title: string;
  description: string;
}

export interface ProcessCopy {
  label: string;
  title: string;
  subtitle: string;
  steps: StepItem[];
}

export interface GalleryCopy {
  label: string;
  title: string;
  subtitle: string;
  /** One label per image in components/Gallery.tsx, same order. */
  projects: string[];
}

export interface TestimonialsCopy {
  label: string;
  title: string;
  subtitle: string;
  /** Says the reviews below are the customers' own words, not a translation. */
  translatedNote: string;
  /** Attribution shown on each card. Reviewer names and words are never
   *  translated; only the furniture around them is. */
  source: string;
  viewOnGoogle: string;
  ratingSummary: (rating: number, count: number) => string;
  starsLabel: (rating: number) => string;
}

export interface QuoteCtaCopy {
  label: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  benefits: [string, string, string, string];
  mainTitle: string;
  mainSub: string;
  or: string;
  callTitle: string;
  callSub: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqCopy {
  label: string;
  title: string;
  subtitle: string;
  cta: string;
  items: FaqItem[];
}

export interface FooterCopy {
  tagline: string;
  description: string;
  hours: string;
  location: string;
  servicesHeading: string;
  areasHeading: string;
  quickLinksHeading: string;
  allAreas: string;
  quickLinks: {
    services: string;
    process: string;
    gallery: string;
    testimonials: string;
    faq: string;
    quote: string;
  };
  rights: string;
  abn: string;
}

export interface RequestCopy {
  metaTitle: string;
  thanksTitle: string;
  label: string;
  title: string;
  lead: string;
  fields: {
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    suburb: string;
    suburbPlaceholder: string;
    service: string;
    property: string;
    choose: string;
    timing: string;
    message: string;
    messagePlaceholder: string;
  };
  /** The quote form's service options; mirrors services.items minus wording. */
  services: string[];
  property: [string, string, string, string, string];
  timing: [string, string, string, string];
  submit: string;
  submitting: string;
  fine: string;
  error: string;
  botLabel: string;
  successTitle: string;
  successTitleNamed: (first: string) => string;
  successBody: string;
  successBack: string;
  nextHeading: string;
  next: [string, string, string];
  nextBold: [string, string, string];
  points: [string, string, string];
  callHeading: string;
}

export interface AreaCopy {
  promises: { title: string; text: string }[];
  promisesHeading: string;
  nearbyHeading: string;
  allAreas: string;
  /**
   * How a suburb's name is written in a list or a link. English on both sides
   * of the site; the Chinese version appends the community's number nickname
   * where there is one, so Chatswood reads "Chatswood（745）".
   */
  placeLabel: (name: string, englishName: string, alias?: string) => string;
  askTitle: (place: string) => string;
  askBody: string;
  askQuote: string;
  listCrumb: string;
  listTitle: string;
  listLead: string;
  listElse: string;
  listAskPlace: string;
  crumb: string;
  /** alias is the community's number nickname (745, 145) where there is one. */
  suburbTitle: (name: string, englishName: string, alias?: string) => string;
  homesHeading: (name: string) => string;
  approachHeading: string;
  focusHeading: (name: string) => string;
  nearbyLink: (name: string) => string;
  getQuote: string;
  regions: Record<string, string>;
}

export interface MetaCopy {
  homeTitle: string;
  homeDescription: string;
  areasTitle: string;
  areasDescription: string;
  quoteTitle: string;
  quoteDescription: string;
  /** Builds a suburb page's title and description from its own words. */
  suburbTitle: (name: string, englishName: string, alias?: string) => string;
  suburbDescription: (summary: string) => string;
  /** Short description of the business for structured data and og tags. */
  businessDescription: string;
}

/** The WeChat block. Only shown on the Chinese pages, but both languages
 *  carry the strings so it can be turned on for English without a rewrite. */
export interface WeChatCopy {
  heading: string;
  body: string;
  /** Tells a phone reader to press and hold, since you cannot scan your own screen. */
  hint: string;
  alt: string;
}

export interface Copy {
  nav: NavCopy;
  wechat: WeChatCopy;
  splash: SplashCopy;
  hero: HeroCopy;
  services: ServicesCopy;
  process: ProcessCopy;
  gallery: GalleryCopy;
  testimonials: TestimonialsCopy;
  quoteCta: QuoteCtaCopy;
  faq: FaqCopy;
  footer: FooterCopy;
  request: RequestCopy;
  area: AreaCopy;
  meta: MetaCopy;
  /** Offered to a reader whose browser is set to the other language. */
  langBanner: { text: string; action: string; dismiss: string };
}
