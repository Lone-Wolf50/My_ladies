import { useState } from 'react';
import { Link } from 'react-router-dom';

// Local assets (in src/assets/)
import kitImg  from '../assets/kit.jpg';
import m3Img   from '../assets/m3.jpg';
import me2Img  from '../assets/me2.jpg';
import me3Img  from '../assets/me3.jpg';

// Remote contextual images (Unsplash – royalty-free)
const IMG = {
  // Problem section – abstract poverty / missing school
  schoolGirl:   'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80',
  // Community workshop
  workshop:     'https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=800&q=80',
  // Menstrual health education
  education:    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
  // Donation / giving
  giving:       'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
  // About – women empowerment
  empower:      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
};

/* ─── Problem Section ─────────────────────────────────────────────────────── */
export function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-24 px-6 md:px-8"
      style={{ background: 'var(--color-surface)' }}
      aria-labelledby="problem-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <span className="font-bold tracking-widest text-xs uppercase block mb-3" style={{ color: 'var(--color-secondary)' }}>
              The Challenge
            </span>
            <h2 id="problem-heading" className="text-4xl font-extrabold mb-6" style={{ fontFamily: 'var(--font-headline)' }}>
              The Silent Crisis
            </h2>
            <p className="leading-relaxed mb-6" style={{ color: 'var(--color-on-surface-variant)' }}>
              In many communities, menstruation remains a barrier to basic rights. We are fighting to rewrite this narrative.
            </p>
            <div className="h-1.5 w-24 rounded-full" style={{ background: 'var(--color-secondary)' }} />

            {/* Contextual image */}
            <div className="mt-8 rounded-2xl overflow-hidden shadow-card">
              <img
                src={IMG.schoolGirl}
                alt="Young girl studying at school"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProblemCard icon="inventory_2" iconColor="var(--color-secondary)"              title="Period Poverty"      body="Lack of access to affordable sanitary products forces many to use unsafe alternatives." />
            <ProblemCard icon="school"      iconColor="var(--color-primary)"                title="School Absenteeism"  body="Girls miss up to 20% of the school year due to lack of menstrual management resources." />
            <div className="md:col-span-2">
              <ProblemCard icon="forum" iconColor="var(--color-on-tertiary-container)" title="Menstrual Stigma" body="Deep-rooted taboos prevent open conversation, leading to shame and misinformation among young girls." />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon, iconColor, title, body }) {
  return (
    <article className="card-surface p-8 rounded-2xl group" style={{ transition: 'var(--transition-base)' }}>
      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-card">
        <span className="material-symbols-outlined" style={{ color: iconColor }}>{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-on-surface-variant)' }}>{body}</p>
    </article>
  );
}

