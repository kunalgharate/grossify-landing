import React from 'react';
import { SITE } from '../config.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="logo.png" alt="Grossify logo" className="footer__logo" />
          <div>
            <strong>{SITE.brand}</strong>
            <p>{SITE.tagline}</p>
          </div>
        </div>
        <nav className="footer__nav">
          <a href="#sellers">For Sellers</a>
          <a href="#b2c">For Customers</a>
          <a href="#b2b">For Business</a>
          <a href="#partners">Delivery Partners</a>
          <a href="#pricing">Plans</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="footer__meta">
          <p>
            Coming soon — this site is for early-access registration only. No transactions occur
            here.
          </p>
          <p>
            © {new Date().getFullYear()} {SITE.brand} · {SITE.domain} ·{' '}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
