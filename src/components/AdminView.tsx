import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  Search,
  LogOut,
  Trash2,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import type {
  AdminOverviewResponse,
  BookingStatus,
  EnquiryStatus,
} from '../lib/types.ts';

interface AdminViewProps {
  adminToken: string | null;
  onAdminTokenChange: (token: string | null) => void;
}

export function AdminView({ adminToken, onAdminTokenChange }: AdminViewProps) {
  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState<boolean>(true);
  const [managedByEnv, setManagedByEnv] = useState<boolean>(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [tab, setTab] = useState<'enquiries' | 'bookings' | 'config'>('enquiries');
  const [query, setQuery] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    async function checkStatus() {
      try {
        const res = await apiFetch('/api/admin/status');
        const data = await readApiJson<{
          configured?: boolean;
          managedByEnv?: boolean;
        }>(res);
        if (active) {
          setConfigured(Boolean(data.configured));
          setManagedByEnv(Boolean(data.managedByEnv));
          setAuthError(null);
        }
      } catch (err) {
        if (active) {
          setAuthError(
            err instanceof Error
              ? err.message
              : 'Could not reach the backend server.'
          );
        }
      } finally {
        if (active) setStatusLoading(false);
      }
    }
    checkStatus();
    return () => {
      active = false;
    };
  }, []);

  async function loadOverview(token: string) {
    setLoadingData(true);
    setDataError(null);
    try {
      const res = await apiFetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await readApiJson<AdminOverviewResponse & { error?: string }>(res);
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          onAdminTokenChange(null);
        }
        throw new Error(data.error || 'Could not load admin dashboard.');
      }
      setOverview(data);
      const drafts: Record<string, string> = {};
      data.enquiries.forEach((e) => {
        drafts[e.id] = e.adminNotes || '';
      });
      setNoteDrafts(drafts);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to fetch records.');
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (adminToken) {
      loadOverview(adminToken);
    }
  }, [adminToken]);

  async function handleSetup(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await apiFetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await readApiJson<{ token?: string; error?: string }>(res);
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Admin setup failed.');
      }
      setConfigured(true);
      onAdminTokenChange(data.token);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup error.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await readApiJson<{ token?: string; error?: string }>(res);
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Invalid admin password.');
      }
      onAdminTokenChange(data.token);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in error.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (adminToken) {
      await apiFetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      }).catch(() => {});
    }
    onAdminTokenChange(null);
    setOverview(null);
  }

  async function updateEnquiry(
    id: string,
    updates: { status?: EnquiryStatus; adminNotes?: string }
  ) {
    if (!adminToken) return;
    setDataError(null);
    try {
      const res = await apiFetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(updates),
      });
      if (!res.ok) {
        const errData = await readApiJson<{ error?: string }>(res).catch(() => ({
          error: 'Failed to update enquiry.',
        }));
        throw new Error(errData.error || 'Failed to update enquiry.');
      }
      await loadOverview(adminToken);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Update failed.');
    }
  }

  async function deleteEnquiry(id: string) {
    if (!adminToken) return;
    setDataError(null);
    try {
      const res = await apiFetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        const errData = await readApiJson<{ error?: string }>(res).catch(() => ({
          error: 'Failed to delete enquiry.',
        }));
        throw new Error(errData.error || 'Failed to delete enquiry.');
      }
      await loadOverview(adminToken);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Delete failed.');
    }
  }

  async function updateBookingStatus(id: string, status: BookingStatus) {
    if (!adminToken) return;
    setDataError(null);
    try {
      const res = await apiFetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const errData = await readApiJson<{ error?: string }>(res).catch(() => ({
          error: 'Failed to update booking.',
        }));
        throw new Error(errData.error || 'Failed to update booking.');
      }
      await loadOverview(adminToken);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Update failed.');
    }
  }

  async function deleteBooking(id: string) {
    if (!adminToken) return;
    setDataError(null);
    try {
      const res = await apiFetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        const errData = await readApiJson<{ error?: string }>(res).catch(() => ({
          error: 'Failed to delete booking.',
        }));
        throw new Error(errData.error || 'Failed to delete booking.');
      }
      await loadOverview(adminToken);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Delete failed.');
    }
  }

  const filteredEnquiries = useMemo(() => {
    const list = overview?.enquiries || [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.reference.toLowerCase().includes(q) ||
        e.business.toLowerCase().includes(q) ||
        e.packageTier.toLowerCase().includes(q)
    );
  }, [overview?.enquiries, query]);

  const filteredBookings = useMemo(() => {
    const list = overview?.bookings || [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) ||
        b.reference.toLowerCase().includes(q) ||
        b.preferredDate.includes(q)
    );
  }, [overview?.bookings, query]);

  if (!adminToken) {
    return (
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
        <div className="max-w-md mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0046ad] mb-2">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Admin Console</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl text-[#07152e] tracking-tight">
              {statusLoading
                ? 'Checking access…'
                : configured
                  ? 'Sign in to Admin'
                  : 'Claim Admin Access'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {statusLoading
                ? 'Verifying server admin credential status.'
                : configured
                  ? managedByEnv
                    ? 'Enter your configured ADMIN_PASSCODE to manage enquiries and bookings.'
                    : 'Enter the administrator password you claimed during setup.'
                  : 'No ADMIN_PASSCODE environment secret is set yet. Choose your first administrator password below—this one-time setup locks immediately after saving.'}
            </p>
          </div>

          {!statusLoading && (
            <form
              onSubmit={configured ? handleLogin : handleSetup}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4"
            >
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  {configured ? 'Admin Password' : 'Create Admin Password'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  minLength={configured ? 1 : 8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={configured ? 'Enter password' : 'Minimum 8 characters'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                />
              </div>

              {!configured && (
                <div>
                  <label
                    htmlFor="admin-confirm"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="admin-confirm"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                  />
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-3 px-4 rounded-lg bg-[#07152e] hover:bg-[#0046ad] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {authBusy
                  ? 'Verifying…'
                  : configured
                    ? 'Sign In'
                    : 'Save Admin Password & Open Console'}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500 mb-1">TrustBridge Operations</p>
            <h1 className="font-display font-bold text-3xl text-[#07152e] tracking-tight">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => loadOverview(adminToken)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs text-slate-500">Enquiries</p>
            <p className="font-display font-bold text-2xl text-[#07152e] mt-1 tabular-nums">
              {overview?.enquiries.length ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs text-slate-500">Bookings</p>
            <p className="font-display font-bold text-2xl text-[#07152e] mt-1 tabular-nums">
              {overview?.bookings.length ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs text-slate-500">Registered Customers</p>
            <p className="font-display font-bold text-2xl text-[#07152e] mt-1 tabular-nums">
              {overview?.customerCount ?? 0}
            </p>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 border border-slate-300/60 self-start"
          >
            {(
              [
                ['enquiries', 'Enquiries'],
                ['bookings', 'Bookings'],
                ['config', 'Setup Status'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  tab === key
                    ? 'bg-white text-[#07152e] shadow-xs'
                    : 'text-slate-700 hover:text-[#07152e]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab !== 'config' && (
            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, ref…"
                className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
              />
            </div>
          )}
        </div>

        {dataError && (
          <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {dataError}
          </div>
        )}

        {loadingData ? (
          <p className="text-sm text-slate-500 py-8">Loading records…</p>
        ) : tab === 'enquiries' ? (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {filteredEnquiries.length === 0 ? (
              <p className="p-8 text-sm text-slate-500 text-center">
                No project enquiries recorded yet. Submissions from the Contact page
                appear here immediately.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm min-w-[780px]">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Reference</th>
                      <th className="py-3 px-4 font-semibold">Client</th>
                      <th className="py-3 px-4 font-semibold">Package</th>
                      <th className="py-3 px-4 font-semibold">Message &amp; Notes</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 align-top">
                    {filteredEnquiries.map((e) => (
                      <tr key={e.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                          {e.reference}
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-slate-900">{e.name}</p>
                          <p className="text-xs text-slate-500">{e.email}</p>
                          {e.business && (
                            <p className="text-xs text-slate-500">{e.business}</p>
                          )}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap text-xs">
                          <p className="font-medium text-slate-800">{e.packageTier}</p>
                          <p className="text-slate-500 font-mono">{e.currency}</p>
                        </td>
                        <td className="py-4 px-4 max-w-xs space-y-2">
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {e.message}
                          </p>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={noteDrafts[e.id] ?? ''}
                              onChange={(ev) =>
                                setNoteDrafts((prev) => ({
                                  ...prev,
                                  [e.id]: ev.target.value,
                                }))
                              }
                              placeholder="Internal note…"
                              className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateEnquiry(e.id, { adminNotes: noteDrafts[e.id] || '' })
                              }
                              className="px-2.5 py-1.5 rounded bg-slate-800 text-white text-xs cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <select
                            aria-label={`Status for ${e.reference}`}
                            value={e.status}
                            onChange={(ev) =>
                              updateEnquiry(e.id, {
                                status: ev.target.value as EnquiryStatus,
                              })
                            }
                            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                          >
                            <option value="New">New</option>
                            <option value="In Review">In Review</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(e.id)}
                            aria-label={`Delete enquiry ${e.reference}`}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : tab === 'bookings' ? (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {filteredBookings.length === 0 ? (
              <p className="p-8 text-sm text-slate-500 text-center">
                No consultation bookings recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm min-w-[740px]">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Reference</th>
                      <th className="py-3 px-4 font-semibold">Client</th>
                      <th className="py-3 px-4 font-semibold">Slot</th>
                      <th className="py-3 px-4 font-semibold">Topic</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 align-top">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                          {b.reference}
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-slate-900">{b.name}</p>
                          <p className="text-xs text-slate-500">{b.email}</p>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                          {b.preferredDate}
                          <br />
                          {b.preferredTime} ({b.timezone})
                        </td>
                        <td className="py-4 px-4 text-xs">
                          <p className="font-medium text-slate-800">{b.serviceType}</p>
                          <p className="text-slate-500">{b.packageTier}</p>
                        </td>
                        <td className="py-4 px-4">
                          <select
                            aria-label={`Status for ${b.reference}`}
                            value={b.status}
                            onChange={(ev) =>
                              updateBookingStatus(b.id, ev.target.value as BookingStatus)
                            }
                            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteBooking(b.id)}
                            aria-label={`Delete booking ${b.reference}`}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 divide-y divide-slate-200">
            {[
              {
                label: 'Admin Passcode (ADMIN_PASSCODE env)',
                active: Boolean(overview?.configStatus.adminPasscodeFromEnv),
                hint: 'Recommended for production deployments to override claimed password.',
              },
              {
                label: 'Outbound Email (SMTP_HOST / USER / PASS)',
                active: Boolean(overview?.configStatus.smtpConfigured),
                hint: 'Required for automated email alerts on enquiry and booking submission.',
              },
              {
                label: 'Online Payments (STRIPE_SECRET_KEY)',
                active: Boolean(overview?.configStatus.stripeConfigured),
                hint: 'Required to accept live online deposits.',
              },
              {
                label: 'WhatsApp Direct Link (BUSINESS_WHATSAPP_NUMBER)',
                active: Boolean(overview?.configStatus.whatsappConfigured),
                hint: 'Activates direct WhatsApp buttons in footer and contact view.',
              },
              {
                label: 'Business Phone (BUSINESS_PHONE_NUMBER)',
                active: Boolean(overview?.configStatus.phoneConfigured),
                hint: 'Activates click-to-call link in footer and contact view.',
              },
              {
                label: 'Canonical Domain (APP_URL)',
                active: Boolean(overview?.configStatus.appUrlConfigured),
                hint: 'Sets production HTTPS base URL for sitemap.xml and robots.txt.',
              },
            ].map((row) => (
              <div
                key={row.label}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-[#07152e]">{row.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{row.hint}</p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap ${
                    row.active ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {row.active ? 'Configured' : 'Needs Setup'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
