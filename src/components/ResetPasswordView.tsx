import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import type { PageRoute } from '../lib/types.ts';

interface ResetPasswordViewProps {
  onNavigate: (route: PageRoute) => void;
}

export function ResetPasswordView({ onNavigate }: ResetPasswordViewProps) {
  const [token, setToken] = useState<string>('');
  const [status, setStatus] = useState<'checking' | 'valid' | 'invalid' | 'success'>(
    'checking'
  );
  const [statusMessage, setStatusMessage] = useState<string>('');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawToken = (params.get('token') || '').trim();
    setToken(rawToken);

    if (!rawToken) {
      setStatus('invalid');
      setStatusMessage(
        'This password reset link has expired. Please request a new one.'
      );
      return;
    }

    let active = true;
    apiFetch(`/api/auth/reset-password/validate?token=${encodeURIComponent(rawToken)}`)
      .then(async (res) => {
        const data = await readApiJson<{ valid?: boolean; error?: string }>(res);
        if (!active) return;
        if (!res.ok || !data.valid) {
          setStatus('invalid');
          setStatusMessage(
            data.error ||
              'This password reset link has expired. Please request a new one.'
          );
          return;
        }
        setStatus('valid');
      })
      .catch((err) => {
        if (!active) return;
        setStatus('invalid');
        setStatusMessage(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.'
        );
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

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
      const res = await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const data = await readApiJson<{ ok?: boolean; error?: string; message?: string }>(
        res
      );
      if (!res.ok || !data.ok) {
        const msg = data.error || 'Something went wrong. Please try again.';
        if (msg.toLowerCase().includes('expired')) {
          setStatus('invalid');
          setStatusMessage(
            'This password reset link has expired. Please request a new one.'
          );
          return;
        }
        throw new Error(msg);
      }

      setPassword('');
      setConfirmPassword('');
      setStatus('success');
      setStatusMessage(
        data.message || 'Your password has been successfully updated.'
      );

      // Clear token from the browser URL bar immediately after single-use completion
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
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

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[85vh] flex items-center">
      <div className="max-w-lg mx-auto px-5 sm:px-8 w-full">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-900/5 space-y-6">
          <div className="text-center space-y-2">
            <span className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-[#0046ad] inline-flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <p className="text-xs font-semibold text-[#0046ad] tracking-wide">
              TrustBridge Solutions
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#07152e] tracking-tight">
              Set a New Password
            </h1>
          </div>

          {status === 'checking' && (
            <p className="text-sm text-slate-600 text-center py-6">
              Verifying your password reset link…
            </p>
          )}

          {status === 'invalid' && (
            <div className="space-y-5">
              <div
                role="alert"
                className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900 leading-relaxed"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/signin')}
                className="w-full py-3 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to Sign In
              </button>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-5">
              <div
                role="status"
                className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/signin')}
                className="w-full py-3 px-4 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign In with New Password
              </button>
            </div>
          )}

          {status === 'valid' && (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="reset-password"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  New Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="reset-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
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
                  htmlFor="reset-confirm-password"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="reset-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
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
                {busy ? 'Updating Password…' : 'Update Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
