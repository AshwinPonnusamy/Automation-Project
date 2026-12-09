import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import PageHeader from '../components/ui/PageHeader';
import StatusBadge from '../components/ui/StatusBadge';
import DataTable from '../components/ui/DataTable';
import CustomModal from '../components/ui/CustomModal';

export default function PlansPage() {
  const {
    currentPlan,
    currentPlanId,
    setCurrentPlanId,
    profiles,
    socialLinks,
    documents,
    paymentHistory,
    setPaymentHistory,
    setPlatformUsers,
    logActivity,
    addToast,
  } = useOneQR();
  const [yearly, setYearly] = useState(false);
  const [upgradeTarget, setUpgradeTarget] = useState(null);

  const handleConfirmUpgrade = () => {
    if (!upgradeTarget) return;
    const price = yearly ? upgradeTarget.yearlyPrice : upgradeTarget.monthlyPrice;
    setCurrentPlanId(upgradeTarget.id);

    // Sync plan with Super Admin platform users table
    setPlatformUsers((prev) =>
      prev.map((u, idx) => (idx === 0 ? { ...u, plan: upgradeTarget.name } : u))
    );

    // Record billing entry
    setPaymentHistory((prev) => [
      {
        id: `inv-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        plan: `${upgradeTarget.name} ${yearly ? 'Yearly' : 'Monthly'}`,
        amount: `$${price.toFixed(2)}`,
        method: price === 0 ? '—' : 'Visa •••• 4242',
        status: 'Paid',
      },
      ...prev,
    ]);

    logActivity('Switched plan', `${upgradeTarget.name} Plan`, 'edit');
    addToast(`Switched to ${upgradeTarget.name} plan`);
    setUpgradeTarget(null);
  };

  const paymentColumns = [
    { key: 'date', header: 'Date' },
    { key: 'plan', header: 'Plan' },
    {
      key: 'amount',
      header: 'Amount',
      render: (r) => <span className="font-semibold tabular-nums">{r.amount}</span>,
    },
    { key: 'method', header: 'Payment Method' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  const usageRows = [
    { label: 'QR Profiles', used: profiles.length, limit: currentPlan.limits.profiles },
    {
      label: 'Total Links',
      used: socialLinks.length,
      limit: currentPlan.limits.links,
    },
    {
      label: 'Uploaded Documents',
      used: documents.length,
      limit: currentPlan.limits.documents,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Plans & Billing"
        description="Choose a plan that fits how many QR profiles, links, and documents you share."
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Plans' }]}
      />

      {/* Current Plan & Usage */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-card">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Current Plan
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold">{currentPlan.name}</h2>
            <p className="mt-1 text-xs text-indigo-100">{currentPlan.description}</p>
          </div>
          <div className="mt-6 border-t border-white/15 pt-4">
            <p className="text-xs text-indigo-100">Next billing date: Jan 1, 2027</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums">
              ${yearly ? currentPlan.yearlyPrice : currentPlan.monthlyPrice}
              <span className="text-xs font-normal text-indigo-100"> / month</span>
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-white p-6 shadow-card lg:col-span-2">
          <h2 className="font-display text-base font-semibold text-ink">Usage Overview</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Your workspace usage against {currentPlan.name} plan limits
          </p>
          <div className="mt-5 space-y-4">
            {usageRows.map((u) => {
              const pct = u.limit >= 999 ? 12 : Math.min(100, Math.round((u.used / u.limit) * 100));
              return (
                <div key={u.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{u.label}</span>
                    <span className="font-semibold text-ink-muted tabular-nums">
                      {u.used.toLocaleString()} / {u.limit >= 999 ? 'Unlimited' : u.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${
                        u.limit < 999 && u.used >= u.limit ? 'bg-amber-500' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="mt-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Available Plans</h2>
            <p className="text-xs text-ink-muted">Switch plans anytime — limits update immediately across your workspace.</p>
          </div>
          <div className="inline-flex items-center rounded-lg border border-border bg-white p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-md px-3 py-1.5 ${!yearly ? 'bg-indigo-600 text-white' : 'text-ink-muted'}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`rounded-md px-3 py-1.5 ${yearly ? 'bg-indigo-600 text-white' : 'text-ink-muted'}`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isCurrent = plan.id === currentPlanId;
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 shadow-card ${
                  plan.popular ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-border'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink">{plan.name}</h3>
                    {plan.popular && (
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">{plan.description}</p>
                  <p className="mt-4 font-display text-3xl font-bold text-ink tabular-nums">
                    ${price}
                    <span className="text-xs font-normal text-ink-muted"> / mo</span>
                  </p>
                  <ul className="mt-5 space-y-2.5 text-xs text-ink-muted">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-indigo-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isCurrent}
                  onClick={() => setUpgradeTarget(plan)}
                  className={`mt-6 w-full rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'cursor-default border border-border bg-canvas text-ink-muted'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {isCurrent ? 'Current Plan' : `Switch to ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment History */}
      <div className="mt-8">
        <h2 className="mb-3 font-display text-base font-semibold text-ink">Payment History</h2>
        <DataTable columns={paymentColumns} data={paymentHistory} pageSize={5} />
      </div>

      <CustomModal
        open={Boolean(upgradeTarget)}
        onClose={() => setUpgradeTarget(null)}
        title={`Switch to ${upgradeTarget?.name}?`}
        maxWidth="max-w-md"
      >
        <p className="text-sm text-ink-muted">
          Your workspace will be updated to the <span className="font-semibold text-ink">{upgradeTarget?.name}</span>{' '}
          plan (${yearly ? upgradeTarget?.yearlyPrice : upgradeTarget?.monthlyPrice}/mo).
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setUpgradeTarget(null)}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmUpgrade}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Confirm plan change
          </button>
        </div>
      </CustomModal>
    </div>
  );
}
