// ---------------------------------------------------------------------------
// Grossify landing site — single place to edit copy, links and plan details.
// Fill FORMS.* URLs after creating the Google / Microsoft Forms, and every
// "Register interest" button on the site will point there automatically.
// ---------------------------------------------------------------------------

export const SITE = {
  brand: 'Grossify',
  domain: 'grossify.in',
  tagline: 'Your neighbourhood stores, now online.',
  email: 'hello@grossify.in',
  launchNote: 'Launching soon — early access is open',
};

// Lead-capture forms. Paste the share URLs of your Google/Microsoft Forms here.
// Until set, buttons fall back to a pre-filled email so no lead is lost.
export const FORMS = {
  seller: '', // local store / seller onboarding form
  deliveryPartner: '', // delivery partner sign-up form
  b2b: '', // B2B company catalogue listing form
  waitlist: '', // customer / buyer early-access form
  contact: '', // general contact form (optional)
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
    blurb: 'Get online, build your catalogue and start collecting leads.',
    highlight: false,
    badge: null,
    features: [
      'Digital storefront page',
      'Product catalogue (up to 50 items)',
      'Up to 5 orders per day',
      'Discovery in your local radius',
      'Lead & enquiry notifications',
    ],
  },
  {
    name: 'Basic',
    price: '₹99',
    cadence: 'per month',
    blurb: 'More daily orders and a wider reach for growing stores.',
    highlight: false,
    badge: null,
    features: [
      'Everything in Free',
      'Up to 20 orders per day',
      'Wider discovery radius',
      'Offer & discount campaigns',
      'WhatsApp share links',
    ],
  },
  {
    name: 'Pro',
    price: '₹499',
    cadence: 'per month',
    blurb: 'Priority placement and full marketing tools to scale fast.',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Everything in Basic',
      'Up to 100 orders per day',
      'Priority search & category placement',
      'Full marketing toolkit',
      'Sales analytics dashboard',
    ],
  },
  {
    name: 'Premium',
    price: '₹2,999',
    cadence: 'per month',
    blurb: 'Maximum reach, B2C + B2B presence, dedicated support.',
    highlight: false,
    badge: 'Best value',
    features: [
      'Everything in Pro',
      'Unlimited orders per day',
      'Top promoted placement',
      'B2C + B2B combined presence',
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
    price: '₹499',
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
