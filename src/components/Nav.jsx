import React, { useEffect, useState } from 'react';
import { SITE } from '../config.js';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [
  { href: '#sellers', label: 'For Sellers' },
  { href: '#b2c', label: 'For Customers' },
  { href: '#b2b', label: 'For Business' },
  { href: '#marketing', label: 'Marketing Tools' },
  { href: '#partners', label: 'Delivery Partners' },
  { href: '#pricing', label: 'Plans' },
  { href: '#faq', label: 'FAQ' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a className="nav__brand" href="#top" aria-label="Grossify — home">
        <img src="logo-full.svg" alt="Grossify" className="nav__logo" />
        <img src="logo-mark.svg" alt="Grossify" className="nav__mark" />
      </a>
      <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--accent nav__cta" href="#leads">
        Get Early Access
      </a>
      <ThemeToggle />
      <button
        type="button"
        className="nav__burger"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /> <span /> <span />
      </button>
    </header>
  );
}
