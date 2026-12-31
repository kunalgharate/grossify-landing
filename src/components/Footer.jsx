import React from 'react';
import { SITE } from '../config.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          {/* Col 1: Brand + tagline */}
          <div>
            <img src="https://getgrossify.com/logo-full.svg" alt="Grossify" className="footer__logo" />
            <p className="footer__tagline">{SITE.tagline}</p>
            <p className="footer__tagline" style={{ marginTop: 8 }}>
              Coming soon — this site is for early-access registration only.
            </p>
          </div>

          {/* Col 2: Nav links */}
          <div>
            <div className="footer__col-title">Quick links</div>
            <nav className="footer__nav">
              <a href="#sellers">For Sellers</a>
              <a href="#b2c">For Customers</a>
              <a href="#b2b">For Business</a>
              <a href="#partners">Delivery Partners</a>
              <a href="#pricing">Plans</a>
              <a href="#faq">FAQ</a>
              <a href="#leads">Get Early Access</a>
            </nav>
          </div>

          {/* Col 3: Contact info */}
          <div>
            <div className="footer__col-title">Contact</div>
            <div className="footer__contact">
              <p>
                Questions or feedback?{' '}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
              <p>{SITE.domain}</p>
              <p>Launching across India — register to get early access in your city.</p>
            </div>
          </div>
        </div>

        <div className="footer__copy">
          <span>
            © {new Date().getFullYear()} {SITE.brand} · {SITE.domain}
          </span>
          <span>No transactions occur on this coming-soon site.</span>
        </div>
      </div>
    </footer>
  );
}
