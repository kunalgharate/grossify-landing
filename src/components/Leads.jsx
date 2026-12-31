import React from 'react';
import { FORMS, ctaFor, mailtoFor } from '../config.js';
import { SectionHeading } from './Sections.jsx';
import Icon from './Icon.jsx';

const CARDS = [
  {
    title: 'Sell on Grossify',
    icon: 'storefront',
    text: 'Own a local store? Get a storefront, a catalogue and orders from nearby customers.',
    ctaLabel: 'Seller registration form',
    form: FORMS.seller,
    subject: 'Seller onboarding — early access',
    accent: 'card--green',
  },
  {
    title: 'List your B2B catalogue',
    icon: 'factory',
    text: 'Companies and distributors: list thousands of products and receive buyer enquiries.',
    ctaLabel: 'B2B registration form',
    form: FORMS.b2b,
    subject: 'B2B catalogue listing — early access',
    accent: 'card--blue',
  },
  {
    title: 'Deliver with Grossify',
    icon: 'route',
    text: 'Earn on your schedule delivering for neighbourhood stores in your own zone.',
    ctaLabel: 'Delivery partner form',
    form: FORMS.deliveryPartner,
    subject: 'Delivery partner — early access',
    accent: 'card--amber',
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
      <div className="grid grid--3">
        {CARDS.map((c) => {
          const { href, external } = ctaFor(c.form, c.subject);
          return (
            <div className={`card card--lead reveal ${c.accent}`} key={c.title}>
              <div className="card__icon" aria-hidden="true">
                <Icon name={c.icon} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a className="btn btn--full" href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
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
            <a className="btn btn--accent" href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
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