/* ─── Mission / Bento Grid Section ───────────────────────────────────────── */
export function MissionSection() {
  return (
    <section
      id="mission"
      className="py-24 px-6 md:px-8"
      style={{ background: 'var(--color-surface-container-low)' }}
      aria-labelledby="mission-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 id="mission-heading" className="text-3xl font-extrabold mb-4" style={{ fontFamily: 'var(--font-headline)' }}>
            Our Holistic Mission
          </h2>
          <p style={{ color: 'var(--color-on-surface-variant)', maxWidth: '36rem', margin: '0 auto' }}>
            Tackling the issue from every angle to ensure sustainable, long-term impact.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:h-[600px]">

          {/* Large tile – kit image */}
          <div
            className="md:col-span-2 md:row-span-2 rounded-2xl shadow-editorial flex flex-col justify-end relative overflow-hidden group"
            style={{ minHeight: '280px' }}
          >
            <img
              src={kitImg}
              alt="Reusable menstrual kits ready for distribution"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.70) 0%, transparent 55%)' }} aria-hidden="true" />
            <div className="relative z-10 p-8 text-white">
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-headline)' }}>Provide Menstrual Kits</h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>
                Distributing biodegradable and reusable kits to girls in rural communities.
              </p>
            </div>
          </div>

          {/* Educate tile – real photo */}
          <div className="md:col-span-2 rounded-2xl relative overflow-hidden" style={{ minHeight: '180px' }}>
            <img
              src={me2Img}
              alt="Girls laughing and forming a heart together"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 100%)' }} aria-hidden="true" />
            <div className="relative z-10 p-8 text-white h-full flex flex-col justify-end">
              <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-headline)' }}>Educate Communities</h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem' }}>
                Workshops for girls, boys, and community leaders to break the cycle of silence.
              </p>
            </div>
          </div>

          <div className="rounded-2xl p-8 flex flex-col justify-between" style={{ background: 'var(--color-secondary-container)', color: 'var(--color-on-secondary-container)' }}>
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">trending_up</span>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-headline)' }}>Keep Girls in School</h3>
          </div>

          <div className="rounded-2xl p-8 flex flex-col justify-between" style={{ background: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)' }}>
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">payments</span>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-headline)' }}>Economic Empowerment</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Impact / Stats Section ──────────────────────────────────────────────── */
export function ImpactSection() {
  const stats = [
    { value: '15K+', label: 'Girls Supported',     sub: 'Through kits and direct education programs.',  color: 'var(--color-primary)'              },
    { value: '50K+', label: 'Kits Distributed',    sub: 'Sustainable menstrual products provided.',      color: 'var(--color-secondary)'             },
    { value: '120',  label: 'Communities Reached', sub: 'Active outreach across multiple districts.',    color: 'var(--color-on-tertiary-container)' },
  ];

  return (
    <section id="impact" className="py-24 px-6 md:px-8 overflow-hidden" style={{ background: 'var(--color-surface)' }} aria-labelledby="impact-heading">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Real community photo */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full scale-150 pointer-events-none" style={{ background: 'rgba(78,0,120,0.04)', filter: 'blur(60px)' }} aria-hidden="true" />
          <div className="relative rounded-2xl overflow-hidden shadow-elevated -rotate-3 hover:rotate-0 transition-transform duration-500">
            <img src={m3Img} alt="Women celebrating in community with raised fists" className="w-full h-[420px] object-cover" />
            <div className="absolute inset-0" style={{ background: 'rgba(78,0,120,0.06)' }} aria-hidden="true" />
          </div>
        </div>

        <div>
          <span className="font-bold tracking-widest text-xs uppercase block mb-3" style={{ color: 'var(--color-secondary)' }}>Impact Numbers</span>
          <h2 id="impact-heading" className="text-4xl font-extrabold mb-12" style={{ fontFamily: 'var(--font-headline)' }}>
            Real Change,<br />Real Lives
          </h2>
          <div className="space-y-8">
            {stats.map(({ value, label, sub, color }) => (
              <div key={label} className="flex items-start gap-6">
                <div className="text-4xl font-extrabold min-w-[5rem]" style={{ fontFamily: 'var(--font-headline)', color }}>{value}</div>
                <div>
                  <div className="font-bold text-lg mb-1" style={{ fontFamily: 'var(--font-headline)' }}>{label}</div>
                  <p className="text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Get Involved Section ────────────────────────────────────────────────── */
export function GetInvolvedSection() {
  const ways = [
    { icon: 'volunteer_activism', title: 'Volunteer',       body: 'Join our network of educators and health advocates on the ground.',         cta: 'Sign Up',      to: '/contact' },
    { icon: 'campaign',           title: 'Advocate',        body: 'Raise your voice online and in your community to end period stigma.',        cta: 'Learn How',    to: '/education' },
    { icon: 'diversity_3',        title: 'Partner With Us', body: 'We collaborate with schools, NGOs, and businesses to scale impact.',         cta: 'Get in Touch', to: '/contact' },
  ];

  return (
    <section id="get-involved" className="py-24 px-6 md:px-8" style={{ background: 'var(--color-surface-container-low)' }} aria-labelledby="involve-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-bold tracking-widest text-xs uppercase block mb-2" style={{ color: 'var(--color-secondary)' }}>Take Action</span>
          <h2 id="involve-heading" className="text-4xl font-extrabold mb-4" style={{ fontFamily: 'var(--font-headline)' }}>Ways to Get Involved</h2>
          <p style={{ color: 'var(--color-on-surface-variant)', maxWidth: '36rem', margin: '0 auto' }}>
            Every act of solidarity, no matter how small, moves us closer to a period-poverty-free Ghana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ways.map(({ icon, title, body, cta, to }) => (
            <div key={title} className="card p-8 rounded-2xl shadow-card flex flex-col gap-4">
              <span className="material-symbols-outlined text-3xl" style={{ color: 'var(--color-primary)' }} aria-hidden="true">{icon}</span>
              <h3 className="text-xl font-bold" style={{ fontFamily: 'var(--font-headline)' }}>{title}</h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-on-surface-variant)' }}>{body}</p>
              <Link to={to} className="btn btn-secondary" style={{ alignSelf: 'flex-start', padding: '0.625rem 1.5rem' }}>{cta}</Link>
            </div>
          ))}
        </div>

        {/* Community photo strip */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-elevated" style={{ maxHeight: '300px' }}>
          <img
            src={me3Img}
            alt="Large group of girls forming a circle, photographed from below looking up at the sky"
            className="w-full h-full object-cover object-center"
            style={{ maxHeight: '300px' }}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Education / FAQ Section ─────────────────────────────────────────────── */
export function EducationSection() {
  const faqs = [
    {
      q: 'Myth: Exercise is dangerous during periods.',
      a: 'Physical activity is actually beneficial! It can help reduce cramps and improve mood through the release of endorphins.',
      prefix: 'Fact:',
    },
    {
      q: 'What is the best way to maintain hygiene?',
      a: 'Always wash your hands before and after changing. Change your kit every 4–6 hours, and ensure reusable pads are washed with clean water and dried in direct sunlight.',
    },
    {
      q: 'How can I support a daughter or student?',
      a: 'Open dialogue is key. Ensure they have access to clean products and provide emotional support during their cycle. Education removes the shame.',
    },
    {
      q: 'Are reusable pads safe and hygienic?',
      a: 'Yes — when cared for properly, reusable cloth pads are just as safe as disposables. They are eco-friendly, cost-effective, and reduce long-term waste significantly.',
    },
  ];

  return (
    <section id="education" className="py-24 px-6 md:px-8" style={{ background: 'var(--color-surface)' }} aria-labelledby="education-heading">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

        {/* Left – image + intro */}
        <div className="lg:col-span-2">
          <span className="font-bold tracking-widest text-xs uppercase block mb-3" style={{ color: 'var(--color-tertiary-container)' }}>
            Knowledge Hub
          </span>
          <h2 id="education-heading" className="text-4xl font-extrabold mb-6" style={{ fontFamily: 'var(--font-headline)' }}>
            Breaking Myths,<br />Building Facts
          </h2>
          <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--color-on-surface-variant)' }}>
            We believe knowledge is the most powerful tool in ending period stigma. Explore common myths, facts, and guidance from our health educators.
          </p>

          <div className="rounded-2xl overflow-hidden shadow-card">
            <img
              src={IMG.education}
              alt="Health education session with women in a community setting"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>

        {/* Right – FAQ accordion */}
        <div className="lg:col-span-3 space-y-4">
          {faqs.map((item, i) => (
            <FAQItem key={i} {...item} />
          ))}

          <div className="pt-4">
            <Link to="/education" className="btn btn-secondary" style={{ padding: '0.75rem 1.75rem' }}>
              Explore All Resources →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, prefix }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="faq-item cursor-pointer"
      onClick={() => setOpen(p => !p)}
      role="button"
      aria-expanded={open}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && setOpen(p => !p)}
    >
      <div className="flex justify-between items-center p-6">
        <h3 className="text-base font-bold pr-4">{q}</h3>
        <span
          className="material-symbols-outlined transition-transform duration-300 flex-shrink-0"
          style={{ color: 'var(--color-primary)', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          expand_more
        </span>
      </div>
      <div className={`faq-answer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="px-6 pb-6" style={{ color: 'var(--color-on-surface-variant)' }}>
          {prefix && <p className="font-bold mb-1" style={{ color: 'var(--color-on-tertiary-container)' }}>{prefix}</p>}
          {a}
        </div>
      </div>
    </div>
  );
}

/* ─── Donation Tiers Section ──────────────────────────────────────────────── */
/*
 * Design decisions per user brief:
 * – NO images on tier cards or price containers
 * – Tier cards are compact: just an icon, price, label — no long text
 * – Clicking a card loads a clean right-panel with description + perks
 * – Selected card gets a solid ring border (not a moving image border)
 * – The detail panel is tight and premium — not oversized
 */
export function DonationSection() {
  const tiers = [
    {
      id:          'basic',
      price:       '$5',
      label:       'Basic Support',
      icon:        'spa',
      tagline:     'One month of supplies',
      description: 'Provides immediate disposable sanitary supplies for one girl for one full month.',
      perks:       ['1 month of disposable supplies', 'Supports local procurement', 'Tax-deductible receipt'],
      featured:    false,
    },
    {
      id:          'kit',
      price:       '$10',
      label:       'Full Kit',
      icon:        'volunteer_activism',
      tagline:     'Most popular',
      description: 'Provides a complete reusable kit, education booklet, and carrying pouch — lasting 2+ years.',
      perks:       ['Full reusable kit (2+ year lifespan)', 'Education booklet included', 'Named donor recognition', 'Impact update by email'],
      featured:    true,
    },
    {
      id:          'sponsor',
      price:       '$25',
      label:       'Sponsor a Girl',
      icon:        'stars',
      tagline:     'Full year of support',
      description: 'Complete support for a girl for an entire year, including kits, education, and mentorship.',
      perks:       ['Year-round full support', 'Education & mentorship', 'Quarterly impact report', 'Personal thank-you letter'],
      featured:    false,
    },
  ];

  const [selected, setSelected] = useState('kit');
  const active = tiers.find(t => t.id === selected);

  return (
    <section id="donate" className="py-24 px-6 md:px-8" aria-labelledby="donate-heading">
      <div
        className="max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden relative shadow-elevated"
        style={{ background: 'var(--color-primary)' }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-0 right-0 w-80 h-80 opacity-20 rounded-full pointer-events-none"
          style={{ background: 'var(--color-secondary)', filter: 'blur(90px)', transform: 'translate(35%, -35%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-56 h-56 opacity-10 rounded-full pointer-events-none"
          style={{ background: 'var(--color-tertiary-fixed)', filter: 'blur(70px)', transform: 'translate(-30%, 30%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 px-8 md:px-12 py-14" style={{ color: 'var(--color-on-primary)' }}>

          {/* Header – compact */}
          <div className="text-center mb-10">
            <h2
              id="donate-heading"
              className="text-3xl md:text-4xl font-extrabold mb-3"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              Sponsor a Dignity Kit
            </h2>
            <p className="text-sm max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Choose how you'd like to make a difference. Every contribution reaches a girl in need.
            </p>
          </div>

          {/* Two-column: selector + detail */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">

            {/* Left – compact tier pills */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              {tiers.map(({ id, price, label, icon, tagline, featured }) => {
                const isActive = selected === id;
                return (
                  <button
                    key={id}
                    onClick={() => setSelected(id)}
                    className="w-full text-left rounded-2xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    style={{
                      padding: '0.875rem 1.25rem',
                      background:    isActive ? 'white' : 'rgba(255,255,255,0.1)',
                      border:        isActive ? '2.5px solid white' : '2.5px solid rgba(255,255,255,0.15)',
                      backdropFilter: isActive ? 'none' : 'blur(6px)',
                      transform:     isActive ? 'scale(1.015)' : 'scale(1)',
                      boxShadow:     isActive ? '0 6px 24px rgba(0,0,0,0.15)' : 'none',
                    }}
                    aria-pressed={isActive}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className="material-symbols-outlined text-xl"
                          style={{ color: isActive ? 'var(--color-primary)' : 'rgba(255,255,255,0.85)' }}
                        >
                          {icon}
                        </span>
                        <div>
                          <div
                            className="text-xl font-extrabold leading-none"
                            style={{ fontFamily: 'var(--font-headline)', color: isActive ? 'var(--color-primary)' : 'white' }}
                          >
                            {price}
                          </div>
                          <div
                            className="text-xs font-medium mt-0.5"
                            style={{ color: isActive ? 'var(--color-on-surface-variant)' : 'rgba(255,255,255,0.65)' }}
                          >
                            {label}
                          </div>
                        </div>
                      </div>
                      {featured && (
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: isActive ? 'var(--color-primary)' : 'rgba(255,255,255,0.2)',
                            color:      'white',
                            fontSize:   '0.65rem',
                          }}
                        >
                          Popular
                        </span>
                      )}
                    </div>
                    <div
                      className="text-xs mt-1.5 pl-9"
                      style={{ color: isActive ? 'var(--color-on-surface-variant)' : 'rgba(255,255,255,0.5)' }}
                    >
                      {tagline}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right – detail panel */}
            <div
              className="lg:col-span-3 rounded-2xl flex flex-col gap-5"
              style={{ background: 'white', padding: '1.75rem 2rem' }}
            >
              {/* Price + label */}
              <div className="flex items-baseline gap-2">
                <span
                  className="text-4xl font-extrabold"
                  style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-primary)' }}
                >
                  {active.price}
                </span>
                <span className="text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>one-time</span>
                {active.featured && (
                  <span
                    className="ml-auto text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: 'var(--color-secondary-container)', color: 'var(--color-on-secondary-container)' }}
                  >
                    Most Popular
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-extrabold mb-1" style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-on-surface)' }}>
                  {active.label}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-on-surface-variant)' }}>
                  {active.description}
                </p>
              </div>

              {/* Perks */}
              <ul className="space-y-2">
                {active.perks.map(perk => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm">
                    <span className="material-symbols-outlined flex-shrink-0" style={{ fontSize: '1.05rem', color: 'var(--color-primary)' }}>check_circle</span>
                    <span style={{ color: 'var(--color-on-surface)' }}>{perk}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                to="/donate"
                className="btn w-full text-center font-bold mt-1"
                style={{
                  background:    'var(--color-primary)',
                  color:         'white',
                  padding:       '0.875rem',
                  borderRadius:  '9999px',
                  fontSize:      '0.9375rem',
                  display:       'block',
                  letterSpacing: '0.01em',
                }}
              >
                Donate {active.price} →
              </Link>

              <p className="text-center text-xs" style={{ color: 'var(--color-on-surface-variant)', marginTop: '-0.25rem' }}>
                Secure payment &nbsp;·&nbsp; 100% goes to the cause
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}