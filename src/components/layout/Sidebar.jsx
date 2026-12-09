import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldCheck,
  UserSquare2,
  QrCode,
  Share2,
  FileText,
  CreditCard,
  Settings,
  ExternalLink,
  X,
} from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/profiles', label: 'My Profiles', icon: UserSquare2 },
  { to: '/social', label: 'My Links', icon: Share2 },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/qr-codes', label: 'Generate QR', icon: QrCode },
  { to: '/plans', label: 'Plans', icon: CreditCard },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { activeProfile, role, setRole, currentPlan, addToast } = useOneQR();
  const navigate = useNavigate();

  const items =
    role === 'admin'
      ? [{ to: '/admin', label: 'Super Admin', icon: ShieldCheck }, ...NAV_ITEMS]
      : NAV_ITEMS;

  const navContent = (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
            <QrCode className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-ink">OneQR</span>
            <span className="ml-1.5 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
              Studio
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-ink-subtle hover:bg-slate-100 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Role Switcher */}
      <div className="border-b border-border px-4 py-3 lg:hidden">
        <div className="grid grid-cols-2 rounded-lg border border-border bg-canvas p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setRole('user');
              addToast('Switched to User view');
              onClose();
              navigate('/');
            }}
            className={`rounded-md py-1.5 transition-colors ${
              role === 'user' ? 'bg-indigo-600 text-white' : 'text-ink-muted'
            }`}
          >
            User
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin');
              addToast('Switched to Super Admin');
              onClose();
              navigate('/admin');
            }}
            className={`rounded-md py-1.5 transition-colors ${
              role === 'admin' ? 'bg-indigo-600 text-white' : 'text-ink-muted'
            }`}
          >
            Super Admin
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label="Main navigation">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-ink-muted hover:bg-slate-50 hover:text-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-indigo-600' : 'text-ink-subtle'}`} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Active Profile Card */}
      <div className="border-t border-border p-3.5">
        <div className="rounded-xl border border-border bg-canvas/80 p-3">
          <div className="flex items-center gap-2.5">
            <img
              src={activeProfile.avatar}
              alt={activeProfile.displayName}
              className="h-9 w-9 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <p className="truncate text-xs font-semibold text-ink">{activeProfile.displayName}</p>
                <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                  {currentPlan.name}
                </span>
              </div>
              <p className="truncate text-[11px] text-ink-muted">/{activeProfile.slug}</p>
            </div>
          </div>
          <Link
            to={`/p/${activeProfile.slug}`}
            target="_blank"
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-white py-1.5 text-xs font-medium text-ink hover:border-indigo-300 hover:text-indigo-600 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open Public Page
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border lg:block">{navContent}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]" onClick={onClose} />
          <aside className="relative z-10 w-64 max-w-[80vw] border-r border-border shadow-elevated">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
