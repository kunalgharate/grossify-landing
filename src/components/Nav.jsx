import React, { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [
  { href: '#sellers', label: 'For Sellers' },
  { href: '#b2c', label: 'For Customers' },
  { href: '#b2b', label: 'For Business' },
  { href: '#marketing', label: 'Marketing' },
  { href: '#partners', label: 'Delivery' },
  { href: '#pricing', label: 'Plans' },
  { href: '#faq', label: 'FAQ' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route click
  const handleLinkClick = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <a className="nav__brand" href="#top" aria-label="Grossify — home">
        <img src="https://getgrossify.com/logo-full.svg" alt="Grossify" className="nav__logo-full" />
        <img src="https://getgrossify.com/logo-full.svg" alt="Grossify" className="nav__mark" />
      </a>

      <nav
        className={`nav__links${open ? ' nav__links--open' : ''}`}
        aria-label="Main navigation"
      >
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={handleLinkClick}>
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
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
