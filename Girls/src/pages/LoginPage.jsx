import { useState, useEffect } from 'react';

import { Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/Supabaseclient';
import {
  validateEmail,
  
  sanitizeEmail,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
} from '../utils/authUtils';

export default function LoginPage() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname ?? '/dashboard';

  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [serverError, setServerError] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [blockMsg, setBlockMsg] = useState('');

  /* Check rate limit on mount / email change */
  useEffect(() => {
    if (!form.email) return;
    const { blocked: b, resetAt } = checkRateLimit('login', form.email);
    if (b) {
      const mins = Math.ceil((resetAt - Date.now()) / 60_000);
      setBlocked(true);
      setBlockMsg(`Too many attempts. Try again in ${mins} minute${mins !== 1 ? 's' : ''}.`);
    } else {
      setBlocked(false);
      setBlockMsg('');
    }
  }, [form.email]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: null }));
    setServerError('');
  }

  function validate() {
    const errs = {};
    const emailErr = validateEmail(form.email);
    if (emailErr) errs.email = emailErr;
    if (!form.password) errs.password = 'Password is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate() || blocked) return;

    const cleanEmail = sanitizeEmail(form.email);
    const { blocked: b } = checkRateLimit('login', cleanEmail);
    if (b) return;

    setLoading(true);
    setServerError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email:    cleanEmail,
        password: form.password,
      });

      if (error) {
        recordFailedAttempt('login', cleanEmail);
        // Generic message — never expose whether email exists
        setServerError('Invalid email or password. Please try again.');
      } else {
        clearRateLimit('login', cleanEmail);
        navigate(from, { replace: true });
      }
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      {/* Brand Panel (desktop only) */}
      <BrandPanel />

      {/* Form Panel */}
      <div className="auth-panel">
        <div className="auth-card animate-scale-in">
          {/* Logo (mobile) */}
          <Link
            to="/"
            className="block md:hidden text-center text-xl font-extrabold text-primary mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Living Journal
          </Link>

          <h1
            className="text-2xl font-extrabold mb-1"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Welcome back
          </h1>
          <p className="mb-8 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Sign in to your account to continue.
          </p>

          {/* Server / rate-limit error */}
          {(serverError || blocked) && (
            <div
              className="mb-6 p-4 rounded-xl text-sm flex gap-3 items-start"
              style={{ background: 'var(--color-error-container)', color: 'var(--color-on-error-container)' }}
              role="alert"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', flexShrink: 0 }}>
                error
              </span>
              {blocked ? blockMsg : serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-5">
              <label className="form-label" htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="you@example.com"
                aria-describedby={errors.email ? 'email-error' : undefined}
                disabled={loading}
              />
              {errors.email && (
                <p id="email-error" className="form-error">
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="••••••••"
                  aria-describedby={errors.password ? 'pass-error' : undefined}
                  disabled={loading}
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: 'var(--color-outline)' }}>
                    {showPass ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {errors.password && (
                <p id="pass-error" className="form-error">
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Forgot password */}
            <div className="text-right mb-8">
              <Link
                to="/forgot-password"
                className="text-sm font-medium hover:underline"
                style={{ color: 'var(--color-primary)' }}
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading || blocked}
              className="btn btn-primary w-full"
              style={{ padding: '1rem', fontSize: '1rem' }}
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <span className="spinner" style={{ width: '1.1rem', height: '1.1rem', borderWidth: '2px' }} />
                  Signing in…
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p
            className="text-center text-sm mt-6"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold hover:underline"
              style={{ color: 'var(--color-primary)' }}
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Shared brand panel ──────────────────────────────────────────────────── */
function BrandPanel() {
  return (
    <div
      className="hidden lg:flex auth-brand-panel"
      style={{ background: 'var(--color-primary)' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20"
        style={{ background: 'var(--color-secondary)', filter: 'blur(80px)', transform: 'translate(30%,-30%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15"
        style={{ background: 'var(--color-tertiary-fixed)', filter: 'blur(60px)', transform: 'translate(-30%,30%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-12" style={{ color: 'var(--color-on-primary)' }}>
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tighter block mb-6"
          style={{ fontFamily: 'var(--font-headline)', color: 'inherit' }}
        >
          Living Journal
        </Link>
        <p className="text-lg opacity-90 max-w-xs mx-auto leading-relaxed">
          Ending period poverty, one girl at a time — across Ghana and beyond.
        </p>

        <div className="mt-12 flex flex-col gap-4">
          {[
            { icon: 'volunteer_activism', text: '15K+ girls supported' },
            { icon: 'local_shipping',     text: '50K+ kits distributed' },
            { icon: 'groups',             text: '120 communities reached' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3 justify-center opacity-90">
              <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>{icon}</span>
              <span className="text-sm font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { BrandPanel };