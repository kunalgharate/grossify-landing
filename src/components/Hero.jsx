import React from 'react';
import { SITE, FORMS, ctaFor } from '../config.js';
import { Counter } from './Effects.jsx';
import Icon from './Icon.jsx';

const CTAS = [
  {
    label: 'Onboard my store',
    subject: 'Seller onboarding — early access',
    form: FORMS.seller,
    cls: 'btn--accent',
  },
  {
    label: 'List my B2B catalogue',
    subject: 'B2B catalogue listing — early access',
    form: FORMS.b2b,
    cls: 'btn--ghost',
  },
  {
    label: 'Join customer waitlist',
    subject: 'Customer waitlist — early access',
    form: FORMS.waitlist,
    cls: 'btn--ghost',
  },
];

const STATS = [
  { value: 25, suffix: '+', label: 'Store categories planned' },
  { value: 5000, suffix: '+', label: 'Store onboarding target, year one' },
  { value: 100, suffix: '+', label: 'Cities on the launch roadmap' },
  { value: 2, suffix: '', label: 'Commerce modes — B2C and B2B' },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner container">
        <div className="hero__copy">
          <span className="badge pulse">{SITE.launchNote}</span>
          <h1>
            Your neighbourhood stores,
            <br />
            <span className="grad">now online.</span>
          </h1>
          <p className="lead">
            Grossify is a hyperlocal marketplace launching soon across India. Local shops get a
            digital storefront and a stream of nearby orders and leads. Customers discover trusted
            stores around them. Businesses list full catalogues for B2B buyers — all on one
            platform.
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
            The product is not launched yet — register interest now and be first in line when your
            city goes live.
          </p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="stack3d">
            <div className="card3d card3d--store float-a">
              <div className="card3d__head"><Icon name="storefront" /><span>Local Store</span></div>
              <div className="card3d__row">Kirana · Grocery · Daily needs</div>
              <div className="card3d__row muted">2.4 km away · Open now</div>
              <div className="card3d__tag">Storefront live</div>
            </div>
            <div className="card3d card3d--order float-b">
              <div className="card3d__head"><Icon name="receipt" /><span>New order</span></div>
              <div className="card3d__row">Order #1042 · ₹640</div>
              <div className="card3d__row muted">Routed to seller · Paid online</div>
              <div className="card3d__tag accent">Orders &amp; leads</div>
            </div>
            <div className="card3d card3d--delivery float-c">
              <div className="card3d__head"><Icon name="truck" /><span>Delivery partner</span></div>
              <div className="card3d__row">Pickup assigned · 12 min ETA</div>
              <div className="card3d__row muted">Live tracking on the map</div>
              <div className="card3d__tag blue">Hyperlocal fulfilment</div>
            </div>
            <div className="card3d card3d--b2b float-d">
              <div className="card3d__head"><Icon name="factory" /><span>B2B catalogue</span></div>
              <div className="card3d__row">1,200+ SKUs listed</div>
              <div className="card3d__row muted">Manufacturer · Bulk enquiries</div>
              <div className="card3d__tag gold">Verified seller</div>
            </div>
          </div>
        </div>
      </div>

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
