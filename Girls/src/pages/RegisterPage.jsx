import { useState } from 'react';
import { Link} from 'react-router-dom';
import { supabase } from '../lib/Supabaseclient';
import {
  validateEmail,
  validatePassword,
  validateFullName,
  validatePasswordMatch,
  sanitizeEmail,
  sanitizeText,
  getPasswordStrength,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
} from '../utils/authUtils';
import { BrandPanel } from './LoginPage';

export default function RegisterPage() {
  

  const [form, setForm] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
  });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess]   = useState(false);

  const strength = getPasswordStrength(form.password);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: null }));
    setServerError('');
  }

  function validate() {
    const errs = {};
    const nameErr  = validateFullName(form.fullName);
    const emailErr = validateEmail(form.email);
    const passErr  = validatePassword(form.password);
    const confErr  = validatePasswordMatch(form.password, form.confirmPassword);

    if (nameErr)  errs.fullName       = nameErr;
    if (emailErr) errs.email          = emailErr;
    if (passErr)  errs.password       = passErr;
    if (confErr)  errs.confirmPassword = confErr;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const cleanEmail = sanitizeEmail(form.email);
    const cleanName  = sanitizeText(form.fullName);

    const { blocked } = checkRateLimit('register', cleanEmail);
    if (blocked) {
      setServerError('Too many registration attempts. Please wait 15 minutes.');
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      const { error } = await supabase.auth.signUp({
        email:    cleanEmail,
        password: form.password,
        options: {
          data: { full_name: cleanName },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        recordFailedAttempt('register', cleanEmail);
        // Don't reveal if email is already registered — keep it generic
        if (error.message?.toLowerCase().includes('already')) {
          setServerError('An account with this email may already exist. Try signing in.');
        } else {
          setServerError('Registration failed. Please check your details and try again.');
        }
      } else {
        clearRateLimit('register', cleanEmail);
        setSuccess(true);
      }
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="auth-wrapper">
        <BrandPanel />
        <div className="auth-panel">
          <div className="auth-card animate-scale-in text-center">
            <span
              className="material-symbols-outlined block mb-4"
              style={{ fontSize: '3.5rem', color: 'var(--color-primary)' }}
            >
              mark_email_read
            </span>
            <h2
              className="text-2xl font-extrabold mb-3"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              Check your inbox
            </h2>
            <p className="text-sm mb-6" style={{ color: 'var(--color-on-surface-variant)' }}>
              We sent a confirmation link to <strong>{form.email}</strong>. Open it to activate your account, then sign in.
            </p>
            <Link
              to="/login"
              className="btn btn-primary w-full"
              style={{ padding: '0.875rem', fontSize: '0.9375rem' }}
            >
              Go to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-wrapper">
      <BrandPanel />

      <div className="auth-panel">
        <div className="auth-card animate-scale-in">
          <Link
            to="/"
            className="block lg:hidden text-center text-xl font-extrabold text-primary mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Living Journal
          </Link>

          <h1
            className="text-2xl font-extrabold mb-1"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Create account
          </h1>
          <p className="mb-8 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Join the movement — it only takes a minute.
          </p>

          {serverError && (
            <div
              className="mb-6 p-4 rounded-xl text-sm flex gap-3 items-start"
              style={{ background: 'var(--color-error-container)', color: 'var(--color-on-error-container)' }}
              role="alert"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', flexShrink: 0 }}>
                error
              </span>
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Full name */}
            <div className="mb-5">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={handleChange}
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                placeholder="Jane Mensah"
                disabled={loading}
              />
              {errors.fullName && (
                <p className="form-error">
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
                  {errors.fullName}
                </p>
              )}
            </div>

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
                disabled={loading}
              />
              {errors.email && (
                <p className="form-error">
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
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Min. 8 characters"
                  disabled={loading}
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: 'var(--color-outline)' }}>
                    {showPass ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              {/* Strength bar */}
              {form.password.length > 0 && (
                <div className="mt-2">
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{
                        width: `${(strength.score / 4) * 100}%`,
                        backgroundColor: strength.color,
                      }}
                    />
                  </div>
                  <p
                    className="text-xs mt-1 font-medium"
                    style={{ color: strength.color }}
                  >
                    {strength.label}
                  </p>
                </div>
              )}

              {errors.password && (
                <p className="form-error">
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div className="mb-8">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConf ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Re-enter password"
                  disabled={loading}
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConf(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label={showConf ? 'Hide confirm password' : 'Show confirm password'}
                  tabIndex={-1}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: 'var(--color-outline)' }}>
                    {showConf ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              {/* Match indicator */}
              {form.confirmPassword.length > 0 && (
                <p
                  className="text-xs mt-1 flex items-center gap-1 font-medium"
                  style={{
                    color: form.password === form.confirmPassword ? '#22c55e' : 'var(--color-error)',
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>
                    {form.password === form.confirmPassword ? 'check_circle' : 'cancel'}
                  </span>
                  {form.password === form.confirmPassword ? 'Passwords match' : 'Passwords do not match'}
                </p>
              )}

              {errors.confirmPassword && (
                <p className="form-error">
                  <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
              style={{ padding: '1rem', fontSize: '1rem' }}
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <span className="spinner" style={{ width: '1.1rem', height: '1.1rem', borderWidth: '2px' }} />
                  Creating account…
                </span>
              ) : 'Create Account'}
            </button>
          </form>

          <p
            className="text-center text-sm mt-6"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold hover:underline"
              style={{ color: 'var(--color-primary)' }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}