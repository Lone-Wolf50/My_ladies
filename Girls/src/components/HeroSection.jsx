import { Link } from 'react-router-dom';
import heroImage from '../assets/hero-girl.png'; // swap with your actual asset path

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center overflow-hidden asymmetric-clip gradient-mesh"
      aria-labelledby="hero-heading"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary-fixed) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-tertiary-fixed) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 py-24 items-center w-full">

        {/* Text */}
        <div className="lg:col-span-7 z-10 animate-fade-in">
          <span className="badge badge-primary mb-6">
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>star</span>
            Empowering Ghana's Youth
          </span>

          <h1
            id="hero-heading"
            className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-8"
            style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-on-surface)' }}
          >
            Ending Period Poverty,{' '}
            <br />
            <span
              className="italic"
              style={{ color: 'var(--color-primary)' }}
            >
              One Girl
            </span>{' '}
            at a Time
          </h1>

          <p
            className="text-lg md:text-xl max-w-xl leading-relaxed mb-10"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            Every girl deserves dignity, education, and access to menstrual care. We're bridging the gap through sustainable solutions and community-led education across Ghana.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/donate" className="btn btn-primary text-lg" style={{ padding: '1rem 2rem' }}>
              Donate Now
            </Link>
            <Link to="/about" className="btn btn-secondary text-lg" style={{ padding: '1rem 2rem' }}>
              Get Involved
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="lg:col-span-5 relative group animate-fade-in delay-200">
          {/* Floating glow */}
          <div
            className="absolute -top-10 -right-10 w-64 h-64 rounded-full opacity-30 group-hover:opacity-50 transition-opacity pointer-events-none"
            style={{ background: 'var(--color-secondary-fixed)', filter: 'blur(60px)' }}
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full opacity-30 group-hover:opacity-50 transition-opacity pointer-events-none"
            style={{ background: 'var(--color-tertiary-fixed)', filter: 'blur(60px)' }}
            aria-hidden="true"
          />

          <img
            src={heroImage}
            alt="Young Ghanaian girl smiling"
            className="relative rounded-2xl shadow-elevated object-cover aspect-[4/5] group-hover:scale-[1.02] transition-transform duration-500"
            style={{ width: '100%' }}
            loading="eager"
          />

          {/* Floating stat badge */}
          <div
            className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-5 py-4 shadow-elevated animate-fade-in delay-400"
          >
            <div className="flex items-center gap-3">
              <span
                className="text-2xl font-extrabold"
                style={{ fontFamily: 'var(--font-headline)', color: 'var(--color-primary)' }}
              >
                15K+
              </span>
              <span className="text-sm font-medium" style={{ color: 'var(--color-on-surface-variant)' }}>
                Girls<br />Supported
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}