import { Link } from 'react-router-dom';

const QUICK_LINKS = [
  { to: '/privacy',  label: 'Privacy Policy' },
  { to: '/terms',    label: 'Terms of Service' },
];

const RESOURCES = [
  { to: '/report',   label: 'Annual Report' },
  { to: '/careers',  label: 'Careers' },
];

const CONTACT = [
  { to: '/contact',  label: 'Contact Us' },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: '#f8f8fa',
        borderTop: '1px solid var(--color-outline-variant)',
      }}
      className="rounded-t-3xl"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto"
        style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem' }}
      >
        {/* Brand */}
        <div className="md:col-span-1">
          <Link
            to="/"
            className="text-xl font-bold text-primary block mb-4"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Living Journal
          </Link>
          <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem', lineHeight: 1.65 }}>
            Empowering young women through education, health access, and sustainable dignity solutions across Ghana.
          </p>

          {/* Social icons */}
          <div className="flex gap-3 mt-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-fixed transition-colors"
              aria-label="Facebook"
            >
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '1.1rem' }}>
                social_leaderboard
              </span>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-fixed transition-colors"
              aria-label="Twitter / X"
            >
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '1.1rem' }}>
                share
              </span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-fixed transition-colors"
              aria-label="Instagram"
            >
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '1.1rem' }}>
                photo_camera
              </span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <FooterColumn title="Quick Links" links={QUICK_LINKS} />

        {/* Resources */}
        <FooterColumn title="Resources" links={RESOURCES} />

        {/* Contact */}
        <FooterColumn title="Contact" links={CONTACT}>
          <address
            style={{
              fontStyle: 'normal',
              fontSize: '0.875rem',
              color: 'var(--color-on-surface-variant)',
              lineHeight: 1.65,
              marginTop: '1rem',
            }}
          >
            Accra, Ghana
            <br />
            <a href="mailto:hello@livingjournal.org" className="hover:text-secondary transition-colors">
              hello@livingjournal.org
            </a>
          </address>
        </FooterColumn>
      </div>

      {/* Bottom bar */}
      <div className="px-8 pb-10 max-w-7xl mx-auto">
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{
            borderTop: '1px solid var(--color-outline-variant)',
            fontSize: '0.8125rem',
            color: 'var(--color-on-surface-variant)',
          }}
        >
          <span>© {new Date().getFullYear()} Living Journal. Empowering through education.</span>
          <span>Made with ❤️ in Ghana</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, children }) {
  return (
    <div>
      <h4
        className="font-semibold mb-6"
        style={{ color: 'var(--color-on-surface)', fontSize: '0.9375rem' }}
      >
        {title}
      </h4>
      <ul className="space-y-4">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}
              className="hover:text-secondary transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}