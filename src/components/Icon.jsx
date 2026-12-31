import React from 'react';

// ---------------------------------------------------------------------------
// Grossify brand icon set — lightweight inline stroke SVGs (orange/indigo via
// currentColor). Replaces emoji glyphs so cards render crisply in both themes.
// ---------------------------------------------------------------------------

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

const ICONS = {
  storefront: (
    <>
      <path {...P} d="M4 4h16v6H4z" />
      <path {...P} d="M4 10v10h16V10" />
      <path {...P} d="M9 20v-5h6v5" />
      <path {...P} d="M4 6h16" />
    </>
  ),
  catalog: (
    <>
      <path {...P} d="M21 8l-9-5-9 5v9l9 5 9-5V8z" />
      <path {...P} d="M3 8l9 5 9-5" />
      <path {...P} d="M12 13v9" />
    </>
  ),
  pin: (
    <>
      <path {...P} d="M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11z" />
      <circle {...P} cx="12" cy="10" r="2.4" />
    </>
  ),
  receipt: (
    <>
      <path {...P} d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path {...P} d="M9 8h6" />
      <path {...P} d="M9 12h6" />
    </>
  ),
  star: (
    <>
      <path {...P} d="M12 3l2.7 5.6 6.3.9-4.6 4.4 1.1 6.1L12 17l-5.5 3 1.1-6.1L3 9.5l6.3-.9L12 3z" />
    </>
  ),
  tag: (
    <>
      <path {...P} d="M3 12l9-9h9v9l-9 9z" />
      <circle {...P} cx="16.5" cy="7.5" r="1.6" />
    </>
  ),
  megaphone: (
    <>
      <path {...P} d="M3 10v4h3l11 5V5L6 10H3z" />
      <path {...P} d="M17 9a4 4 0 0 1 0 6" />
    </>
  ),
  chart: (
    <>
      <path {...P} d="M4 20h16" />
      <path {...P} d="M7 16v-4" />
      <path {...P} d="M12 16V7" />
      <path {...P} d="M17 16v-7" />
    </>
  ),
  users: (
    <>
      <circle {...P} cx="9" cy="8" r="3.4" />
      <path {...P} d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle {...P} cx="17.5" cy="9" r="2.4" />
      <path {...P} d="M17 14.5c2.5.4 4 2.4 4 5" />
    </>
  ),
  search: (
    <>
      <circle {...P} cx="11" cy="11" r="6" />
      <path {...P} d="M20 20l-4.5-4.5" />
    </>
  ),
  compare: (
    <>
      <path {...P} d="M8 4v13" />
      <path {...P} d="M5 8l3-4 3 4" />
      <path {...P} d="M16 20V7" />
      <path {...P} d="M13 16l3 4 3-4" />
    </>
  ),
  bolt: (
    <>
      <path {...P} d="M13 2L4 14h6l-1 8 9-12h-6z" />
    </>
  ),
  truck: (
    <>
      <path {...P} d="M2 7h11v9H2z" />
      <path {...P} d="M13 10h4l3 3v3h-3" />
      <circle {...P} cx="6.5" cy="18.5" r="1.8" />
      <circle {...P} cx="16.5" cy="18.5" r="1.8" />
    </>
  ),
  gift: (
    <>
      <path {...P} d="M4 9h16v3H4z" />
      <path {...P} d="M5 12h14v9H5z" />
      <path {...P} d="M12 9v12" />
      <path {...P} d="M12 9c-4 0-5-5-1.5-5C12 4 12 9 12 9z" />
      <path {...P} d="M12 9c4 0 5-5 1.5-5C12 4 12 9 12 9z" />
    </>
  ),
  shield: (
    <>
      <path {...P} d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path {...P} d="M9.5 12l1.8 1.8L15 10" />
    </>
  ),
  factory: (
    <>
      <path {...P} d="M3 21h18" />
      <path {...P} d="M4 21V11l5 3V8l5 3V5l6 4v12" />
      <path {...P} d="M8 17h2" />
      <path {...P} d="M14 17h2" />
    </>
  ),
  grid: (
    <>
      <path {...P} d="M4 4h7v7H4z" />
      <path {...P} d="M13 4h7v7h-7z" />
      <path {...P} d="M4 13h7v7H4z" />
      <path {...P} d="M13 13h7v7h-7z" />
    </>
  ),
  mail: (
    <>
      <path {...P} d="M3 6h18v12H3z" />
      <path {...P} d="M3 7l9 6 9-6" />
    </>
  ),
  building: (
    <>
      <path {...P} d="M5 21V4h9v17" />
      <path {...P} d="M14 9h5v12" />
      <path {...P} d="M8 8h2" />
      <path {...P} d="M8 12h2" />
      <path {...P} d="M8 16h2" />
      <path {...P} d="M16 13h1" />
      <path {...P} d="M16 17h1" />
      <path {...P} d="M3 21h18" />
    </>
  ),
  link: (
    <>
      <path {...P} d="M9.5 14.5l5-5" />
      <path {...P} d="M7 17l-1.5 1.5a4 4 0 0 1-5.6-5.6L5 8.8" />
      <path {...P} d="M17 7l1.5-1.5a4 4 0 0 1 5.6 5.6L19 16.2" />
    </>
  ),
  poster: (
    <>
      <path {...P} d="M4 4h16v16H4z" />
      <circle {...P} cx="9" cy="9" r="1.4" />
      <path {...P} d="M4 15l4-4 3 3 3-3 6 6" />
    </>
  ),
  smartphone: (
    <>
      <path {...P} d="M8 3h8v18H8z" />
      <path {...P} d="M11 19h2" />
    </>
  ),
  funnel: (
    <>
      <path {...P} d="M4 5h16l-6 7v6l-4 2v-8z" />
    </>
  ),
  coins: (
    <>
      <circle {...P} cx="9" cy="9" r="5" />
      <circle {...P} cx="15" cy="15" r="5" />
      <path {...P} d="M9 9h.01" />
      <path {...P} d="M15 15h.01" />
    </>
  ),
  clock: (
    <>
      <circle {...P} cx="12" cy="12" r="8" />
      <path {...P} d="M12 7v5l3 2" />
    </>
  ),
  route: (
    <>
      <circle {...P} cx="6" cy="19" r="2" />
      <circle {...P} cx="18" cy="5" r="2" />
      <path {...P} d="M6 17v-6h6" />
      <path {...P} d="M18 7v6h-6" />
    </>
  ),
  rocket: (
    <>
      <path {...P} d="M12 2c3 2 5 5 5 9l-2 3h-6l-2-3c0-4 2-7 5-9z" />
      <circle {...P} cx="12" cy="9" r="1.6" />
      <path {...P} d="M9 14l-3 5" />
      <path {...P} d="M15 14l3 5" />
      <path {...P} d="M12 21v-3" />
    </>
  ),
};

export default function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`icon ${className}`}
      role="img"
      aria-label={name}
      focusable="false"
    >
      {ICONS[name] || ICONS.star}
    </svg>
  );
}
