// ---------------------------------------------------------------------------
// Grossify landing site — single place to edit copy, links and plan details.
// Fill FORMS.* URLs after creating the Google / Microsoft Forms, and every
// "Register interest" button on the site will point there automatically.
// ---------------------------------------------------------------------------

export const SITE = {
  brand: 'Grossify',
  domain: 'getgrossify.com',
  tagline: 'Your neighbourhood stores, now online.',
  email: 'hello@getgrossify.in',
  launchNote: 'Launching soon — early access is open',
};

// Lead-capture forms. Paste the share URLs of your Google/Microsoft Forms here.
// Until set, buttons fall back to a pre-filled email so no lead is lost.
export const FORMS = {
  seller: 'https://forms.gle/YABCxampleDummy1',
  deliveryPartner: 'https://forms.gle/YABCxampleDummy1',
  b2b: 'https://forms.gle/YABCxampleDummy1',
  waitlist: 'https://forms.gle/YABCxampleDummy1',
  contact: 'https://forms.gle/YABCxampleDummy1',
};

export const mailtoFor = (subject, body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`;

export const ctaFor = (formUrl, emailSubject) =>
  formUrl && formUrl.startsWith('http')
    ? { href: formUrl, external: true }
    : { href: mailtoFor(emailSubject), external: false };

// ----------------------------- Pricing plans ------------------------------
// Numbers below are launch-offer copy for the coming-soon page; adjust freely.
// Order quotas describe orders routed to a store per day under each plan.

export const SELLER_PLANS = [
  {
    name: 'Free',
    price: '₹0',
    cadence: 'forever',
    blurb: 'Get online, build your catalogue and start collecting leads — no cost.',
    highlight: false,
    badge: null,
    features: [
      'Digital storefront page',
      'Product catalogue (up to 50 items)',
      'Up to 5 orders per day',
      'Discovery in your local radius',
      'Lead & enquiry notifications',
      'No free deliveries',
    ],
  },
  {
    name: 'Basic',
    price: '₹99',
    cadence: 'per month',
    blurb: 'More daily orders with free deliveries included.',
    highlight: false,
    badge: null,
    features: [
      'Everything in Free',
      'Up to 10 orders per day',
      '5 free deliveries per month',
      'Wider discovery radius',
      'Offer & discount campaigns',
      'WhatsApp share links',
    ],
  },
  {
    name: 'Pro',
    price: '₹499',
    cadence: 'per month',
    blurb: 'Grow faster with priority visibility and more deliveries.',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Everything in Basic',
      'Up to 50 orders per day',
      '30 free deliveries per month',
      'Priority search & category placement',
      'Full marketing toolkit',
      'Sales analytics dashboard',
    ],
  },
  {
    name: 'Premium',
    price: '₹2,999',
    cadence: 'per month',
    blurb: 'Maximum reach, unlimited products, 100 free deliveries.',
    highlight: false,
    badge: 'Best value',
    features: [
      'Everything in Pro',
      'Up to 100 orders per day',
      '100 free deliveries per month',
      'Unlimited product listings',
      'Top promoted placement',
      'Dedicated onboarding manager',
    ],
  },
];

export const B2B_PLANS = [
  {
    name: 'Starter',
    price: '₹99',
    cadence: 'per month',
    blurb: 'List your company catalogue and start receiving buyer enquiries.',
    highlight: false,
    badge: null,
    features: [
      'Company profile page',
      'Up to 100 product listings',
      'Buyer enquiries routed to you',
      'Category & location discovery',
    ],
  },
  {
    name: 'Growth',
    price: '₹2,999',
    cadence: 'per month',
    blurb: 'Deeper catalogue, priority listing, verified badge.',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Everything in Starter',
      'Up to 2,000 product listings',
      'Priority listing in search results',
      'Verified company badge',
      'Enquiry analytics dashboard',
    ],
  },
  {
    name: 'Enterprise',
    price: '₹2,999',
    cadence: 'per month',
    blurb: 'Multi-city presence, unlimited catalogue, dedicated account manager.',
    highlight: false,
    badge: null,
    features: [
      'Everything in Growth',
      'Unlimited product listings',
      'Multi-city / multi-branch profiles',
      'Dedicated account manager',
      'Custom marketing campaigns',
    ],
  },
];
