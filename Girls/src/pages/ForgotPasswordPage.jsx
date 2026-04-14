import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  sanitizeEmail,
  validateOTP,
  newOTPExpiry,
  formatOTPCountdown,
  isOTPExpired,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
} from '../utils/authUtils';
import { BrandPanel } from './LoginPage';

const STEP = { EMAIL: 'email', OTP: 'otp', NEW_PASS: 'new_pass', DONE: 'done' };

export default function ForgotPasswordPage() {
  const [step, setStep]             = useState(STEP.EMAIL);
  const [email, setEmail]           = useState('');
  const [emailErr, setEmailErr]     = useState('');
  const [otp, setOtp]               = useState(['', '', '', '', '', '']);
  const [otpErr, setOtpErr]         = useState('');
  const [otpExpiry, setOtpExpiry]   = useState(null);
  const [countdown, setCountdown]   = useState('');
  const [newPass, setNewPass]       = useState('');
  const [confPass, setConfPass]     = useState('');
  const [passErr, setPassErr]       = useState('');
  const [confErr, setConfErr]       = useState('');
  const [showPass, setShowPass]     = useState(false);
  const [showConf, setShowConf]     = useState(false);
  const [loading, setLoading]       = useState(false);
  const [serverError, setServerError] = useState('');

  const otpRefs = useRef([]);

  /* Countdown ticker */
  useEffect(() => {
    if (!otpExpiry) return;
    const id = setInterval(() => {
      if (isOTPExpired(otpExpiry)) {
        setCountdown('Expired');
        clearInterval(id);
      } else {
        setCountdown(formatOTPCountdown(otpExpiry));
      }
    }, 500);
    return () => clearInterval(id);
  }, [otpExpiry]);

  /* ── Step 1: Submit email ─────────────────────────────────────────────── */
  async function handleEmailSubmit(e) {
    e.preventDefault();
    setServerError('');
    const cleanEmail = sanitizeEmail(email);
    const err = validateEmail(cleanEmail);
    if (err) { setEmailErr(err); return; }
    setEmailErr('');

    const { blocked } = checkRateLimit('resetPassword', cleanEmail);
    if (blocked) {
      setServerError('Too many reset attempts. Please wait 15 minutes.');
      return;
    }

    setLoading(true);
    try {
      /**
       * We call our own backend which:
       *  1. Checks if email exists in users table
       *  2. Generates a 6-digit OTP, hashes it (bcrypt), stores {hash, expiry, email}
       *  3. Sends the plain OTP via Nodemailer
       *
       * On the frontend we don't reveal whether the email exists —
       * always show the "check your inbox" message.
       */
      await fetch(`${import.meta.env.VITE_API_URL}/auth/forgot-password`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email: cleanEmail }),
      });

      // Always advance — prevents email enumeration
      setOtpExpiry(newOTPExpiry());
      setStep(STEP.OTP);
      recordFailedAttempt('resetPassword', cleanEmail); // counts attempt
    } catch {
      setServerError('Could not send reset code. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  /* ── Step 2: OTP digit input ─────────────────────────────────────────── */
  function handleOTPChange(index, value) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setOtpErr('');
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  function handleOTPKeyDown(index, e) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  function handleOTPPaste(e) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      otpRefs.current[5]?.focus();
    }
  }

  async function handleOTPSubmit(e) {
    e.preventDefault();
    setServerError('');
    const code = otp.join('');
    const err  = validateOTP(code);
    if (err) { setOtpErr(err); return; }
    if (isOTPExpired(otpExpiry)) {
      setOtpErr('Code has expired. Please request a new one.');
      return;
    }

    setLoading(true);
    try {
      const res  = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email: sanitizeEmail(email), otp: code }),
      });
      const data = await res.json();

      if (!res.ok) {
        setOtpErr(data.message ?? 'Invalid code. Please try again.');
      } else {
        setStep(STEP.NEW_PASS);
      }
    } catch {
      setServerError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (loading) return;
    setOtp(['', '', '', '', '', '']);
    setOtpErr('');
    setServerError('');
    setLoading(true);
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/auth/forgot-password`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email: sanitizeEmail(email) }),
      });
      setOtpExpiry(newOTPExpiry());
    } catch {
      setServerError('Could not resend code.');
    } finally {
      setLoading(false);
      otpRefs.current[0]?.focus();
    }
  }

  /* ── Step 3: New password ─────────────────────────────────────────────── */
  async function handleNewPasswordSubmit(e) {
    e.preventDefault();
    setServerError('');
    let valid = true;

    const pe = validatePassword(newPass);
    const ce = validatePasswordMatch(newPass, confPass);
    if (pe) { setPassErr(pe); valid = false; } else setPassErr('');
    if (ce) { setConfErr(ce); valid = false; } else setConfErr('');
    if (!valid) return;

    setLoading(true);
    try {
      const res  = await fetch(`${import.meta.env.VITE_API_URL}/auth/reset-password`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          email:       sanitizeEmail(email),
          newPassword: newPass,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setServerError(data.message ?? 'Password reset failed. Please try again.');
      } else {
        clearRateLimit('resetPassword', sanitizeEmail(email));
        setStep(STEP.DONE);
      }
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  /* ─────────────────────────────────────────────────────────────────────── */
  return (
    <div className="auth-wrapper">
      <BrandPanel />

      <div className="auth-panel">
        <div className="auth-card animate-scale-in">

          {/* ── DONE ── */}
          {step === STEP.DONE && (
            <div className="text-center py-4">
              <span className="material-symbols-outlined block mb-4" style={{ fontSize: '3.5rem', color: 'var(--color-primary)' }}>
                lock_reset
              </span>
              <h2 className="text-2xl font-extrabold mb-3" style={{ fontFamily: 'var(--font-headline)' }}>
                Password updated!
              </h2>
              <p className="text-sm mb-8" style={{ color: 'var(--color-on-surface-variant)' }}>
                Your password has been reset successfully. You can now sign in.
              </p>
              <Link to="/login" className="btn btn-primary w-full" style={{ padding: '0.875rem' }}>
                Sign In
              </Link>
            </div>
          )}

          {/* ── EMAIL STEP ── */}
          {step === STEP.EMAIL && (
            <>
              <BackToLogin />
              <h1 className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'var(--font-headline)' }}>
                Reset password
              </h1>
              <p className="mb-8 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                Enter your email and we'll send a 6-digit verification code.
              </p>

              <ServerErrorBanner msg={serverError} />

              <form onSubmit={handleEmailSubmit} noValidate>
                <div className="mb-6">
                  <label className="form-label" htmlFor="reset-email">Email address</label>
                  <input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEmailErr(''); }}
                    className={`form-input ${emailErr ? 'error' : ''}`}
                    placeholder="you@example.com"
                    disabled={loading}
                  />
                  {emailErr && <FieldError msg={emailErr} />}
                </div>

                <SubmitBtn loading={loading} label="Send Reset Code" />
              </form>
            </>
          )}

          {/* ── OTP STEP ── */}
          {step === STEP.OTP && (
            <>
              <BackToLogin />
              <h1 className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'var(--font-headline)' }}>
                Enter the code
              </h1>
              <p className="mb-2 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                We sent a 6-digit code to <strong>{email}</strong>.
              </p>
              <p className="mb-8 text-xs font-medium" style={{ color: isOTPExpired(otpExpiry) ? 'var(--color-error)' : 'var(--color-on-surface-variant)' }}>
                {isOTPExpired(otpExpiry) ? 'Code expired' : `Expires in ${countdown}`}
              </p>

              <ServerErrorBanner msg={serverError} />

              <form onSubmit={handleOTPSubmit} noValidate>
                <div className="flex gap-3 justify-center mb-2" onPaste={handleOTPPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={el => otpRefs.current[i] = el}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOTPChange(i, e.target.value)}
                      onKeyDown={e => handleOTPKeyDown(i, e)}
                      className="otp-input"
                      aria-label={`Digit ${i + 1} of 6`}
                      disabled={loading}
                    />
                  ))}
                </div>
                {otpErr && <p className="form-error justify-center mb-4"><span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>{otpErr}</p>}

                <SubmitBtn loading={loading} label="Verify Code" extraClass="mt-6" />
              </form>

              <p className="text-center text-sm mt-4" style={{ color: 'var(--color-on-surface-variant)' }}>
                Didn't receive it?{' '}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={loading || !isOTPExpired(otpExpiry) && countdown !== 'Expired'}
                  className="font-semibold hover:underline"
                  style={{ color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Resend
                </button>
              </p>
            </>
          )}

          {/* ── NEW PASSWORD STEP ── */}
          {step === STEP.NEW_PASS && (
            <>
              <h1 className="text-2xl font-extrabold mb-1" style={{ fontFamily: 'var(--font-headline)' }}>
                Create new password
              </h1>
              <p className="mb-8 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                Choose a strong password for your account.
              </p>

              <ServerErrorBanner msg={serverError} />

              <form onSubmit={handleNewPasswordSubmit} noValidate>
                <div className="mb-5">
                  <label className="form-label" htmlFor="new-pass">New Password</label>
                  <PasswordInput
                    id="new-pass"
                    value={newPass}
                    onChange={e => { setNewPass(e.target.value); setPassErr(''); }}
                    show={showPass}
                    onToggle={() => setShowPass(p => !p)}
                    placeholder="Min. 8 characters"
                    disabled={loading}
                    error={passErr}
                  />
                </div>
                <div className="mb-8">
                  <label className="form-label" htmlFor="conf-pass">Confirm Password</label>
                  <PasswordInput
                    id="conf-pass"
                    value={confPass}
                    onChange={e => { setConfPass(e.target.value); setConfErr(''); }}
                    show={showConf}
                    onToggle={() => setShowConf(p => !p)}
                    placeholder="Re-enter password"
                    disabled={loading}
                    error={confErr}
                  />
                </div>
                <SubmitBtn loading={loading} label="Update Password" />
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Small helpers ───────────────────────────────────────────────────────── */
function BackToLogin() {
  return (
    <Link
      to="/login"
      className="flex items-center gap-1 text-sm font-medium mb-6 hover:underline"
      style={{ color: 'var(--color-on-surface-variant)' }}
    >
      <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_back</span>
      Back to Sign In
    </Link>
  );
}

function ServerErrorBanner({ msg }) {
  if (!msg) return null;
  return (
    <div
      className="mb-6 p-4 rounded-xl text-sm flex gap-3 items-start"
      style={{ background: 'var(--color-error-container)', color: 'var(--color-on-error-container)' }}
      role="alert"
    >
      <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', flexShrink: 0 }}>error</span>
      {msg}
    </div>
  );
}

function FieldError({ msg }) {
  return (
    <p className="form-error">
      <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>error</span>
      {msg}
    </p>
  );
}

function SubmitBtn({ loading, label, extraClass = '' }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`btn btn-primary w-full ${extraClass}`}
      style={{ padding: '1rem', fontSize: '1rem' }}
    >
      {loading ? (
        <span className="flex items-center gap-2 justify-center">
          <span className="spinner" style={{ width: '1.1rem', height: '1.1rem', borderWidth: '2px' }} />
          Please wait…
        </span>
      ) : label}
    </button>
  );
}

function PasswordInput({ id, value, onChange, show, onToggle, placeholder, disabled, error }) {
  return (
    <>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          autoComplete="new-password"
          value={value}
          onChange={onChange}
          className={`form-input ${error ? 'error' : ''}`}
          placeholder={placeholder}
          disabled={disabled}
          style={{ paddingRight: '3rem' }}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2"
          aria-label={show ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: 'var(--color-outline)' }}>
            {show ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {error && <FieldError msg={error} />}
    </>
  );
}