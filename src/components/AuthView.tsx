import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { AuthUser, PageRoute } from '../lib/types.ts';

interface AuthViewProps {
  mode: 'signin' | 'signup';
  existingUser: AuthUser | null;
  onAuthSuccess: (token: string, user: AuthUser) => void;
  onNavigate: (route: PageRoute) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AuthView({
  mode,
  existingUser,
  onAuthSuccess,
  onNavigate,
}: AuthViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setInfoMessage(null);
    setForgotMode(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [mode]);

  useEffect(() => {
    if (existingUser && existingUser.role === 'customer') {
      onNavigate('/portal');
    }
  }, [existingUser, onNavigate]);

  async function handleSignIn(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setBusy(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });
      const data = await readApiJson<{
        error?: string;
        token?: string;
        user?: AuthUser;
      }>(res);
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || 'Could not sign in. Please check your credentials.');
      }
      setPassword('');
      onAuthSuccess(data.token, data.user);
      onNavigate('/portal');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in right now.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSignUp(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phoneDigits.length < 7 || phoneDigits.length > 20) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter them.');
      return;
    }

    setBusy(true);
    try {
      const res = await apiFetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          password,
        }),
      });
      const data = await readApiJson<{
        error?: string;
        token?: string;
        user?: AuthUser;
      }>(res);
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || 'Could not create your account.');
      }
      setPassword('');
      setConfirmPassword('');
      onAuthSuccess(data.token, data.user);
      onNavigate('/portal');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account right now.');
    } finally {
      setBusy(false);
    }
  }

  async function handleForgotPassword(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Please enter the email address associated with your account.');
      return;
    }

    setBusy(true);
    try {
      const res = await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const data = await readApiJson<{
        error?: string;
        message?: string;
        smtpConfigured?: boolean;
      }>(res);
      if (!res.ok) {
        throw new Error(
          data.error ||
            'Password reset emails are not available yet. Please contact support directly.'
        );
      }
      setInfoMessage(
        data.message || 'Password reset email sent. Please check your inbox.'
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  const isSignIn = mode === 'signin';

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[85vh] flex items-center">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
          {/* Left Executive Brand Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#07152e] via-[#0a2558] to-[#0046ad] text-white p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-grid-pattern opacity-40 pointer-events-none"
            />
            <div className="relative z-10 space-y-4">
              <p className="text-xs font-semibold text-[#ff9c1a] tracking-wide">
                TrustBridge Client Account
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight tracking-tight">
                {forgotMode
                  ? 'Reset your account password.'
                  : isSignIn
                    ? 'Welcome back to TrustBridge Solutions.'
                    : 'Create your TrustBridge Solutions account.'}
              </h1>
              <p className="text-sm text-slate-200 leading-relaxed">
                {forgotMode
                  ? 'Enter your email to check reset availability or contact our team directly for manual assistance.'
                  : isSignIn
                    ? 'Sign in to access your Client Portal, review bookings, and keep track of project records.'
                    : 'Register in under a minute to track bookings and access your personal Client Portal securely.'}
              </p>
            </div>

            <div className="relative z-10 space-y-3 pt-6 border-t border-white/15 text-xs text-slate-200">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#ff9c1a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Passwords are securely hashed on the server—never stored in plain text.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-[#ff9c1a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Active sessions remain strictly in browser memory and clear on sign out.</span>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10">
            {forgotMode ? (
              <div className="space-y-6">
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(false);
                    setError(null);
                    setInfoMessage(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to Sign In
                </button>

                <div>
                  <h2 className="font-display font-bold text-2xl text-[#07152e]">
                    Forgot Password
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Enter your registered email address below.
                  </p>
                </div>

                <form onSubmit={handleForgotPassword} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="forgot-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@business.com"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                      />
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  {infoMessage && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{infoMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 px-4 rounded-lg bg-[#07152e] hover:bg-[#0046ad] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {busy ? 'Checking…' : 'Request Password Reset'}
                  </button>
                </form>

                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs text-slate-500">
                    Need immediate help recovering access? Contact us directly:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        undefined,
                        'Hello TrustBridge Solutions! I need help resetting my Client Portal password.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={buildEmailUrl(
                        undefined,
                        'Password Reset Help - TrustBridge Solutions'
                      )}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Email Support
                    </a>
                  </div>
                </div>
              </div>
            ) : isSignIn ? (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#07152e]">
                    Sign In
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Enter your email address and password to continue.
                  </p>
                </div>

                <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="signin-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="signin-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@business.com"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="signin-password"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setError(null);
                          setInfoMessage(null);
                        }}
                        className="text-xs font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="signin-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Your password"
                        className="w-full pl-10 pr-11 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#07152e] cursor-pointer rounded-md"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {busy ? 'Signing In…' : 'Sign In'}
                  </button>
                </form>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                  <p>
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/signup')}
                      className="font-semibold text-[#0046ad] hover:underline cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/admin')}
                    className="font-medium text-slate-500 hover:text-[#0046ad] cursor-pointer"
                  >
                    Admin Console
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#07152e]">
                    Create Account
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Fill in your details below to register for a Client Portal account.
                  </p>
                </div>

                <form onSubmit={handleSignUp} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="signup-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="signup-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@business.com"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="signup-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+94 72 299 9820"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="signup-password"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <Lock
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Min. 8 characters"
                          className="w-full pl-10 pr-11 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#07152e] cursor-pointer rounded-md"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="signup-confirm-password"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full pl-10 pr-11 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((prev) => !prev)}
                          aria-label={
                            showConfirmPassword
                              ? 'Hide confirm password'
                              : 'Show confirm password'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#07152e] cursor-pointer rounded-md"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {busy ? 'Creating Account…' : 'Create Account'}
                  </button>
                </form>

                <p className="pt-4 border-t border-slate-200 text-xs text-slate-600">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('/signin')}
                    className="font-semibold text-[#0046ad] hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
