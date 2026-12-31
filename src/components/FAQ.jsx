import React from 'react';
import { SectionHeading } from './Sections.jsx';

const FAQS = [
  {
    q: 'What is Grossify?',
    a: 'Grossify is a hyperlocal, multi-vendor marketplace for India. Local stores list their products online, nearby customers discover and order from them, businesses list B2B catalogues for buyers, and delivery partners fulfil the last mile — all on one platform.',
  },
  {
    q: 'Is Grossify launched yet?',
    a: 'Not yet. This is the coming-soon site. Register interest as a seller, B2B company, delivery partner or customer, and we will reach out the moment your city goes live.',
  },
  {
    q: 'What do sellers get for free?',
    a: 'A digital storefront, a product catalogue, discovery among nearby buyers and up to 10 orders per day — at zero cost. Upgrade any time for higher daily order caps, wider reach and better placement.',
  },
  {
    q: 'How do the plans differ?',
    a: 'Plans mainly change how many orders we route to your store each day, your visibility in search and category pages, and the marketing tools included. Free covers getting started (up to 10 orders/day); Basic, Pro and Premium are for stores that want more volume and reach.',
  },
  {
    q: 'What does Grossify offer B2B companies?',
    a: 'Manufacturers, distributors and wholesalers can list their full product catalogues — thousands of SKUs — with a verified company profile. Business buyers discover your products and send bulk or purchase enquiries straight to you.',
  },
  {
    q: 'What do delivery partners earn?',
    a: 'Partners are paid per delivered order within their zone, with flexible hours and their own vehicle. Sign up during early access for founding-partner priority at launch.',
  },
  {
    q: 'What happens to the details I submit in a form?',
    a: 'Your responses are stored securely in our registration sheet and used only to contact you about Grossify early access. We never sell your data.',
  },
  {
    q: 'Which cities launch first?',
    a: 'Launch cities are being finalised. The waitlist and partner forms ask for your city so we can prioritise areas with the most demand.',
  },
];

export default function FAQ() {
  return (
    <section className="section container container--narrow" id="faq">
      <SectionHeading kicker="FAQ" title="Questions, answered" />
      <div className="faqs">
        {FAQS.map((f) => (
          <details className="faq reveal" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
