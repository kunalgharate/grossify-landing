import React from 'react';
import { FORMS, ctaFor, mailtoFor } from '../config.js';
import { SectionHeading } from './Sections.jsx';
import { Store, Factory, Route } from 'lucide-react';

const CARDS = [
  {
    title: 'Sell on Grossify',
    Icon: Store,
    text: 'Own a local store? Get a storefront, a catalogue and orders from nearby customers.',
    ctaLabel: 'Seller registration →',
    form: FORMS.seller,
    subject: 'Seller onboarding — early access',
    mod: '',
  },
  {
    title: 'List your B2B catalogue',
    Icon: Factory,
    text: 'Companies and distributors: list thousands of products and receive buyer enquiries.',
    ctaLabel: 'B2B registration →',
    form: FORMS.b2b,
    subject: 'B2B catalogue listing — early access',
    mod: 'lead-card--blue',
  },
  {
    title: 'Deliver with Grossify',
    Icon: Route,
    text: 'Earn on your schedule delivering for neighbourhood stores in your own zone.',
    ctaLabel: 'Delivery partner form →',
    form: FORMS.deliveryPartner,
    subject: 'Delivery partner — early access',
    mod: 'lead-card--amber',
  },
];

export default function Leads() {
  return (
    <section className="section container" id="leads">
      <SectionHeading
        kicker="Early access"
        title="Pick your lane — we will get in touch"
        sub="Fill the short form for your role. Responses are recorded in our lead sheets and our team contacts you before your city launches."
      />

      <div className="leads-grid">
        {CARDS.map((c) => {
          const { href, external } = ctaFor(c.form, c.subject);
          return (
            <div className={`lead-card reveal ${c.mod}`} key={c.title}>
              <div className="lead-card__icon" aria-hidden="true">
                <c.Icon size={26} strokeWidth={1.6} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a
                className="btn btn--full"
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {c.ctaLabel}
              </a>
            </div>
          );
        })}
      </div>

      <div className="waitlist reveal">
        <div>
          <h3>Customer waitlist</h3>
          <p>
            Want to shop your neighbourhood on Grossify first? Join the waitlist and tell us your
            city.
          </p>
        </div>
        {(() => {
          const { href, external } = ctaFor(FORMS.waitlist, 'Customer waitlist — early access');
          return (
            <a
              className="btn btn--accent"
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              Join the waitlist
            </a>
          );
        })()}
      </div>

      <p className="fineprint">
        Prefer email? Write to{' '}
        <a href={mailtoFor('Grossify early access')}>hello@grossify.in</a> with your name, phone,
        city and what you would like to do on Grossify.
      </p>
    </section>
  );
}
