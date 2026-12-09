import React from 'react';
import { Link } from 'react-router-dom';
import {
  UserSquare2,
  QrCode,
  ScanLine,
  Globe,
  Plus,
  Share2,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { useOneQR } from '../context/OneQRContext';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import QRCodePreview from '../components/qr/QRCodePreview';

export default function DashboardPage() {
  const { profiles, qrCodes, activities, activeProfile } = useOneQR();

  const totalScans = profiles.reduce((sum, p) => sum + (p.scans || 0), 0);
  const publishedCount = profiles.filter((p) => p.status === 'Published').length;
  const activeQrCount = qrCodes.filter((q) => q.status === 'Active').length;

  const quickActions = [
    { label: 'Add & Manage Links', to: '/social', icon: Share2, desc: 'Add Instagram, GitHub, Website & more' },
    { label: 'Generate & Share QR', to: '/qr-codes', icon: QrCode, desc: 'Download PNG/SVG or copy public URL' },
    { label: 'Create QR Profile', to: '/profiles/new', icon: Plus, desc: 'Add another personal or creator card' },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Monitor QR scans, manage digital profiles, and jump into customization."
        actions={
          <>
            <Link
              to={`/p/${activeProfile.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4 text-indigo-600" />
              View Live Page
            </Link>
            <Link
              to="/profiles/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Create QR Profile
            </Link>
          </>
        }
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total QR Profiles"
          value={profiles.length}
          change="+2 this month"
          icon={UserSquare2}
          accent="indigo"
        />
        <StatCard
          title="Active QR Codes"
          value={activeQrCount}
          change="+14.2%"
          icon={QrCode}
          accent="violet"
        />
        <StatCard
          title="Total QR Scans"
          value={totalScans.toLocaleString()}
          change="+23.8%"
          icon={ScanLine}
          accent="emerald"
        />
        <StatCard
          title="Published Profiles"
          value={publishedCount}
          change={`${Math.round((publishedCount / Math.max(1, profiles.length)) * 100)}% live`}
          icon={Globe}
          accent="amber"
        />
      </div>

      {/* Main Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent QR Profiles */}
        <div className="rounded-xl border border-border bg-white p-5 shadow-card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-ink">Recent QR Profiles</h2>
              <p className="text-xs text-ink-muted">Public landing pages linked to your QR codes</p>
            </div>
            <Link to="/profiles" className="text-xs font-semibold text-indigo-600 hover:underline">
              View all
            </Link>
          </div>

          <div className="divide-y divide-border">
            {profiles.slice(0, 4).map((profile) => (
              <div key={profile.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={profile.avatar}
                    alt={profile.displayName}
                    className="h-11 w-11 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/profiles/${profile.id}`}
                        className="truncate font-medium text-ink hover:text-indigo-600"
                      >
                        {profile.displayName}
                      </Link>
                      <StatusBadge status={profile.profileType} showDot={false} />
                    </div>
                    <p className="truncate text-xs text-ink-muted">oneqr.io/{profile.slug}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-ink tabular-nums">
                      {profile.scans.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-ink-subtle">scans</p>
                  </div>
                  <StatusBadge status={profile.status} />
                  <Link
                    to={`/p/${profile.slug}`}
                    target="_blank"
                    aria-label={`Open ${profile.displayName}`}
                    className="rounded-lg border border-border p-1.5 text-ink-subtle hover:border-indigo-300 hover:text-indigo-600"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Profile QR Shortcut */}
        <div className="flex flex-col justify-between rounded-xl border border-border bg-white p-5 shadow-card">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-ink">Active QR Code</h2>
              <StatusBadge status={activeProfile.status} />
            </div>
            <p className="mt-0.5 text-xs text-ink-muted">{activeProfile.displayName}</p>
          </div>

          <div className="my-5 flex justify-center">
            <QRCodePreview
              value={`https://oneqr.io/${activeProfile.slug}`}
              size={168}
              fgColor="#111322"
              bgColor="#FFFFFF"
              cornerStyle="rounded"
              label={`oneqr.io/${activeProfile.slug}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/social"
              className="rounded-lg border border-border bg-white py-2 text-center text-xs font-medium text-ink hover:bg-slate-50"
            >
              Add Links
            </Link>
            <Link
              to={`/p/${activeProfile.slug}`}
              target="_blank"
              className="rounded-lg bg-indigo-600 py-2 text-center text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Public QR View
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-white p-5 shadow-card lg:col-span-2">
          <h2 className="font-display text-base font-semibold text-ink">Quick Actions</h2>
          <p className="mt-0.5 text-xs text-ink-muted">Jump directly to common profile workflows</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.label}
                  to={act.to}
                  className="flex items-start gap-3 rounded-xl border border-border p-3.5 transition-colors hover:border-indigo-300 hover:bg-indigo-50/30"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{act.label}</p>
                    <p className="text-xs text-ink-muted">{act.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-white p-5 shadow-card">
          <h2 className="font-display text-base font-semibold text-ink">Recent Activity</h2>
          <p className="mt-0.5 text-xs text-ink-muted">Latest updates across your workspace</p>
          <div className="mt-4 space-y-3.5">
            {activities.map((item) => (
              <div key={item.id} className="flex items-start gap-3 text-xs">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{item.action}</p>
                  <p className="truncate text-ink-muted">
                    {item.target} · <span className="text-ink-subtle">{item.time}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
