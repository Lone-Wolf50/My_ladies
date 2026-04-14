import { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import {
  ProblemSection,
  MissionSection,
  ImpactSection,
  GetInvolvedSection,
  EducationSection,
  DonationSection,
} from '../components/Section';

/* ─── Home ────────────────────────────────────────────────────────────────── */
export function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <MissionSection />
      <ImpactSection />
      <GetInvolvedSection />
      <EducationSection />
      <DonationSection />
    </main>
  );
}

/* ─── About ───────────────────────────────────────────────────────────────── */
export function AboutPage() {
  const milestones = [
    {
      year: '2019',
      title: 'The Beginning',
      description: 'Founded in Accra with a mission to break the silence around menstrual health.',
      icon: 'favorite',
    },
    {
      year: '2020',
      title: 'First Distribution',
      description: '500 reusable dignity kits distributed to rural schools in Greater Accra.',
      icon: 'inventory_2',
    },
    {
      year: '2021',
      title: 'Expansion',
      description: 'Expanded to 15 communities. Trained 100+ peer educators.',
      icon: 'groups',
    },
    {
      year: '2023',
      title: 'Regional Impact',
      description: '50K+ kits distributed across Ghana. Reached 15K+ girls.',
      icon: 'verify',
    },
  ];

  const team = [
    { role: 'Founder & CEO', count: '1', icon: 'person' },
    { role: 'Volunteer Educators', count: '150+', icon: 'school' },
    { role: 'Community Partners', count: '45', icon: 'handshake' },
    { role: 'Health Advocates', count: '80+', icon: 'health_and_safety' },
  ];

  return (
    <main>
      {/* Hero */}
      <div 
        className="py-24 px-6 md:px-8 text-center"
        style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)' }}
      >
        <span className="badge badge-primary mb-4 inline-block" style={{ background: 'rgba(255,255,255,0.2)' }}>Our Story</span>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white" style={{ fontFamily: 'var(--font-headline)' }}>
          About Living Journal
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-white opacity-90">
          A grassroots movement breaking the stigma around period poverty and menstrual health in Ghana.
        </p>
      </div>

      {/* Our Journey Timeline */}
      <div className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
          Our Journey
        </h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary opacity-30" />
          
          <div className="space-y-12">
            {milestones.map((milestone, idx) => (
              <div key={idx} className={`flex gap-8 items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Content */}
                <div className="flex-1">
                  <div className="card shadow-card p-8 rounded-2xl hover:shadow-lg transition-shadow">
                    <span className="badge badge-secondary mb-3 inline-block">{milestone.year}</span>
                    <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>
                      {milestone.title}
                    </h3>
                    <p style={{ color: 'var(--color-on-surface-variant)' }}>{milestone.description}</p>
                  </div>
                </div>
                {/* Circle */}
                <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full bg-primary text-white items-center justify-center shadow-card">
                  <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>{milestone.icon}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="py-20 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card shadow-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary opacity-10 group-hover:opacity-20 transition-opacity" />
              <span className="material-symbols-outlined mb-4 block text-4xl text-primary">visibility</span>
              <h3 className="text-2xl font-bold mb-3 relative z-10" style={{ fontFamily: 'var(--font-headline)' }}>Our Vision</h3>
              <p className="text-sm leading-relaxed relative z-10" style={{ color: 'var(--color-on-surface-variant)' }}>
                A Ghana where every girl can thrive, learn, and lead — free from the burden of period poverty and shame.
              </p>
            </div>
            <div className="card shadow-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-secondary opacity-10 group-hover:opacity-20 transition-opacity" />
              <span className="material-symbols-outlined mb-4 block text-4xl text-secondary">flag</span>
              <h3 className="text-2xl font-bold mb-3 relative z-10" style={{ fontFamily: 'var(--font-headline)' }}>Our Mission</h3>
              <p className="text-sm leading-relaxed relative z-10" style={{ color: 'var(--color-on-surface-variant)' }}>
                Distribute sustainable menstrual products and deliver age-appropriate health education to underserved girls.
              </p>
            </div>
            <div className="card shadow-card p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-tertiary opacity-10 group-hover:opacity-20 transition-opacity" />
              <span className="material-symbols-outlined mb-4 block text-4xl text-tertiary">favorite</span>
              <h3 className="text-2xl font-bold mb-3 relative z-10" style={{ fontFamily: 'var(--font-headline)' }}>Our Values</h3>
              <p className="text-sm leading-relaxed relative z-10" style={{ color: 'var(--color-on-surface-variant)' }}>
                Dignity, sustainability, community-led change, and radical inclusion guide everything we do.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Team */}
      <div className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
          Our Team
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map(({ role, count, icon }, idx) => (
            <div key={idx} className="card shadow-card p-6 rounded-2xl text-center hover:shadow-lg transition-shadow">
              <span className="material-symbols-outlined block text-4xl text-primary mb-3 mx-auto">{icon}</span>
              <div className="text-3xl font-bold text-primary mb-1">{count}</div>
              <p className="text-sm font-medium" style={{ color: 'var(--color-on-surface-variant)' }}>{role}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

/* ─── Impact ──────────────────────────────────────────────────────────────── */
export function ImpactPage() {
  const stats = [
    { number: '15K+', label: 'Girls Supported', color: 'var(--color-primary)', icon: 'volunteer_activism' },
    { number: '50K+', label: 'Kits Distributed', color: 'var(--color-secondary)', icon: 'inventory_2' },
    { number: '120', label: 'Communities Reached', color: 'var(--color-tertiary)', icon: 'location_on' },
    { number: '98%', label: 'School Attendance Increase', color: 'var(--color-error)', icon: 'trending_up' },
  ];

  const projects = [
    {
      title: 'Rural School Program',
      description: 'Distributing dignity kits and education to schools in underserved rural areas.',
      image: 'https://images.unsplash.com/photo-1427504494906-46b53e2b654c?w=400&h=300&fit=crop',
      impact: 'Reached 8,500 girls',
    },
    {
      title: 'Peer Educator Training',
      description: 'Empowering youth to become advocates for menstrual health in their communities.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      impact: 'Trained 150+ educators',
    },
    {
      title: 'Health Awareness Campaigns',
      description: 'Breaking stigma through community events and public education initiatives.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      impact: 'Reached 25K+ people',
    },
    {
      title: 'Policy Advocacy',
      description: 'Working with government to integrate menstrual health into national curriculum.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      impact: '3 schools integrated program',
    },
  ];

  return (
    <main>
      {/* Hero */}
      <div 
        className="py-24 px-6 md:px-8 text-center"
        style={{ background: 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-tertiary) 100%)' }}
      >
        <span className="badge badge-secondary mb-4 inline-block" style={{ background: 'rgba(255,255,255,0.2)' }}>Impact</span>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white" style={{ fontFamily: 'var(--font-headline)' }}>
          Our Impact
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-white opacity-90">
          Real numbers, real girls, real change across Ghana.
        </p>
      </div>

      {/* Key Stats */}
      <div className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map(({ number, label, color, icon }, idx) => (
            <div key={idx} className="card shadow-card p-8 rounded-2xl text-center group hover:shadow-lg transition-all">
              <span className="material-symbols-outlined block text-5xl mb-3 mx-auto" style={{ color }}>{icon}</span>
              <div className="text-4xl font-extrabold mb-2" style={{ color }}>{number}</div>
              <p className="text-sm font-medium" style={{ color: 'var(--color-on-surface-variant)' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Gallery */}
      <div className="py-20 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
            Our Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(({ title, description, image, impact }, idx) => (
              <div key={idx} className="card shadow-card rounded-2xl overflow-hidden group hover:shadow-xl transition-all">
                <div className="relative w-full h-48 overflow-hidden bg-surface-container">
                  <img 
                    src={image} 
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>{title}</h3>
                  <p className="text-sm mb-6" style={{ color: 'var(--color-on-surface-variant)' }}>{description}</p>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="text-sm font-medium text-primary">{impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ─── Education ───────────────────────────────────────────────────────────── */
export function EducationPage() {
  const resources = [
    {
      category: 'Health Facts',
      icon: 'health_and_safety',
      items: [
        'Understanding Your Menstrual Cycle',
        'Common Period Myths Debunked',
        'Menstrual Health & Nutrition',
        'When to Seek Medical Help',
      ],
    },
    {
      category: 'Product Care',
      icon: 'inventory_2',
      items: [
        'How to Use Reusable Pads',
        'Washing & Maintenance Guide',
        'Storage Tips for Longevity',
        'Eco-Friendly Alternatives',
      ],
    },
    {
      category: 'Mental Health',
      icon: 'favorite',
      items: [
        'Managing Period Emotions',
        'Dealing with Stigma & Shame',
        'Self-Care During Your Period',
        'Building Confidence & Pride',
      ],
    },
    {
      category: 'Community',
      icon: 'groups',
      items: [
        'Talking to Your Family',
        'Peer Support Groups',
        'Getting Involved as Volunteer',
        'Advocacy Opportunities',
      ],
    },
  ];

  const guides = [
    {
      title: 'The Complete Menstrual Health Guide',
      description: 'A comprehensive resource covering everything from biology to self-care.',
      format: 'PDF Guide',
      downloads: '2.5K',
    },
    {
      title: 'Educator Toolkit',
      description: 'Resources for teachers and peer educators to lead workshops.',
      format: 'Toolkit',
      downloads: '890',
    },
    {
      title: 'Parent Conversation Guide',
      description: 'Help parents discuss menstruation confidently with their daughters.',
      format: 'PDF Guide',
      downloads: '1.2K',
    },
  ];

  return (
    <main>
      {/* Hero */}
      <div 
        className="py-24 px-6 md:px-8 text-center"
        style={{ background: 'linear-gradient(135deg, var(--color-tertiary) 0%, var(--color-primary) 100%)' }}
      >
        <span className="badge badge-tertiary mb-4 inline-block" style={{ background: 'rgba(255,255,255,0.2)' }}>Learn</span>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white" style={{ fontFamily: 'var(--font-headline)' }}>
          Education Hub
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-white opacity-90">
          Knowledge is power. Explore facts, guides, and community resources to understand and celebrate your body.
        </p>
      </div>

      {/* Resource Categories */}
      <div className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
          Learning Topics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map(({ category, icon, items }, idx) => (
            <div key={idx} className="card shadow-card p-8 rounded-2xl group hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-3xl text-primary">{icon}</span>
                <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-headline)' }}>{category}</h3>
              </div>
              <ul className="space-y-3">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-lg mt-1 flex-shrink-0">arrow_right</span>
                    <span style={{ color: 'var(--color-on-surface-variant)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Downloadable Guides */}
      <div className="py-20 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
            Download Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guides.map(({ title, description, format, downloads }, idx) => (
              <div key={idx} className="card shadow-card p-8 rounded-2xl flex flex-col hover:shadow-lg transition-shadow">
                <span className="material-symbols-outlined text-5xl text-secondary mb-4">description</span>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>{title}</h3>
                <p className="text-sm mb-6 flex-grow" style={{ color: 'var(--color-on-surface-variant)' }}>{description}</p>
                <div className="flex items-center justify-between border-t pt-4 border-surface-container">
                  <span className="text-xs font-medium text-secondary">{format}</span>
                  <span className="text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>{downloads} downloads</span>
                </div>
                <button className="btn btn-primary w-full mt-4">Download</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ─── Donate ──────────────────────────────────────────────────────────────── */
export function DonatePage() {
  const [selectedTier, setSelectedTier] = useState(null);

  const tiers = [
    {
      name: 'Friend',
      amount: '₵50',
      description: 'Support a student for one month',
      features: [
        'Provides essential hygiene education',
        'Recognition on supporter wall',
        'Monthly impact report',
      ],
      color: 'var(--color-primary)',
      icon: 'favorite',
      image: 'https://images.unsplash.com/photo-1469026238255-cd155287623f?w=400&h=300&fit=crop',
    },
    {
      name: 'Champion',
      amount: '₵250',
      description: 'Sponsor a complete dignity kit',
      features: [
        'Full reusable pad kit for one girl',
        'Digital certificate of impact',
        'Quarterly newsletter updates',
        'Direct impact story from recipient',
      ],
      color: 'var(--color-secondary)',
      icon: 'star',
      popular: true,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    },
    {
      name: 'Catalyst',
      amount: '₵1,000',
      description: 'Fund a community workshop',
      features: [
        'Train 50 girls in a community',
        'Workshop supplies included',
        'Video documentation of impact',
        'Named as community sponsor',
        'Private impact briefing call',
      ],
      color: 'var(--color-tertiary)',
      icon: 'lightning_bolt',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    },
  ];

  const impactStories = [
    {
      name: 'Ama',
      age: '15',
      story: 'With access to a dignity kit and education, I went from missing 8 days of school each month to perfect attendance.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Kofi',
      age: '16',
      story: 'As a peer educator, I helped 200+ girls understand their bodies without shame. That power came from this organization.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Abena',
      age: '18',
      story: 'I went from feeling ashamed to becoming a health advocate in my school. Living Journal changed my perspective completely.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
  ];

  return (
    <main>
      {/* Hero */}
      <div 
        className="py-24 px-6 md:px-8 text-center"
        style={{ background: 'linear-gradient(135deg, var(--color-error) 0%, var(--color-secondary) 100%)' }}
      >
        <span className="badge badge-error mb-4 inline-block" style={{ background: 'rgba(255,255,255,0.2)' }}>Support</span>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-white" style={{ fontFamily: 'var(--font-headline)' }}>
          Make a Difference
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-white opacity-90">
          Every contribution helps us break the stigma and provide menstrual health support to girls in need.
        </p>
      </div>

      {/* Donation Tiers */}
      <div className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
          Choose Your Impact Level
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map(({ name, amount, description, features, color, icon, popular, image }, idx) => (
            <div 
              key={idx} 
              className={`card rounded-3xl overflow-hidden transition-all cursor-pointer group ${
                selectedTier === idx ? 'ring-4 shadow-xl scale-105' : popular ? 'ring-2 shadow-lg' : 'shadow-card'
              } hover:shadow-2xl hover:scale-105`}
              style={{ borderColor: selectedTier === idx ? color : popular ? color : 'transparent', borderWidth: selectedTier === idx ? '4px' : popular ? '2px' : '0px' }}
              onClick={() => setSelectedTier(idx)}
            >
              {/* Image Section */}
              <div className="relative w-full h-48 overflow-hidden bg-surface-container">
                <img 
                  src={image} 
                  alt={name}
                  className="w-full h-full object-cover"
                />
                {selectedTier === idx && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-5xl text-white" style={{ opacity: 0.8 }}>check_circle</span>
                  </div>
                )}
              </div>
              
              {/* Content Section */}
              <div className="p-8">
                {popular && (
                  <div className="mb-4">
                    <span className="badge badge-secondary">Most Popular</span>
                  </div>
                )}
                <span className="material-symbols-outlined block text-5xl mb-4" style={{ color }}>{icon}</span>
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-headline)', color }}>{name}</h3>
                <div className="text-4xl font-extrabold mb-2" style={{ color }}>{amount}</div>
                <p className="text-sm mb-8" style={{ color: 'var(--color-on-surface-variant)' }}>{description}</p>
                <ul className="space-y-3 mb-12">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-lg" style={{ color }}>check_circle</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  data-donate-btn={idx}
                  className="btn w-full px-8 py-4 md:px-10 md:py-5 text-lg md:text-xl font-bold rounded-full transition-all group-hover:shadow-lg"
                  style={{ background: color, color: 'white' }}
                  onClick={() => setSelectedTier(idx)}
                >
                  Donate {amount}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Stories */}
      <div className="py-20 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-16 text-center" style={{ fontFamily: 'var(--font-headline)' }}>
            Stories of Change
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impactStories.map(({ name, age, story, image }, idx) => (
              <div key={idx} className="card shadow-card rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative w-full h-64 overflow-hidden bg-surface-container">
                  <img 
                    src={image} 
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--font-headline)' }}>{name}</h3>
                      <p className="text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>Age {age}</p>
                    </div>
                  </div>
                  <p className="text-sm italic" style={{ color: 'var(--color-on-surface-variant)' }}>"{story}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ─── Dashboard ───────────────────────────────────────────────────────────── */
export function DashboardPage() {
  return (
    <main className="py-16 px-6 md:px-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-2" style={{ fontFamily: 'var(--font-headline)' }}>
        Dashboard
      </h1>
      <p className="mb-12" style={{ color: 'var(--color-on-surface-variant)' }}>
        Here's what's happening in the movement.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { icon: 'volunteer_activism', label: 'Girls Supported',     value: '15K+', color: 'var(--color-primary)' },
          { icon: 'inventory_2',        label: 'Kits Distributed',    value: '50K+', color: 'var(--color-secondary)' },
          { icon: 'groups',             label: 'Communities Reached', value: '120',  color: 'var(--color-on-tertiary-container)' },
        ].map(({ icon, label, value, color }) => (
          <div key={label} className="card shadow-card p-6 rounded-2xl">
            <span className="material-symbols-outlined mb-3 block" style={{ color, fontSize: '1.75rem' }}>
              {icon}
            </span>
            <div className="stat-number" style={{ color, fontSize: '2.5rem' }}>{value}</div>
            <p className="text-sm font-medium mt-1" style={{ color: 'var(--color-on-surface-variant)' }}>{label}</p>
          </div>
        ))}
      </div>

      <div className="card shadow-card p-8 rounded-2xl">
        <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-headline)' }}>About the Movement</h2>
        <p style={{ color: 'var(--color-on-surface-variant)' }}>
          Living Journal is working to ensure every girl has access to menstrual health products and education. 
          Follow our progress and learn how you can contribute to making a difference.
        </p>
      </div>
    </main>
  );
}

/* ─── 404 ─────────────────────────────────────────────────────────────────── */
export function NotFoundPage() {
  return (
    <main className="py-32 px-6 text-center">
      <div
        className="text-9xl font-extrabold mb-4"
        style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-primary-fixed)' }}
      >
        404
      </div>
      <h1 className="text-3xl font-extrabold mb-4" style={{ fontFamily: 'var(--font-headline)' }}>
        Page not found
      </h1>
      <p className="mb-10" style={{ color: 'var(--color-on-surface-variant)' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary" style={{ padding: '0.875rem 2rem' }}>
        Back to Home
      </Link>
    </main>
  );
}