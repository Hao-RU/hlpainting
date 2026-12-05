// Every English word on the site. Change the copy here, not in the components.
import type { Copy } from './types';

export const EN: Copy = {
  nav: {
    services: 'Services',
    process: 'Process',
    gallery: 'Gallery',
    testimonials: 'Testimonials',
    faq: 'FAQ',
    quoteCta: 'Get Free Quote',
    toggleMenu: 'Toggle menu',
    switchLanguage: '切换到中文 · Switch to Chinese',
  },

  splash: {
    slogan: 'Guided by precision.',
    cta: 'Get Your Free Quote',
    scrollDown: 'Scroll down',
  },

  hero: {
    badge: 'Top Rated Painters in Sydney',
    titleLead: 'Transform Your Space',
    titleAccent: ' with Expert Painters',
    subtitle:
      'Premium residential and commercial painting services across Sydney. Meticulous preparation, flawless finishes, and a team you can trust to deliver on time, every time.',
    ctaPrimary: 'Get Your Free Quote',
    ctaSecondary: 'Our Services',
    trust: ['5-Year Workmanship Warranty', 'On-Time Guarantee', 'Owner on Every Job'],
    warrantyTitle: '5-Year Warranty',
    warrantySub: 'On our workmanship, in writing',
    imageAlt: 'Polaris Painting & Decorating project',
  },

  services: {
    label: 'What We Do',
    titleLine1: 'Painting Services Built',
    titleLine2: 'Around Your Needs',
    subtitle:
      'From a single room refresh to a full commercial repaint, we deliver precise, lasting results across every surface.',
    quoteLink: 'Get a Quote',
    items: [
      {
        title: 'Residential Painting',
        description:
          'Flawless interiors and weather-tough exteriors for houses and units. Crisp lines, smooth finishes, and spotless clean-up every time.',
        features: ['Interior & Exterior', 'Colour Consultation', 'Surface Preparation'],
      },
      {
        title: 'Commercial Painting',
        description:
          'Professional finishes for shops, offices, and medical clinics. We work flexible hours so your business never skips a beat.',
        features: ['After-Hours Available', 'Minimal Disruption', 'Brand Colour Matching'],
      },
      {
        title: 'Strata Unit Painting',
        description:
          'Coordinated works across common areas and facades. We handle resident notices, staged access, and council compliance.',
        features: ['Common Areas', 'Facade Restoration', 'Staged Scheduling'],
      },
      {
        title: 'Roof Painting',
        description:
          "Complete wash, repair, and protective coating for tiled or metal roofs. Extend your roof's life and boost street appeal.",
        features: ['Tile & Metal Roofs', 'Pressure Washing', 'Protective Coatings'],
      },
      {
        title: 'Garage Painting',
        description:
          'Brighten and protect your garage with durable wall, door, and trim finishes designed to withstand daily wear.',
        features: ['Walls & Trims', 'Door Finishes', 'Durable Coatings'],
      },
      {
        title: 'Not Sure What You Need?',
        description:
          'Tell us about the job and we will let you know honestly whether it is work we do, and how we would approach it.',
        features: ['Free Advice', 'Straight Answers', 'No Obligation'],
      },
    ],
  },

  process: {
    label: 'How It Works',
    title: 'A Simple, Transparent Process',
    subtitle: 'From first call to final walkthrough, we keep you informed and in control at every stage.',
    steps: [
      {
        title: 'Initial Consultation',
        description:
          'Tell us about your project, colour preferences, timeline, and any special requirements. We listen carefully to get it right.',
      },
      {
        title: 'On-Site Assessment',
        description:
          'We visit your property to inspect surfaces, measure the scope, and identify any preparation work needed before painting.',
      },
      {
        title: 'Detailed Quote',
        description:
          'You receive a clear, itemised quote with no hidden costs. We break down every step so you know exactly what to expect.',
      },
      {
        title: 'Flawless Execution',
        description:
          'Our team delivers meticulous work on schedule. We check in throughout the project and guarantee your complete satisfaction.',
      },
    ],
  },

  gallery: {
    label: 'Our Work',
    title: 'Recent Projects',
    subtitle: 'Every project reflects our commitment to quality, precision, and lasting beauty.',
    projects: [
      'Residential Exterior',
      'Residential Interior',
      'Commercial Exterior',
      'Commercial Interior',
      'Roof Painting',
    ],
  },

  testimonials: {
    label: 'Client Stories',
    title: 'What Our Customers Say',
    subtitle: 'Homeowners and businesses across Sydney trust our work.',
    translatedNote: '',
    source: 'Google review',
    viewOnGoogle: 'Read all reviews on Google',
    ratingSummary: (rating: number, count: number) =>
      `${rating} out of 5 from ${count} Google review${count === 1 ? '' : 's'}`,
    starsLabel: (rating: number) => `${rating} out of 5`,
  },

  quoteCta: {
    label: 'Ready to Start?',
    titleLine1: 'Get Your Free',
    titleLine2: 'Quote Today',
    desc:
      "Tell us about your project and we'll get back to you within one business day to arrange a time to look and give you a detailed, no-obligation quote.",
    benefits: [
      'Free colour consultation included',
      'No hidden fees or surprise charges',
      '5-year workmanship warranty, in writing',
      'Flexible scheduling around your needs',
    ],
    mainTitle: 'Request a free quote',
    mainSub: "Two minutes online. Tell us about the job and we'll arrange a time to have a look.",
    or: 'or',
    callTitle: 'Call 0403 764 216',
    callSub: 'Rather talk it through? Give us a ring.',
  },

  faq: {
    label: 'FAQ',
    title: 'Common Questions',
    subtitle: "Everything you need to know before getting started. Can't find your answer? Reach out directly.",
    cta: 'Call or Get a Quote',
    items: [
      {
        q: 'Which areas in Sydney do you service?',
        a: 'We are based in Macquarie Park and work mostly close to home: Ryde, North Ryde, Eastwood, Epping, Beecroft and Pennant Hills, Chatswood, Lane Cove and Hunters Hill, and the Upper North Shore from Roseville to Wahroonga. Further afield, just ask.',
      },
      {
        q: 'Do you speak Mandarin?',
        a: 'Yes. Hao speaks both English and Mandarin, so you can talk through colours, preparation and the quote in whichever language you are more comfortable with, on the phone or on site.',
      },
      {
        q: 'Can you paint while my business stays open?',
        a: 'Absolutely. We offer flexible scheduling including early mornings, evenings, and weekends for commercial jobs. We stage work areas carefully so you can keep trading with minimal disruption.',
      },
      {
        q: 'Do you help with colour selection?',
        a: 'Yes, we provide complimentary colour consultations. We can bring sample swatches, apply test patches on your walls, and advise on colours that work best with your lighting and décor.',
      },
      {
        q: 'How do you handle strata repainting projects?',
        a: 'We coordinate everything — from posting resident notices and obtaining body corporate approvals to staging levels, protecting common areas, and ensuring safe access throughout the project.',
      },
      {
        q: 'What types of roofs can you paint?',
        a: 'We paint both tiled and metal roofs. Every roof job includes high-pressure washing, minor repairs, priming, and applying premium protective coatings designed to withstand Australian conditions.',
      },
      {
        q: 'How clean is the site during and after work?',
        a: 'Very clean. We protect all floors, furniture, and garden areas before starting. Drop sheets and masking are standard. At the end of each day we tidy the workspace, and on completion we remove all waste.',
      },
      {
        q: "What's included in a free quote?",
        a: 'Our quotes are fully itemised and cover surface preparation, materials, labour, and clean-up. There are no hidden fees. We also include an estimated timeline and warranty details.',
      },
      {
        q: 'Is the work guaranteed?',
        a: 'Yes. Every job comes with a 5-year workmanship warranty in writing. If something we did fails because of how we did it, such as peeling or flaking from poor preparation, we come back and fix it at no charge.',
      },
    ],
  },

  footer: {
    tagline: 'Residential & Commercial Painting Specialist',
    description:
      "Sydney painters delivering premium finishes for homes, businesses, and strata properties. Established in 2024 and based in Macquarie Park.",
    hours: 'Mon – Fri: 7 AM – 5 PM',
    location: 'Macquarie Park, NSW',
    servicesHeading: 'Services',
    areasHeading: 'Service Areas',
    quickLinksHeading: 'Quick Links',
    allAreas: 'All areas',
    quickLinks: {
      services: 'Services',
      process: 'Our Process',
      gallery: 'Project Gallery',
      testimonials: 'Testimonials',
      faq: 'FAQ',
      quote: 'Get Free Quote',
    },
    rights: 'All rights reserved.',
    abn: 'Serving Sydney since 2024',
  },

  request: {
    metaTitle: 'Get a Free Painting Quote | Polaris Painting & Decorating Sydney',
    thanksTitle: 'Thank You | Polaris Painting & Decorating Sydney',
    label: 'Free, no obligation',
    title: 'Request a free quote',
    lead:
      'Tell us a little about the job and we will come back to you within one business day to arrange a time to look and give you a written, itemised quote.',
    fields: {
      name: 'Your name',
      namePlaceholder: 'Jane Smith',
      phone: 'Phone',
      phonePlaceholder: '0400 000 000',
      email: 'Email',
      emailPlaceholder: 'jane@example.com',
      suburb: 'Suburb',
      suburbPlaceholder: 'Macquarie Park',
      service: 'What needs painting?',
      property: 'Property',
      choose: 'Choose one...',
      timing: 'When are you hoping to start?',
      message: 'About the job',
      messagePlaceholder:
        'Rooms or areas, inside or out, ceilings, doors and trims, any repairs, colours you have in mind...',
    },
    services: [
      'Residential Painting',
      'Commercial Painting',
      'Strata Unit Painting',
      'Roof Painting',
      'Garage Painting',
      'Not sure yet',
    ],
    property: ['House', 'Townhouse', 'Apartment or unit', 'Commercial', 'Strata building'],
    timing: ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just getting prices'],
    submit: 'Request my free quote',
    submitting: 'Sending...',
    fine: 'We only use your details to get back to you about your job.',
    error: 'Something went wrong sending that. Please try again, or call 0403 764 216.',
    botLabel: "Don't fill this out:",
    successTitle: 'Thank you!',
    successTitleNamed: (first: string) => `Thank you, ${first}!`,
    successBody:
      "We've got your request and will be in touch within one business day to arrange a time to have a look.",
    successBack: 'Back to the home page',
    nextHeading: 'What happens next',
    nextBold: ['We get in touch', 'We come and look', 'You get a written quote'],
    next: [
      ' within one business day.',
      ' at a time that suits you, and talk colours if you like.',
      ' with every area and the preparation spelt out. No surprises.',
    ],
    points: ['5-year workmanship warranty', 'Free colour consultation', 'On time, every time'],
    callHeading: 'Rather talk now?',
  },

  area: {
    promisesHeading: 'Every job comes with',
    promises: [
      { title: '5-year workmanship warranty', text: 'In writing, on every job.' },
      { title: 'The owner on every job', text: 'You deal with the person doing the work.' },
      { title: 'A written quote', text: 'Every area and the preparation spelt out.' },
      { title: 'Free colour consultation', text: 'We talk colours on site, at no charge.' },
    ],
    nearbyHeading: 'Nearby',
    allAreas: 'All areas',
    placeLabel: (name: string) => name,
    askTitle: (place: string) => `Painting in ${place}?`,
    askBody:
      "Tell us about the job and we'll come and have a look, then give you a written quote. Free and no obligation.",
    askQuote: 'Get a free quote',
    listCrumb: 'Based in Macquarie Park',
    listTitle: 'Areas we paint',
    listLead:
      'Polaris is based in Macquarie Park, so we work mostly close to home: Ryde, the Lower and Upper North Shore, and Epping and the Hills. Pick your suburb to see how we work there.',
    listElse: 'Not on the list? We take on jobs further afield too, so ask anyway.',
    listAskPlace: 'your area',
    crumb: 'Areas we paint',
    suburbTitle: (name: string) => `Painters in ${name}`,
    homesHeading: (name: string) => `The homes in ${name}`,
    approachHeading: 'How we paint them',
    focusHeading: (name: string) => `What we do most in ${name}`,
    nearbyLink: (name: string) => `Painters in ${name}`,
    getQuote: 'Get a free quote',
    regions: {
      Ryde: 'Ryde',
      'Upper North Shore': 'Upper North Shore',
      'Lower North Shore': 'Lower North Shore',
      'Hills and Epping': 'Hills and Epping',
    },
  },

  meta: {
    homeTitle: 'Polaris Painting & Decorating | Residential & Commercial Painting Specialist Sydney',
    homeDescription:
      'Polaris Painting & Decorating — residential and commercial painting across Sydney, based in Macquarie Park. Free written quotes and a 5-year workmanship warranty.',
    areasTitle: 'Painters near Macquarie Park | Ryde, North Shore & Epping | Polaris Painting',
    areasDescription:
      'House and apartment painting across Ryde, the North Shore and Epping, from a Macquarie Park painter. Free written quotes and a 5-year workmanship warranty.',
    quoteTitle: 'Get a Free Painting Quote | Polaris Painting & Decorating Sydney',
    quoteDescription:
      'Request a free, itemised painting quote in Sydney. We reply within one business day, visit at a time that suits you, and put every area and the preparation in writing.',
    suburbTitle: (name: string) => `Painters ${name} | House & Apartment Painting | Polaris Painting`,
    suburbDescription: (summary: string) => `${summary} Free written quotes, 5-year workmanship warranty.`,
    businessDescription:
      'Residential and commercial painting and decorating in Sydney. Based in Macquarie Park, serving Ryde, the North Shore, Epping and the Hills. Free written quotes, a 5-year workmanship warranty, and English and Mandarin spoken.',
  },

  langBanner: {
    text: '本网站有中文版本',
    action: '查看中文版',
    dismiss: 'Dismiss',
  },
};
