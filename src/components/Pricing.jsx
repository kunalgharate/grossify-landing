import React, { useState } from 'react';
import { SELLER_PLANS, B2B_PLANS, FORMS, ctaFor } from '../config.js';
import { SectionHeading } from './Sections.jsx';

function PlanCard({ plan }) {
  const cta = ctaFor(FORMS.seller, `${plan.name} plan — seller early access`);
  return (
    <div className={`plan reveal ${plan.highlight ? 'plan--hot' : ''}`}>
      {plan.highlight && <span className="plan__flag">Most popular</span>}
      <h3>{plan.name}</h3>
      <div className="plan__price">
        <span className="plan__amount">{plan.price}</span>
        <span className="plan__cadence">{plan.cadence}</span>
      </div>
      <p className="plan__blurb">{plan.blurb}</p>
      <ul>
        {plan.features.map((f) => (
          <li key={f}>✓ {f}</li>
        ))}
      </ul>
      <a className="btn btn--full" href={cta.href}>
        Register interest
      </a>
    </div>
  );
}

export default function Pricing() {
  const [mode, setMode] = useState('seller');
  const plans = mode === 'seller' ? SELLER_PLANS : B2B_PLANS;

  return (
    <section className="section container" id="pricing">
      <SectionHeading
        kicker="Plans"
        title="Start free. Scale as orders grow."
        sub="Launch pricing for early-access partners — final numbers may change at launch. The higher your plan, the more daily orders we route to you and the better your placement."
      />
      <div className="toggle reveal">
        <button
          type="button"
          className={`toggle__btn ${mode === 'seller' ? 'is-active' : ''}`}
          onClick={() => setMode('seller')}
        >
          Seller plans (B2C stores)
        </button>
        <button
          type="button"
          className={`toggle__btn ${mode === 'b2b' ? 'is-active' : ''}`}
          onClick={() => setMode('b2b')}
        >
          B2B plans (companies)
        </button>
      </div>
      <div className={`grid grid--plans mode-${mode}`}>
        {plans.map((p) => (
          <PlanCard key={p.name} plan={p} />
        ))}
      </div>
      <p className="fineprint reveal">
        All plans include a digital storefront, catalogue management and lead notifications. Order
        caps refresh daily. Commissions and delivery terms apply per sale as published at launch.
      </p>
    </section>
  );
}
