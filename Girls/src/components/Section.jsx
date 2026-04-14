import { useState } from 'react';
import { Link } from 'react-router-dom';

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

          {/* Heading */}
          <div className="lg:col-span-1">
            <h2
              id="problem-heading"
              className="text-4xl font-extrabold mb-6"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              The Silent Crisis
            </h2>
            <p className="leading-relaxed mb-8" style={{ color: 'var(--color-on-surface-variant)' }}>
              In many communities, menstruation remains a barrier to basic rights. We are fighting to rewrite this narrative.
            </p>
            <div
              className="h-1.5 w-24 rounded-full"
              style={{ background: 'var(--color-secondary)' }}
            />
          </div>

          {/* Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProblemCard
              icon="inventory_2"
              iconColor="var(--color-secondary)"
              title="Period Poverty"
              body="Lack of access to affordable sanitary products forces many to use unsafe alternatives."
            />
            <ProblemCard
              icon="school"
              iconColor="var(--color-primary)"
              title="School Absenteeism"
              body="Girls miss up to 20% of the school year due to lack of menstrual management resources."
            />
            <div className="md:col-span-2">
              <ProblemCard
                icon="forum"
                iconColor="var(--color-on-tertiary-container)"
                title="Menstrual Stigma"
                body="Deep-rooted taboos prevent open conversation, leading to shame and misinformation among young girls."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon, iconColor, title, body }) {
  return (
    <article
      className="card-surface p-8 rounded-2xl group"
      style={{ transition: 'var(--transition-base)' }}
    >
      <div
        className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-card"
      >
        <span className="material-symbols-outlined" style={{ color: iconColor }}>
          {icon}
        </span>
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-on-surface-variant)' }}>
        {body}
      </p>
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
          <h2
            id="mission-heading"
            className="text-3xl font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Our Holistic Mission
          </h2>
          <p style={{ color: 'var(--color-on-surface-variant)', maxWidth: '36rem', margin: '0 auto' }}>
            Tackling the issue from every angle to ensure sustainable, long-term impact.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:h-[600px]">

          {/* Large tile */}
          <div
            className="md:col-span-2 md:row-span-2 rounded-2xl shadow-editorial flex flex-col justify-end relative overflow-hidden group"
            style={{ background: 'var(--color-surface-container-lowest)', minHeight: '280px' }}
          >
            <div
              className="absolute inset-0 group-hover:scale-110 transition-transform duration-700"
              style={{
                background: 'linear-gradient(135deg, rgba(244,217,255,0.4) 0%, rgba(133,246,229,0.2) 100%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 p-8">
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                Provide Menstrual Kits
              </h3>
              <p style={{ color: 'var(--color-on-surface-variant)' }}>
                Distributing biodegradable and reusable kits to girls in rural communities.
              </p>
            </div>
          </div>

          {/* Educate */}
          <div
            className="md:col-span-2 rounded-2xl relative overflow-hidden p-8"
            style={{
              background: 'var(--color-tertiary-container)',
              color: 'var(--color-on-tertiary-container)',
            }}
          >
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-headline)' }}>
                Educate Communities
              </h3>
              <p style={{ opacity: 0.85 }}>
                Workshops for girls, boys, and community leaders to break the cycle of silence.
              </p>
            </div>
            <span
              className="material-symbols-outlined absolute -bottom-4 -right-4 opacity-10"
              style={{ fontSize: '6rem' }}
              aria-hidden="true"
            >
              auto_stories
            </span>
          </div>

          {/* Keep in school */}
          <div
            className="rounded-2xl p-8 flex flex-col justify-between"
            style={{
              background: 'var(--color-secondary-container)',
              color: 'var(--color-on-secondary-container)',
            }}
          >
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">
              trending_up
            </span>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-headline)' }}>
              Keep Girls in School
            </h3>
          </div>

          {/* Economic */}
          <div
            className="rounded-2xl p-8 flex flex-col justify-between"
            style={{
              background: 'var(--color-primary-container)',
              color: 'var(--color-on-primary-container)',
            }}
          >
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">
              payments
            </span>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-headline)' }}>
              Economic Empowerment
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Impact / Stats Section ──────────────────────────────────────────────── */
export function ImpactSection() {
  const stats = [
    { value: '15K+', label: 'Girls Supported',      sub: 'Through kits and direct education programs.',  color: 'var(--color-primary)'           },
    { value: '50K+', label: 'Kits Distributed',     sub: 'Sustainable menstrual products provided.',      color: 'var(--color-secondary)'          },
    { value: '120',  label: 'Communities Reached',  sub: 'Active outreach across multiple districts.',    color: 'var(--color-on-tertiary-container)' },
  ];

  return (
    <section
      id="impact"
      className="py-24 px-6 md:px-8 overflow-hidden"
      style={{ background: 'var(--color-surface)' }}
      aria-labelledby="impact-heading"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Map illustration */}
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full scale-150 pointer-events-none"
            style={{ background: 'rgba(78,0,120,0.04)', filter: 'blur(60px)' }}
            aria-hidden="true"
          />
          <div
            className="relative bg-white p-6 rounded-2xl shadow-elevated -rotate-3 hover:rotate-0 transition-transform duration-500"
          >
            <div
              className="aspect-square rounded-lg overflow-hidden flex items-center justify-center"
              style={{ background: 'var(--color-surface-container)' }}
            >
              <div className="text-center p-8">
                <span
                  className="material-symbols-outlined mb-4 block"
                  style={{ fontSize: '5rem', color: 'rgba(78,0,120,0.18)' }}
                  aria-hidden="true"
                >
                  map
                </span>
                <p
                  className="text-sm font-medium italic"
                  style={{ color: 'var(--color-on-surface-variant)' }}
                >
                  Active across 10+ regions in Ghana
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Numbers */}
        <div>
          <h2
            id="impact-heading"
            className="text-4xl font-extrabold mb-12"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Our Reach So Far
          </h2>

          <div className="space-y-12">
            {stats.map(({ value, label, sub, color }) => (
              <div key={label} className="flex items-center gap-8">
                <span
                  className="stat-number"
                  style={{ color }}
                >
                  {value}
                </span>
                <div>
                  <h4 className="font-bold text-lg">{label}</h4>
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

/* ─── Get Involved / Volunteer Form ──────────────────────────────────────── */
export function GetInvolvedSection() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', location: '', role: 'Field Volunteer',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire to your backend endpoint
    await new Promise(r => setTimeout(r, 900));
    setSubmitted(true);
    setLoading(false);
  }

  const perks = [
    'Volunteer for field outreach',
    'Advocate for policy change',
    'Sponsor local workshops',
  ];

  return (
    <section
      id="get-involved"
      className="py-24 px-6 md:px-8 rounded-t-[3rem]"
      style={{ background: 'var(--color-surface-container-high)' }}
      aria-labelledby="involved-heading"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left */}
        <div>
          <h2
            id="involved-heading"
            className="text-4xl font-extrabold mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Be the Change
          </h2>
          <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--color-on-surface-variant)' }}>
            Join our community of volunteers, partners, and advocates. Whether you're a student, a professional, or an organisation, there's a place for you in this movement.
          </p>

          <ul className="space-y-6">
            {perks.map(p => (
              <li key={p} className="flex gap-4 items-start">
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{ background: 'var(--color-primary)' }}
                >
                  <span className="material-symbols-outlined text-white" style={{ fontSize: '0.875rem' }}>
                    check
                  </span>
                </div>
                <p className="font-medium">{p}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="card p-8 md:p-12 shadow-elevated">
          {submitted ? (
            <div className="text-center py-8">
              <span className="material-symbols-outlined text-5xl mb-4 block" style={{ color: 'var(--color-primary)' }}>
                check_circle
              </span>
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-headline)' }}>
                You're in!
              </h3>
              <p style={{ color: 'var(--color-on-surface-variant)' }}>
                Thank you for joining the movement. We'll be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-headline)' }}>
                Join the Movement
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField label="First Name" name="firstName" value={form.firstName}
                  onChange={handleChange} placeholder="Jane" />
                <FormField label="Last Name" name="lastName" value={form.lastName}
                  onChange={handleChange} placeholder="Doe" />
              </div>
              <div className="space-y-6 mb-6">
                <FormField label="Phone Number" name="phone" type="tel" value={form.phone}
                  onChange={handleChange} placeholder="+233 ..." />
                <FormField label="Location (City/Town)" name="location" value={form.location}
                  onChange={handleChange} placeholder="Accra" />
              </div>

              <div className="mb-8">
                <label className="form-label">How can you help?</label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>Field Volunteer</option>
                  <option>Corporate Partner</option>
                  <option>Content Creator</option>
                  <option>General Inquiries</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
                style={{ padding: '1rem', fontSize: '1rem' }}
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <span className="spinner" style={{ width: '1.25rem', height: '1.25rem', borderWidth: '2px' }} />
                    Submitting…
                  </span>
                ) : 'Join the Movement'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FormField({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label className="form-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="form-input"
        autoComplete="off"
      />
    </div>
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
  ];

  return (
    <section
      id="education"
      className="py-24 px-6 md:px-8"
      style={{ background: 'var(--color-surface)' }}
      aria-labelledby="education-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="font-bold tracking-widest text-xs uppercase block mb-2"
            style={{ color: 'var(--color-tertiary-container)' }}
          >
            Knowledge Hub
          </span>
          <h2
            id="education-heading"
            className="text-4xl font-extrabold"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Breaking Myths, Building Facts
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <FAQItem key={i} {...item} />
          ))}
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
        <h3 className="text-lg font-bold pr-4">{q}</h3>
        <span
          className="material-symbols-outlined transition-transform duration-300 flex-shrink-0"
          style={{
            color: 'var(--color-primary)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          expand_more
        </span>
      </div>

      <div
        className={`faq-answer ${open ? 'open' : ''}`}
        aria-hidden={!open}
      >
        <div className="px-6 pb-6" style={{ color: 'var(--color-on-surface-variant)' }}>
          {prefix && (
            <p
              className="font-bold mb-1"
              style={{ color: 'var(--color-on-tertiary-container)' }}
            >
              {prefix}
            </p>
          )}
          {a}
        </div>
      </div>
    </div>
  );
}

