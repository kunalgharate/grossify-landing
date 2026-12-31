import React, { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import {
  HowItWorks,
  SellersSection,
  CustomersSection,
  B2BSection,
  MarketingSection,
  DeliverySection,
} from './components/Sections.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import Leads from './components/Leads.jsx';
import Footer from './components/Footer.jsx';
import { ParticleField } from './components/Effects.jsx';

function Marquee() {
  const cats = [
    'Kirana & Grocery',
    'Pharmacy',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Hardware',
    'Bakery',
    'Restaurants',
    'Stationery',
    'Beauty',
    'Toys',
    'Mobiles',
    'Furniture',
    'Sports',
    'Automotive',
    'Pet Supplies',
  ];
  const row = [...cats, ...cats];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((c, i) => (
          <span className="marquee__item" key={`${c}-${i}`}>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  // Reveal-on-scroll for every .reveal element on the page.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <ParticleField />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <HowItWorks />
        <SellersSection />
        <CustomersSection />
        <B2BSection />
        <MarketingSection />
        <DeliverySection />
        <Pricing />
        <FAQ />
        <Leads />
      </main>
      <Footer />
    </>
  );
}
