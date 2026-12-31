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
    blurb: 'Get online and start receiving orders — no cost.',
    highlight: false,
    features: [
      'Digital storefront for your store',
      'Product showcase catalogue',
      'Up to 10 orders per day',
      'Discovery within your local radius',
      'Lead notifications for every enquiry',
    ],
  },
  {
    name: 'Basic',
    price: '₹499',
    cadence: 'per month',
    blurb: 'For stores ready for steady daily orders.',
    highlight: false,
    features: [
      'Everything in Free',
      'Up to 30 orders per day',
      'Wider discovery radius',
      'Offer & promotion campaigns',
      'Starter marketing toolkit',
    ],
  },
  {
    name: 'Pro',
    price: '₹1,299',
    cadence: 'per month',
    blurb: 'Grow faster with priority visibility.',
    highlight: true,
    features: [
      'Everything in Basic',
      'Up to 100 orders per day',
      'Priority placement in search & category pages',
      'Full marketing tools suite',
      'Sales analytics & insights dashboard',
    ],
  },
  {
    name: 'Premium',
    price: '₹2,999',
    cadence: 'per month',
    blurb: 'Maximum reach, B2C + B2B, hands-on support.',
    highlight: false,
    features: [
      'Everything in Pro',
      'Unlimited orders per day',
      'Top promoted placement in your area',
      'B2C + B2B presence for your store',
      'Dedicated onboarding manager',
    ],
  },
];

export const B2B_PLANS = [
  {
    name: 'B2B Starter',
    price: '₹999',
    cadence: 'per month',
    blurb: 'Put your company catalogue in front of nearby buyers.',
    highlight: false,
    features: [
      'Company profile page',
      'Catalogue listing up to 500 products',
      'Buyer enquiries routed to you',
      'Category & location discovery',
    ],
  },
  {
    name: 'B2B Growth',
    price: '₹2,499',
    cadence: 'per month',
    blurb: 'For manufacturers and distributors with deep catalogues.',
    highlight: true,
    features: [
      'Everything in Starter',
      'Catalogue listing up to 5,000 products',
      'Priority listing in buyer search results',
      'Verified company badge',
      'Enquiry analytics dashboard',
    ],
  },
  {
    name: 'B2B Enterprise',
    price: 'Custom',
    cadence: 'annual',
    blurb: 'Multi-city presence with a dedicated account manager.',
    highlight: false,
    features: [
      'Unlimited catalogue listings',
      'Multi-city / multi-branch profiles',
      'Dedicated account manager',
      'Custom marketing campaigns',
    ],
  },
];
