import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/',          label: 'Home'      },
  { to: '/about',     label: 'About'     },
  { to: '/impact',    label: 'Impact'    },
  { to: '/education', label: 'Education' },
  { to: '/donate',    label: 'Donate'    },
];

export default function Navbar() {
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [scrolled,    setScrolled]    = useState(false);

  /* Scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-sm' : 'bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">

          {/* Brand */}
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tighter text-primary font-headline"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Our Ladies
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center" style={{ fontSize: '0.875rem' }}>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `nav-link font-medium transition-all ${isActive ? 'active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right: Hamburger */}
          <div className="flex items-center gap-3">
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(p => !p)}
              className={`md:hidden flex flex-col gap-[5px] p-2 ${menuOpen ? 'hamburger-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        {/* Close button */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-6 p-2"
          aria-label="Close menu"
        >
          <span className="material-symbols-outlined text-primary">close</span>
        </button>

        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tighter text-primary font-headline mb-4"
          onClick={() => setMenuOpen(false)}
        >
          Living Journal
        </Link>

        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `text-2xl font-bold transition-colors ${
                isActive ? 'text-primary' : 'text-on-surface-variant'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </>
  );
}