import React from 'react';
import { SITE, FORMS, ctaFor } from '../config.js';
import { Counter } from './Effects.jsx';
import {
  Store,
  ShoppingCart,
  Truck,
  TrendingUp,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

const CTAS = [
  {
    label: 'Onboard my store',
    subject: 'Seller onboarding — early access',
    form: FORMS.seller,
    cls: 'btn--accent',
  },
  {
    label: 'List B2B catalogue',
    subject: 'B2B catalogue listing — early access',
    form: FORMS.b2b,
    cls: 'btn--ghost',
  },
  {
    label: 'Join waitlist',
    subject: 'Customer waitlist — early access',
    form: FORMS.waitlist,
    cls: 'btn--ghost',
  },
];

const STATS = [
  { value: 25, suffix: '+', label: 'Store categories planned' },
  { value: 5000, suffix: '+', label: 'Stores — year one target' },
  { value: 100, suffix: '+', label: 'Cities on launch roadmap' },
  { value: 2, suffix: '', label: 'Commerce modes: B2C + B2B' },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner container">
        {/* Left: copy */}
        <div className="hero__copy">
          <span className="badge">{SITE.launchNote}</span>
          <h1>
            Your neighbourhood stores,{' '}
            <span className="grad">now online.</span>
          </h1>
          <p className="lead">
            Grossify is a hyperlocal marketplace launching across India. Local shops get a digital
            storefront and stream of nearby orders. Customers discover trusted stores around them.
            Businesses list catalogues for B2B buyers — all on one platform.
          </p>
          <div className="hero__ctas">
            {CTAS.map((c) => {
              const { href, external } = ctaFor(c.form, c.subject);
              return (
                <a
                  key={c.label}
                  className={`btn ${c.cls}`}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {c.label}
                </a>
              );
            })}
          </div>
          <p className="hero__note">
            Not launched yet — register interest now and be first in line when your city goes live.
          </p>
        </div>

        {/* Right: dashboard card mockup */}
        <div className="hero__visual" aria-hidden="true">
          <div className="dash-stack">
            {/* Card 1: Store stats */}
            <div className="dash-card dash-card--stats">
              <div className="dash-card__label">Store overview</div>
              <div className="dash-card__title">
                <Store size={18} />
                Sharma Kirana Store
              </div>
              <div className="dash-card__val">₹18,420</div>
              <div className="dash-card__row">Revenue this week</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                <span className="dash-card__pill dash-card__pill--orange">Storefront live</span>
                <span className="dash-card__pill dash-card__pill--green">
                  <CheckCircle2 size={10} style={{ display: 'inline', marginRight: 3 }} />
                  Verified
                </span>
              </div>
            </div>

            {/* Card 2: New order */}
            <div className="dash-card dash-card--order">
              <div className="dash-card__label">New order</div>
              <div className="dash-card__title">
                <ShoppingCart size={18} />
                Order #1042
              </div>
              <div className="dash-card__val">₹640</div>
              <div className="dash-card__row">Paid online · Routed to seller</div>
              <div style={{ marginTop: 10 }}>
                <span className="dash-card__pill dash-card__pill--blue">
                  <MapPin size={10} style={{ display: 'inline', marginRight: 3 }} />
                  2.4 km away
                </span>
              </div>
            </div>

            {/* Card 3: Delivery */}
            <div className="dash-card dash-card--delivery">
              <div className="dash-card__label">Delivery partner</div>
              <div className="dash-card__title">
                <Truck size={18} />
                Pickup assigned
              </div>
              <div className="dash-card__row">12 min ETA · Live tracking</div>
              <div style={{ marginTop: 10 }}>
                <span className="dash-card__pill dash-card__pill--green">
                  <TrendingUp size={10} style={{ display: 'inline', marginRight: 3 }} />
                  On the way
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bento grid */}
      <div className="stats container">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__value">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
