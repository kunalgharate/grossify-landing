import React from 'react';
import {
  Store,
  BookOpen,
  MapPin,
  Receipt,
  Star,
  Tag,
  Megaphone,
  BarChart2,
  Users,
  Search,
  ArrowUpDown,
  Zap,
  Truck,
  Gift,
  ShieldCheck,
  Factory,
  LayoutGrid,
  Mail,
  Building2,
  Link2,
  Image,
  Smartphone,
  Filter,
  Coins,
  Clock,
  Route,
  Rocket,
} from 'lucide-react';

// Map string icon names → lucide components
const ICON_MAP = {
  storefront: Store,
  catalog: BookOpen,
  pin: MapPin,
  receipt: Receipt,
  star: Star,
  tag: Tag,
  megaphone: Megaphone,
  chart: BarChart2,
  users: Users,
  search: Search,
  compare: ArrowUpDown,
  bolt: Zap,
  truck: Truck,
  gift: Gift,
  shield: ShieldCheck,
  factory: Factory,
  grid: LayoutGrid,
  mail: Mail,
  building: Building2,
  link: Link2,
  poster: Image,
  smartphone: Smartphone,
  funnel: Filter,
  coins: Coins,
  clock: Clock,
  route: Route,
  rocket: Rocket,
};

function LucideIcon({ name, size = 24 }) {
  const Comp = ICON_MAP[name] || Star;
  return <Comp size={size} strokeWidth={1.6} />;
}

