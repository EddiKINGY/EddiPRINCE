import React, { useEffect, useState } from 'react';
import { AdminMetricsResponse, PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { formatNgn } from '../data/plans';
import {
  authenticateAdmin,
  fetchAdminAuthStatus,
  fetchAdminMetrics,
  updateAcquisitionSpend,
} from '../services';
import {
  AlertCircle,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
} from 'lucide-react';

interface AdminViewProps {
  onNavigate: (page: PageRoute) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onNavigate }) => {
  const [authStatus, setAuthStatus] = useState<{
    configured: boolean;
    source: 'env' | 'db' | 'unconfigured';
    dbAvailable?: boolean;
  } | null>(null);
  const [passcode, setPasscode] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [metrics, setMetrics] = useState<AdminMetricsResponse | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(false);
  const [metricsError, setMetricsError] = useState('');
  const [spendInput, setSpendInput] = useState('');
  const [savingSpend, setSavingSpend] = useState(false);

  useEffect(() => {
    fetchAdminAuthStatus()
      .then((res) => setAuthStatus(res))
      .catch(() => setAuthStatus({ configured: false, source: 'unconfigured', dbAvailable: false }));
  }, []);

  const loadMetrics = async (authToken: string) => {
    setMetricsLoading(true);
    setMetricsError('');
    try {
      const data = await fetchAdminMetrics(authToken);
      setMetrics(data);
      setSpendInput(
        data.summary.acquisitionSpendNgn !== null ? String(data.summary.acquisitionSpendNgn) : ''
      );
    } catch (err) {
      setMetricsError(err instanceof Error ? err.message : 'Unable to load analytics.');
    } finally {
      setMetricsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const mode = authStatus && !authStatus.configured ? 'setup' : 'login';
      const res = await authenticateAdmin(passcode, mode);
      if (!res.success || !res.token) {
        setAuthError(res.error || 'Authentication failed.');
        setAuthLoading(false);
        return;
      }
      setToken(res.token);
      setPasscode('');
      await loadMetrics(res.token);
    } catch {
      setAuthError('Unable to reach authentication endpoint.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveSpend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingSpend(true);
    try {
      const parsed = spendInput.trim() === '' ? null : Number(spendInput.trim());
      if (parsed !== null && (!Number.isFinite(parsed) || parsed < 0)) {
        setMetricsError('Acquisition spend must be a valid non-negative number.');
        setSavingSpend(false);
        return;
      }
      await updateAcquisitionSpend(token, parsed);
      await loadMetrics(token);
    } catch {
      setMetricsError('Failed to save acquisition spend.');
    } finally {
      setSavingSpend(false);
    }
  };

  const formatPct = (val: number | null) => (val === null ? '—' : `${val.toFixed(1)}%`);

  return (
    <div className="space-y-8 py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Commercial Admin' },
        ]}
        onNavigate={onNavigate}
      />

      {!token ? (
        <div className="max-w-md mx-auto p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-neutral-500" />
            <h1 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
              {authStatus && !authStatus.configured ? 'Claim Admin Access' : 'Commercial Analytics Login'}
            </h1>
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {authStatus?.dbAvailable === false
              ? 'Cloudflare D1 binding (DB) is not active in this runtime. Deploy to Cloudflare Pages with D1 bound to view live records.'
              : authStatus && !authStatus.configured
                ? 'No admin passcode is configured yet. Enter an initial passcode (min 10 characters) to claim access.'
                : 'Enter your founder admin passcode to inspect real D1 leads, reservations, revenue, and referrals.'}
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-passcode" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm text-[#111214] dark:text-neutral-100 focus:outline-none focus:border-[#111214] dark:focus:border-white"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{authStatus && !authStatus.configured ? 'Initialize & Sign In' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div>
              <p className="text-xs font-medium text-neutral-500">
                Live D1 Commercial Ledger
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] dark:text-white tracking-tight">
                Tatashi Validation Metrics
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => loadMetrics(token)}
                disabled={metricsLoading}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${metricsLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setToken(null);
                  setMetrics(null);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {metricsError && (
            <div className="p-4 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-200">
              {metricsError}
            </div>
          )}

          {metrics && (
            <>
              {/* Top KPI Strip */}
              <section className="grid grid-cols-2 lg:grid-cols-5 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
                <div className="p-5 bg-white dark:bg-[#121418]">
                  <div className="text-xs font-medium text-neutral-500">Unique Visitors</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tabular-nums mt-1.5">
                    {metrics.summary.uniqueVisitors.toLocaleString()}
                  </div>
                </div>
                <div className="p-5 bg-white dark:bg-[#121418]">
                  <div className="text-xs font-medium text-neutral-500">Registrations</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tabular-nums mt-1.5">
                    {metrics.summary.registrations.toLocaleString()}
                  </div>
                </div>
                <div className="p-5 bg-white dark:bg-[#121418]">
                  <div className="text-xs font-medium text-neutral-500">Checkout Starts</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tabular-nums mt-1.5">
                    {metrics.summary.checkoutStarts.toLocaleString()}
                  </div>
                </div>
                <div className="p-5 bg-white dark:bg-[#121418]">
                  <div className="text-xs font-medium text-neutral-500">Verified Payments</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tabular-nums mt-1.5">
                    {metrics.summary.verifiedPayments.toLocaleString()}
                  </div>
                </div>
                <div className="p-5 bg-white dark:bg-[#121418] col-span-2 lg:col-span-1">
                  <div className="text-xs font-medium text-neutral-500">Verified Revenue</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0F766E] dark:text-[#34D399] tabular-nums mt-1.5">
                    {formatNgn(metrics.summary.revenueNgn)}
                  </div>
                </div>
              </section>

              {/* Conversion Rates & Acquisition Cost */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
                  <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                    Funnel Conversion &amp; Plan Distribution
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs border-b border-neutral-200/80 dark:border-neutral-800 pb-5">
                    <div>
                      <div className="text-neutral-500">Visit → Reg</div>
                      <div className="text-base font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {formatPct(metrics.conversionRates.visitorToRegistrationPct)}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Reg → Checkout</div>
                      <div className="text-base font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {formatPct(metrics.conversionRates.registrationToCheckoutPct)}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Checkout → Paid</div>
                      <div className="text-base font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {formatPct(metrics.conversionRates.checkoutToPaidPct)}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Reg → Paid</div>
                      <div className="text-base font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {formatPct(metrics.conversionRates.registrationToPaidPct)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-xs">
                    {(['starter', 'growth', 'business'] as const).map((slug) => {
                      const item = metrics.planDistribution[slug];
                      return (
                        <div key={slug}>
                          <div className="text-neutral-500">
                            {item.label} ({formatNgn(item.monthlyPriceNgn)})
                          </div>
                          <div className="text-lg font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                            {item.count}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Acquisition Cost Ledger */}
                <div className="lg:col-span-5 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
                  <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                    Acquisition Cost (Real Spend)
                  </h2>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="text-neutral-500">CAC / Lead</div>
                      <div className="text-lg font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {metrics.summary.cacPerLeadNgn !== null
                          ? formatNgn(metrics.summary.cacPerLeadNgn)
                          : 'Not set'}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">CAC / Paid Reservation</div>
                      <div className="text-lg font-semibold text-[#111214] dark:text-neutral-100 tabular-nums mt-1">
                        {metrics.summary.cacPerPaidCustomerNgn !== null
                          ? formatNgn(metrics.summary.cacPerPaidCustomerNgn)
                          : 'Not set'}
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSaveSpend} className="flex items-center gap-2 pt-2">
                    <input
                      type="number"
                      min="0"
                      value={spendInput}
                      onChange={(e) => setSpendInput(e.target.value)}
                      placeholder="Total ad spend (NGN)"
                      className="flex-1 min-h-[40px] px-3 py-2 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-xs tabular-nums"
                    />
                    <button
                      type="submit"
                      disabled={savingSpend}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-xs font-medium whitespace-nowrap"
                    >
                      {savingSpend ? 'Saving...' : 'Save Spend'}
                    </button>
                  </form>
                </div>
              </section>

              {/* Referral & Funnel Events */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
                  <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                    Referral Performance
                  </h2>
                  <div className="grid grid-cols-4 gap-3 text-xs">
                    <div>
                      <div className="text-neutral-500">Clicks</div>
                      <div className="text-base font-semibold tabular-nums mt-0.5">{metrics.referralPerformance.clicks}</div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Registered</div>
                      <div className="text-base font-semibold tabular-nums mt-0.5">
                        {metrics.referralPerformance.registeredReferrals}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Converted</div>
                      <div className="text-base font-semibold tabular-nums mt-0.5">
                        {metrics.referralPerformance.convertedReferrals}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500">Conv. Rate</div>
                      <div className="text-base font-semibold tabular-nums mt-0.5">
                        {formatPct(metrics.referralPerformance.conversionPct)}
                      </div>
                    </div>
                  </div>
                  {metrics.referralPerformance.topReferrers.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="text-neutral-500 border-b border-neutral-200 dark:border-neutral-800">
                          <tr>
                            <th className="py-2 font-medium">Code</th>
                            <th className="py-2 font-medium text-right">Referred</th>
                            <th className="py-2 font-medium text-right">Paid</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                          {metrics.referralPerformance.topReferrers.map((r) => (
                            <tr key={r.referralCode}>
                              <td className="py-2.5 font-mono-code">{r.referralCode}</td>
                              <td className="py-2.5 text-right tabular-nums">{r.totalReferred}</td>
                              <td className="py-2.5 text-right tabular-nums">{r.convertedCount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-500">No referral attributions recorded yet.</p>
                  )}
                </div>

                <div className="lg:col-span-6 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
                  <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                    Tracked Funnel Events
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs">
                    {Object.entries(metrics.eventCounts).map(([evt, count]) => (
                      <div key={evt} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-800/60">
                        <span className="font-mono-code text-neutral-600 dark:text-neutral-400">{evt}</span>
                        <span className="font-semibold text-[#111214] dark:text-neutral-100 tabular-nums">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Recent Leads & Reservations */}
              <section className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100 tabular-nums">
                  Recent Registrations ({metrics.recentLeads.length})
                </h2>
                {metrics.recentLeads.length === 0 ? (
                  <p className="text-xs text-neutral-500">No leads registered yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[680px]">
                      <thead className="text-neutral-500 border-b border-neutral-200 dark:border-neutral-800">
                        <tr>
                          <th className="py-2.5 pr-4 font-medium">Lead</th>
                          <th className="py-2.5 pr-4 font-medium">Plan</th>
                          <th className="py-2.5 pr-4 font-medium">Commitment</th>
                          <th className="py-2.5 pr-4 font-medium">Payment</th>
                          <th className="py-2.5 pr-4 font-medium">Referral Code</th>
                          <th className="py-2.5 font-medium">Referred By</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                        {metrics.recentLeads.map((lead) => (
                          <tr key={lead.id}>
                            <td className="py-3 pr-4">
                              <div className="text-[#111214] dark:text-neutral-100 font-medium">{lead.name}</div>
                              <div className="text-neutral-500">{lead.email}</div>
                            </td>
                            <td className="py-3 pr-4 capitalize">{lead.plan_slug || '—'}</td>
                            <td className="py-3 pr-4">{lead.commitment_type || '—'}</td>
                            <td className="py-3 pr-4 capitalize">{lead.reservation_status || 'waitlist'}</td>
                            <td className="py-3 pr-4 font-mono-code">{lead.referral_code}</td>
                            <td className="py-3 font-mono-code">{lead.referred_by_code || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
};