/* ─── Donation Tiers Section ──────────────────────────────────────────────── */
export function DonationSection() {
  const tiers = [
    {
      price: '$5',
      label: 'Basic Support',
      description: 'Provides immediate disposable sanitary supplies for one month.',
      featured: false,
    },
    {
      price: '$10',
      label: 'Full Kit',
      description: 'Provides a complete reusable kit, education booklet, and carrying pouch.',
      featured: true,
    },
    {
      price: '$25',
      label: 'Sponsor a Girl',
      description: 'Full support for a girl for an entire year, including ongoing education.',
      featured: false,
    },
  ];

  return (
    <section
      id="donate"
      className="py-24 px-6 md:px-8"
      aria-labelledby="donate-heading"
    >
      <div
        className="max-w-7xl mx-auto rounded-[3rem] overflow-hidden relative shadow-elevated"
        style={{ background: 'var(--color-primary)' }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-20 rounded-full pointer-events-none"
          style={{
            background: 'var(--color-secondary)',
            filter: 'blur(100px)',
            transform: 'translate(30%, -30%)',
          }}
          aria-hidden="true"
        />

        <div
          className="relative z-10 px-8 py-20 text-center"
          style={{ color: 'var(--color-on-primary)' }}
        >
          <h2
            id="donate-heading"
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Sponsor a Dignity Kit
          </h2>
          <p
            className="max-w-xl mx-auto mb-16 text-lg"
            style={{ color: 'var(--color-on-primary-container)' }}
          >
            Your small contribution provides life-changing resources for a girl in need.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map(({ price, label, description, featured }) => (
              <div
                key={label}
                className={`rounded-3xl p-8 transition-all ${
                  featured
                    ? 'bg-white shadow-elevated md:-translate-y-4'
                    : 'border border-white/10 hover:bg-white/20'
                }`}
                style={!featured ? { background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' } : {}}
              >
                <div
                  className="text-4xl font-extrabold mb-2"
                  style={{
                    fontFamily: 'var(--font-headline)',
                    color: featured ? 'var(--color-primary)' : 'inherit',
                  }}
                >
                  {price}
                </div>
                <h4
                  className="text-xl font-bold mb-4"
                  style={{ color: featured ? 'var(--color-primary)' : 'inherit' }}
                >
                  {label}
                </h4>
                <p
                  className="text-sm mb-8"
                  style={{
                    color: featured ? 'var(--color-on-surface-variant)' : 'rgba(255,255,255,0.8)',
                  }}
                >
                  {description}
                </p>
                <Link
                  to="/donate"
                  className={`btn w-full ${featured ? '' : ''}`}
                  style={{
                    background: featured ? 'var(--color-secondary)' : 'white',
                    color:      featured ? 'var(--color-on-secondary)' : 'var(--color-primary)',
                    padding: '0.875rem',
                    borderRadius: '9999px',
                    fontWeight: 700,
                    display: 'block',
                    textAlign: 'center',
                  }}
                >
                  {featured ? 'Most Popular' : 'Choose'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}