export function SectionHeading({ kicker, title, sub, center = true }) {
  return (
    <div className={`section-head reveal ${center ? 'section-head--center' : ''}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

/**
 * Renders features as an alternating left/right 2-col layout.
 * Features are grouped in pairs: even-index = primary (big), odd-index = secondary (sub-list).
 * If fewer features remain at the end, they render as standalone rows.
 */
export function FeatureGrid({ kicker, title, sub, features, id }) {
  // Group features into chunks of 3: [primary, ...sub-items (up to 2)]
  const rows = [];
  let i = 0;
  let rowIdx = 0;
  while (i < features.length) {
    const primary = features[i];
    // Grab the next 2 as sub-items
    const subs = features.slice(i + 1, i + 3);
    rows.push({ primary, subs, flip: rowIdx % 2 === 1 });
    i += 1 + subs.length;
    rowIdx++;
  }

  return (
    <section className="feature-section container" id={id}>
      <SectionHeading kicker={kicker} title={title} sub={sub} />
      {rows.map(({ primary, subs, flip }, ri) => (
        <div
          key={primary.title}
          className={`feature-row reveal ${flip ? 'feature-row--flip' : ''}`}
        >
          {/* Primary feature — big editorial style */}
          <div className="feature-copy">
            <div className="feature-num">0{ri + 1}</div>
            <div className="feature-icon-wrap">
              <LucideIcon name={primary.icon} size={26} />
            </div>
            <h3>{primary.title}</h3>
            <p>{primary.text}</p>
          </div>

          {/* Sub-features stacked on the right */}
          <div className="feature-list">
            {subs.map((sf) => (
              <div className="feature-item" key={sf.title}>
                <div className="feature-item__icon">
                  <LucideIcon name={sf.icon} size={20} />
                </div>
                <div>
                  <div className="feature-item__title">{sf.title}</div>
                  <p className="feature-item__text">{sf.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      n: '01',
      title: 'Onboard in minutes',
      text: 'Register your store, add your shop details and categories — our team helps you go live.',
    },
    {
      n: '02',
      title: 'Build your catalogue',
      text: 'List products with photos, prices and stock. Showcase everything you sell, digitised.',
    },
    {
      n: '03',
      title: 'Get discovered nearby',
      text: 'Customers and businesses within your delivery radius find your store on Grossify.',
    },
    {
      n: '04',
      title: 'Receive orders & leads',
      text: 'Orders and buyer enquiries are routed straight to you — grow daily with higher plans.',
    },
  ];
  return (
    <section className="section container" id="how">
      <SectionHeading
        kicker="How it works"
        title="From your shop counter to online orders"
        sub="Four steps. No website, no app development, no tech skills needed."
      />
      <div className="hiw-grid">
        {steps.map((s) => (
          <div className="step reveal" key={s.n}>
            <span className="step__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SellersSection() {
  const features = [
    {
      icon: 'storefront',
      title: 'Storefront without a website',
      text: 'A complete online shop page for your store — photos, categories, timings, location and contact — set up for you.',
    },
    {
      icon: 'catalog',
      title: 'Full product catalogue',
      text: 'Showcase your entire inventory with images, prices and stock. Update anytime from a simple dashboard.',
    },
    {
      icon: 'pin',
      title: 'Nearby buyer discovery',
      text: 'Your store surfaces to customers searching within your delivery radius — people who can actually buy from you today.',
    },
    {
      icon: 'receipt',
      title: 'Orders routed to you',
      text: 'Receive genuine orders and purchase enquiries from nearby buyers. Plan-based daily order limits that scale with you.',
    },
    {
      icon: 'star',
      title: 'Plan-based visibility',
      text: 'Free stores get discovered and start earning. Higher plans widen your radius, boost placement and raise daily order caps.',
    },
    {
      icon: 'tag',
      title: 'Offers & promotions',
      text: 'Run discounts, deals and festive campaigns visible to every nearby customer browsing Grossify.',
    },
    {
      icon: 'megaphone',
      title: 'Marketing toolkit',
      text: 'Shareable store links, product links, campaign creatives and WhatsApp-friendly promos to bring your regulars online.',
    },
    {
      icon: 'chart',
      title: 'Insights that matter',
      text: 'See views, enquiries, orders and best sellers — know exactly what your neighbourhood wants.',
    },
    {
      icon: 'users',
      title: 'Hands-on onboarding',
      text: 'Our local team photographs, lists and organises your first catalogue so you start selling from day one.',
    },
  ];
  return (
    <FeatureGrid
      id="sellers"
      kicker="For local stores & sellers"
      title="We bring the internet to your shop"
      sub="You focus on running your store. Grossify handles discovery, orders, leads and the marketing toolkit."
      features={features}
    />
  );
}

export function CustomersSection() {
  const features = [
    {
      icon: 'search',
      title: 'Discover stores near you',
      text: 'Search "grocery near me", "pharmacy near me" — see trusted local shops around your location.',
    },
    {
      icon: 'compare',
      title: 'Compare before you buy',
      text: 'Browse products and prices across nearby stores and pick the best deal close to you.',
    },
    {
      icon: 'bolt',
      title: 'Fast local ordering',
      text: 'Order from neighbourhood shops and get deliveries fulfilled fast, or pick up yourself.',
    },
    {
      icon: 'truck',
      title: 'Live order tracking',
      text: 'Track your order and delivery status in real time from the store to your doorstep.',
    },
    {
      icon: 'gift',
      title: 'Local-only offers',
      text: 'Festive deals and store promotions you will not find on big marketplaces.',
    },
    {
      icon: 'shield',
      title: 'Shops you already trust',
      text: 'Buy from the same neighbourhood stores you have always known — now online.',
    },
  ];
  return (
    <FeatureGrid
      id="b2c"
      kicker="For customers (B2C)"
      title="Every store in your neighbourhood, one app"
      sub="Shop hyperlocal: discover, compare, order and track — while supporting the shops around you."
      features={features}
    />
  );
}

export function B2BSection() {
  const features = [
    {
      icon: 'factory',
      title: 'Built for manufacturers & distributors',
      text: 'Companies, brands, wholesalers and producers can list their entire product range — thousands of SKUs — on Grossify.',
    },
    {
      icon: 'grid',
      title: 'Mass catalogue listing',
      text: 'Upload your full B2B catalogue with specifications, images and categories. Buyers browse your whole range in one place.',
    },
    {
      icon: 'search',
      title: 'Discovered by B2B buyers',
      text: 'Retailers, resellers and businesses looking for suppliers nearby or across cities find and shortlist your products.',
    },
    {
      icon: 'mail',
      title: 'Bulk & purchase enquiries',
      text: 'Buyers send enquiries directly to your company. You quote, negotiate and close — Grossify routes the lead to you.',
    },
    {
      icon: 'building',
      title: 'Company profile page',
      text: 'A verified business page with your brand, catalogue, categories, cities served and contact channels.',
    },
    {
      icon: 'link',
      title: 'B2C + B2B in one platform',
      text: 'Sell to end consumers and supply to business buyers from the same Grossify presence as you scale.',
    },
  ];
  return (
    <FeatureGrid
      id="b2b"
      kicker="For business (B2B)"
      title="Thousands of companies. Thousands of products. One marketplace."
      sub="Grossify is not just a shopping app — it is also where businesses list products and get found by real buyers."
      features={features}
    />
  );
}

export function MarketingSection() {
  const features = [
    {
      icon: 'link',
      title: 'Shareable store & product links',
      text: 'Every store and product gets a link that opens straight in the app — share anywhere, including WhatsApp.',
    },
    {
      icon: 'poster',
      title: 'Campaign creatives',
      text: 'Generate posters and promo cards for your store and offers to post on social media or print for your counter.',
    },
    {
      icon: 'star',
      title: 'Promoted placement',
      text: 'Pro and Premium stores appear ahead of others in search and category results in their area.',
    },
    {
      icon: 'smartphone',
      title: 'Customer reach tools',
      text: 'Broadcast offers and new arrivals to nearby buyers so your regulars never miss a deal.',
    },
    {
      icon: 'funnel',
      title: 'Lead & enquiry capture',
      text: 'Every view, enquiry and order is captured with the buyer details you need to follow up.',
    },
    {
      icon: 'chart',
      title: 'Growth analytics',
      text: 'One dashboard for views, leads, orders and repeat buyers — measure what actually grows your store.',
    },
  ];
  return (
    <FeatureGrid
      id="marketing"
      kicker="Marketing toolkit"
      title="Marketing tools to capture and convert"
      sub="A marketplace is only useful if it brings you buyers. Grossify ships with the toolkit to find them and keep them."
      features={features}
    />
  );
}

export function DeliverySection() {
  const features = [
    {
      icon: 'coins',
      title: 'Earn per delivery',
      text: 'Get paid for every order you pick up and deliver in your zone — fair per-trip earnings with transparent payouts.',
    },
    {
      icon: 'clock',
      title: 'Flexible hours',
      text: 'Choose your zone and working hours. Full-time or part-time — you decide when to go online.',
    },
    {
      icon: 'route',
      title: 'Any vehicle, any city',
      text: 'Bike, scooter, cycle or EV — register with the vehicle you have and deliver in your own neighbourhood.',
    },
    {
      icon: 'smartphone',
      title: 'Simple partner app',
      text: 'Get assigned pickups, navigate, deliver and track earnings from a partner app built for speed.',
    },
    {
      icon: 'pin',
      title: 'Steady local demand',
      text: 'Orders come from neighbourhood stores nearby — short trips, repeat lanes, predictable earnings.',
    },
    {
      icon: 'rocket',
      title: 'Founding partner status',
      text: 'Sign up during early access to get priority onboarding and founding-partner benefits at launch.',
    },
  ];
  return (
    <FeatureGrid
      id="partners"
      kicker="For delivery partners"
      title="Deliver for your neighbourhood, earn on your schedule"
      sub="Grossify connects neighbourhood stores to nearby customers — and needs local delivery partners to make it happen."
      features={features}
    />
  );
}

export function FeaturesOverview() {
  const features = [
    {
      icon: 'ShoppingCart',
      title: 'Online orders & sales',
      text: 'Accept orders from customers online and sell your products through the Grossify marketplace — directly from your store.',
    },
    {
      icon: 'Monitor',
      title: 'Point of sale (POS)',
      text: 'A full in-store POS system to process walk-in sales, generate bills, and manage cash and digital payments.',
    },
    {
      icon: 'Receipt',
      title: 'Restaurant billing',
      text: 'Table management, KOT (kitchen order tickets), itemised billing, and GST-compliant invoices for restaurants and food outlets.',
    },
    {
      icon: 'Package',
      title: 'Inventory management',
      text: 'Track your full stock in real time. Set reorder levels, get low-stock alerts, and never run out of your bestsellers.',
    },
    {
      icon: 'TrendingDown',
      title: 'Loss & shrinkage tracking',
      text: 'Monitor wastage, theft, and shrinkage. Know exactly where your stock losses are happening and act on them.',
    },
    {
      icon: 'BarChart2',
      title: 'Stock reports',
      text: 'Daily, weekly, and monthly stock reports — fast-moving items, dead stock, margin analysis, and profitability at a glance.',
    },
    {
      icon: 'Scan',
      title: 'Barcode scanner support',
      text: 'Compatible with standard USB and Bluetooth barcode scanners. Scan to add items, check prices, or update stock instantly.',
    },
    {
      icon: 'Printer',
      title: 'Thermal printer support',
      text: 'Print receipts and bills on any thermal or dot-matrix printer. Works with 58mm and 80mm receipt printers out of the box.',
    },
    {
      icon: 'Truck',
      title: 'Direct supplier ordering',
      text: 'Order stock directly from your suppliers through the Grossify portal — no calls, no paperwork, everything tracked digitally.',
    },
  ];

  return (
    <section className="section container" id="features">
      <div className="section-head reveal">
        <span className="kicker">Everything included</span>
        <h2>One platform for your entire store</h2>
        <p className="sub">
          Grossify is not just a marketplace. It is a complete store operating system — POS, billing,
          inventory, supplier ordering, and online sales, all in one place.
        </p>
      </div>
      <div className="features-overview-grid">
        {features.map((f, i) => (
          <div className="fo-card reveal" key={f.title}>
            <div className="fo-card__icon">
              <LucideIcon name={f.icon} size={22} />
            </div>
            <div>
              <div className="fo-card__title">{f.title}</div>
              <p className="fo-card__text">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
