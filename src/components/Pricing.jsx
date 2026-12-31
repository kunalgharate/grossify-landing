import React from 'react';
import { SELLER_PLANS, B2B_PLANS, FORMS, ctaFor } from '../config.js';
import { SectionHeading } from './Sections.jsx';

function PlanCard({ plan, formKey, emailSubject }) {
  const { href, external } = ctaFor(FORMS[formKey], emailSubject);
  return (
    <div className={`plan reveal ${plan.highlight ? 'plan--hot' : ''}`}>
      {plan.badge && <span className="plan__flag">{plan.badge}</span>}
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
      <a
        className="btn btn--full"
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        Register interest
      </a>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="section container" id="pricing">
      <SectionHeading
        kicker="Plans"
        title="Simple pricing for every stage"
        sub="Early-access launch pricing. The higher your plan, the more daily orders we route to you and the better your placement in search results."
      />

      {/* B2C Seller Plans */}
      <div className="pricing-block reveal">
        <div className="pricing-block__header">
          <span className="pricing-block__icon">🏬</span>
          <div>
            <h3 className="pricing-block__title">Seller plans</h3>
            <p className="pricing-block__sub">For local stores selling to consumers (B2C)</p>
          </div>
        </div>
        <div className="grid grid--plans-4">
          {SELLER_PLANS.map((p) => (
            <PlanCard
              key={p.name}
              plan={p}
              formKey="seller"
              emailSubject={`${p.name} seller plan — early access`}
            />
          ))}
        </div>
      </div>

      {/* B2B Company Plans */}
      <div className="pricing-block reveal">
        <div className="pricing-block__header">
          <span className="pricing-block__icon">🏭</span>
          <div>
            <h3 className="pricing-block__title">B2B plans</h3>
            <p className="pricing-block__sub">For companies, manufacturers and distributors</p>
          </div>
        </div>
        <div className="grid grid--plans-3">
          {B2B_PLANS.map((p) => (
            <PlanCard
              key={p.name}
              plan={p}
              formKey="b2b"
              emailSubject={`${p.name} B2B plan — early access`}
            />
          ))}
        </div>
      </div>

      <p className="fineprint reveal">
        All plans include a digital storefront, catalogue management and lead notifications. Order
        caps refresh daily. Commissions and delivery terms apply per sale as published at launch.
      </p>
    </section>
  );
}
