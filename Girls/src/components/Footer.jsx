import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUICK_LINK_GROUPS = [
  {
    id: 'nav',
    label: 'Navigation',
    links: [
      { to: '/',          label: 'Home'          },
      { to: '/about',     label: 'About Us'      },
      { to: '/impact',    label: 'Our Impact'    },
      { to: '/education', label: 'Education Hub' },
      { to: '/donate',    label: 'Donate'        },
    ],
  },
  {
    id: 'legal',
    label: 'Legal',
    links: [
      { label: 'Privacy Policy' },
      { label: 'Terms of Use'   },
    ],
  },
];

const RESOURCE_GROUPS = [
  {
    id: 'org',
    label: 'Organisation',
    links: [
      { label: 'Annual Report 2024' },
      { label: 'Careers'            },
      { label: 'Our Partners'       },
      { label: 'Press & Media'      },
    ],
  },
  {
    id: 'media',
    label: 'Media & Support',
    links: [
      { label: 'Stories & Updates' },
      { label: 'FAQ'               },
    ],
  },
];

/* ─── Reusable Accordion ─────────────────────────────────────────────────── */
function Accordion({ groups, renderContent }) {
  const [open, setOpen] = useState(groups[0]?.id ?? null);

  return (
    <div className="space-y-1.5">
      {groups.map(({ id, label, ...rest }) => {
        const isOpen = open === id;
        return (
          <div
            key={id}
            className="rounded-xl overflow-hidden"
            style={{
              border: `1px solid ${isOpen ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
              transition: 'border-color 0.2s',
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="flex items-center gap-2.5 text-sm font-semibold"
                style={{ color: 'var(--color-on-surface)' }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    flexShrink: 0,
                    border: `1.5px solid ${isOpen ? 'var(--color-primary)' : 'var(--color-outline)'}`,
                    background: isOpen ? 'var(--color-primary)' : 'transparent',
                    transition: 'background 0.2s, border-color 0.2s',
                    display: 'inline-block',
                  }}
                />
                {label}
              </span>
              <span
                className="material-symbols-outlined transition-transform duration-300"
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--color-on-surface-variant)',
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                }}
              >
                expand_more
              </span>
            </button>

            <div
              style={{
                maxHeight: isOpen ? '300px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.3s ease',
              }}
            >
              <div className="px-4 pb-4 pt-1">
                {renderContent({ ...rest })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Link list renderer ─────────────────────────────────────────────────── */
function LinkList({ links }) {
  return (
    <ul className="space-y-2.5">
      {links.map(({ to, label }) => (
        <li key={label}>
          {to ? (
            <Link
              to={to}
              className="flex items-center gap-1.5 text-sm transition-colors group"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              <span
                className="material-symbols-outlined opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                style={{ fontSize: '0.875rem', color: 'var(--color-secondary)' }}
              >
                arrow_forward
              </span>
              {label}
            </Link>
          ) : (
            <span
              className="text-sm"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ─── Contact Accordion ─────────────────────────────────────────────────── */
function ContactAccordion() {
  const [open, setOpen] = useState(null);

  const items = [
    {
      id: 'email',
      icon: 'mail',
      label: 'Email Us',
      content: (
        <div className="space-y-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-on-surface-variant)' }}>General</p>
            <a href="mailto:hello@ourladies.org" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-primary)' }}>
              hello@ourladies.org
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-on-surface-variant)' }}>Partnerships</p>
            <a href="mailto:partners@ourladies.org" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-primary)' }}>
              partners@ourladies.org
            </a>
          </div>
        </div>
      ),
    },
    {
      id: 'location',
      icon: 'location_on',
      label: 'Find Us',
      content: (
        <address style={{ fontStyle: 'normal', fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', lineHeight: 1.7 }}>
          Our Ladies Foundation<br />
          14 Liberation Road, Adabraka<br />
          Accra, Greater Accra Region<br />
          Ghana
        </address>
      ),
    },
    {
      id: 'phone',
      icon: 'call',
      label: 'Call Us',
      content: (
        <div className="space-y-1">
          <a href="tel:+233302000000" className="text-sm font-medium hover:underline block" style={{ color: 'var(--color-primary)' }}>
            +233 30 200 0000
          </a>
          <p className="text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>Mon – Fri &nbsp;·&nbsp; 8 AM – 5 PM GMT</p>
        </div>
      ),
    },
    {
      id: 'hours',
      icon: 'schedule',
      label: 'Office Hours',
      content: (
        <table className="text-xs w-full" style={{ color: 'var(--color-on-surface-variant)' }}>
          <tbody>
            {[
              ['Mon – Fri',         '8:00 AM – 5:00 PM'],
              ['Saturday',          '9:00 AM – 1:00 PM'],
              ['Sunday & Holidays', 'Closed'            ],
            ].map(([day, time]) => (
              <tr key={day}>
                <td className="py-0.5 pr-4 font-medium">{day}</td>
                <td className="py-0.5">{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
  ];

  return (
    <div className="space-y-2">
      {items.map(({ id, icon, label, content }) => {
        const isOpen = open === id;
        return (
          <div
            key={id}
            className="rounded-xl overflow-hidden"
            style={{
              border: `1px solid ${isOpen ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
              transition: 'border-color 0.2s',
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--color-on-surface)' }}>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '1.1rem', color: isOpen ? 'var(--color-primary)' : 'var(--color-on-surface-variant)' }}
                >
                  {icon}
                </span>
                {label}
              </span>
              <span
                className="material-symbols-outlined transition-transform duration-300"
                style={{ fontSize: '1.1rem', color: 'var(--color-on-surface-variant)', transform: isOpen ? 'rotate(180deg)' : 'none' }}
              >
                expand_more
              </span>
            </button>
            <div style={{ maxHeight: isOpen ? '200px' : '0', overflow: 'hidden', transition: 'max-height 0.3s ease' }}>
              <div className="px-4 pb-4 pt-1">{content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ background: '#f8f8fa', borderTop: '1px solid var(--color-outline-variant)' }} className="rounded-t-3xl">
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto"
        style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem' }}
      >
        {/* Brand column */}
        <div className="md:col-span-1">
          <Link
            to="/"
            className="text-xl font-bold block mb-3"
            style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-primary)' }}
          >
            Our Ladies
          </Link>
          <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem', lineHeight: 1.65 }}>
            Empowering young women through education, health access, and sustainable dignity solutions across Ghana.
          </p>

          {/* NGO badge */}
          <div
            className="inline-flex items-center gap-2 mt-5 rounded-xl px-3 py-2"
            style={{ background: 'var(--color-primary-container)', fontSize: '0.75rem', color: 'var(--color-on-primary-container)', fontWeight: 600 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>verified</span>
            Registered NGO · Ghana
          </div>

          {/* Socials */}
          <div className="flex gap-3 mt-5">
            {[
              { href: 'https://facebook.com',  icon: 'social_leaderboard', label: 'Facebook'    },
              { href: 'https://twitter.com',   icon: 'share',              label: 'Twitter / X' },
              { href: 'https://instagram.com', icon: 'photo_camera',       label: 'Instagram'   },
            ].map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                style={{ background: 'var(--color-surface-container)' }}
                aria-label={label}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-5" style={{ color: 'var(--color-on-surface)', fontSize: '0.9375rem' }}>Quick Links</h4>
          <Accordion
            groups={QUICK_LINK_GROUPS}
            renderContent={({ links }) => <LinkList links={links} />}
          />
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold mb-5" style={{ color: 'var(--color-on-surface)', fontSize: '0.9375rem' }}>Resources</h4>
          <Accordion
            groups={RESOURCE_GROUPS}
            renderContent={({ links }) => <LinkList links={links} />}
          />

          {/* Newsletter mini CTA */}
          <div className="rounded-2xl p-4 mt-6" style={{ background: 'var(--color-secondary-container)' }}>
            <p className="text-xs font-bold mb-1" style={{ color: 'var(--color-on-secondary-container)' }}>Stay in the loop</p>
            <p className="text-xs mb-3" style={{ color: 'var(--color-on-surface-variant)' }}>
              Monthly impact updates, straight to your inbox.
            </p>
            <Link
              to="/contact"
              className="text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              style={{ color: 'var(--color-primary)' }}
            >
              Subscribe <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Contact accordion */}
        <div>
          <h4 className="font-semibold mb-5" style={{ color: 'var(--color-on-surface)', fontSize: '0.9375rem' }}>Contact</h4>
          <ContactAccordion />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-8 pb-10 max-w-7xl mx-auto">
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid var(--color-outline-variant)', fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)' }}
        >
          <span>© {new Date().getFullYear()} Our Ladies Foundation. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: 'var(--color-error)' }}>favorite</span>
            Made with love in Accra, Ghana
          </span>
        </div>
      </div>
    </footer>
  );
}