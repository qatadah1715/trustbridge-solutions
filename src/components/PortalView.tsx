import { useEffect, useState } from 'react';
import {
  LogOut,
  CalendarDays,
  FileText,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type {
  AuthUser,
  BookingRecord,
  EnquiryRecord,
  PageRoute,
} from '../lib/types.ts';

interface PortalViewProps {
  token: string | null;
  user: AuthUser | null;
  onAuthChange: (token: string | null, user: AuthUser | null) => void;
  onNavigate: (route: PageRoute) => void;
}

export function PortalView({
  token,
  user,
  onAuthChange,
  onNavigate,
}: PortalViewProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  async function loadPortalData(activeToken: string) {
    setDataLoading(true);
    setDataError(null);
    try {
      const res = await apiFetch('/api/portal/me', {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = await readApiJson<{
        error?: string;
        user?: AuthUser;
        enquiries?: EnquiryRecord[];
        bookings?: BookingRecord[];
      }>(res);
      if (!res.ok) {
        if (res.status === 401) {
          onAuthChange(null, null);
        }
        throw new Error(data.error || 'Could not load portal records.');
      }
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to load portal data.');
    } finally {
      setDataLoading(false);
    }
  }

  useEffect(() => {
    if (token && user?.role === 'customer') {
      loadPortalData(token);
    }
  }, [token, user?.id]);

  async function handleLogout() {
    if (token) {
      await apiFetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    onAuthChange(null, null);
    setEnquiries([]);
    setBookings([]);
    onNavigate('/signin');
  }

  async function cancelBooking(id: string) {
    if (!token) return;
    try {
      const res = await apiFetch(`/api/portal/bookings/${encodeURIComponent(id)}/cancel`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await readApiJson<{ error?: string }>(res);
      if (!res.ok) throw new Error(data.error || 'Could not cancel booking.');
      await loadPortalData(token);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Cancel request failed.');
    }
  }

  if (!token || !user || user.role !== 'customer') {
    return (
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh] flex items-center">
        <div className="max-w-lg mx-auto px-5 sm:px-8 w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center space-y-6 shadow-sm">
            <span className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-[#0046ad] inline-flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0046ad] mb-2 tracking-wide">
                Client Portal
              </p>
              <h1 className="font-display font-extrabold text-3xl text-[#07152e] tracking-tight">
                Sign in to access your account.
              </h1>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Track your bookings and account records securely. Passwords are hashed on
                the server and sessions stay safely in browser memory.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/signin')}
                className="flex-1 py-3 px-5 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/signup')}
                className="flex-1 py-3 px-5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign Up
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Site owner?{' '}
              <button
                type="button"
                onClick={() => onNavigate('/admin')}
                className="text-[#0046ad] font-medium hover:underline cursor-pointer"
              >
                Go to Admin Console
              </button>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500 mb-1">
              Client Portal · {user.email}
              {user.phone ? ` · ${user.phone}` : ''}
            </p>
            <h1 className="font-display font-bold text-3xl text-[#07152e] tracking-tight">
              Welcome, {user.name}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={buildEmailUrl()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Email Us
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>

        {dataError && (
          <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {dataError}
          </div>
        )}

        {dataLoading ? (
          <p className="text-sm text-slate-500">Loading your records…</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bookings */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-5">
                <CalendarDays className="w-4 h-4 text-[#0046ad]" aria-hidden="true" />
                <h2 className="font-display font-bold text-lg text-[#07152e]">
                  Your Bookings ({bookings.length})
                </h2>
              </div>

              {bookings.length === 0 ? (
                <div className="py-8 text-center space-y-3">
                  <p className="text-sm text-slate-500">
                    No consultations scheduled under {user.email} yet.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={buildEmailUrl()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Email Us
                    </a>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {bookings.map((b) => (
                    <div key={b.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="space-y-1 text-sm">
                        <p className="font-semibold text-[#07152e]">{b.serviceType}</p>
                        <p className="text-xs text-slate-600 font-mono tabular-nums">
                          {b.reference} · {b.preferredDate} · {b.preferredTime}
                        </p>
                        <p className="text-xs text-slate-500">Status: {b.status}</p>
                      </div>
                      {b.status === 'Pending' || b.status === 'Confirmed' ? (
                        <button
                          type="button"
                          onClick={() => cancelBooking(b.id)}
                          className="px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-medium cursor-pointer whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Enquiries */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-5">
                <FileText className="w-4 h-4 text-[#f46a00]" aria-hidden="true" />
                <h2 className="font-display font-bold text-lg text-[#07152e]">
                  Your Enquiries ({enquiries.length})
                </h2>
              </div>

              {enquiries.length === 0 ? (
                <div className="py-8 text-center space-y-3">
                  <p className="text-sm text-slate-500">
                    No historical enquiries linked to {user.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="px-4 py-2 rounded-lg bg-[#07152e] text-white text-xs font-semibold cursor-pointer"
                  >
                    Contact Us
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {enquiries.map((e) => (
                    <div key={e.id} className="py-4 space-y-1 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[#07152e]">
                          {e.packageTier} ({e.currency})
                        </p>
                        <span className="text-xs font-medium text-[#0046ad]">
                          {e.status}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-slate-500 tabular-nums">
                        {e.reference}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-2">{e.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
