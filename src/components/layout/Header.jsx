import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, ExternalLink, ChevronDown, LogOut, Settings, User, Plus } from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';

export default function Header({ onMenuClick }) {
  const { profiles, activeProfile, setActiveProfileId, activities, userSettings, role, setRole, addToast } = useOneQR();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-white/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-ink-muted hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Active Profile Switcher */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="hidden text-xs font-medium text-ink-subtle sm:inline">Editing profile:</span>
          <select
            aria-label="Select active QR profile"
            value={activeProfile.id}
            onChange={(e) => setActiveProfileId(e.target.value)}
            className="max-w-[155px] truncate rounded-lg border border-border bg-canvas/80 px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-indigo-500 focus:outline-none sm:max-w-none sm:px-3"
          >
            {profiles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.displayName} ({p.profileType})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Role Switcher: User vs Super Admin */}
        <div className="hidden items-center rounded-lg border border-border bg-canvas p-0.5 text-[11px] font-semibold sm:inline-flex">
          <button
            type="button"
            onClick={() => {
              setRole('user');
              addToast('Switched to User view');
              navigate('/');
            }}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              role === 'user' ? 'bg-indigo-600 text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            User
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin');
              addToast('Switched to Super Admin console');
              navigate('/admin');
            }}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              role === 'admin' ? 'bg-indigo-600 text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Super Admin
          </button>
        </div>

        <Link
          to="/profiles/new"
          className="hidden items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 transition-colors sm:inline-flex"
        >
          <Plus className="h-3.5 w-3.5" />
          New Profile
        </Link>

        <Link
          to={`/p/${activeProfile.slug}`}
          target="_blank"
          aria-label="Preview Public Page"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white p-2 text-xs font-medium text-ink hover:bg-slate-50 md:px-3 md:py-1.5"
        >
          <ExternalLink className="h-3.5 w-3.5 text-indigo-600" />
          <span className="hidden md:inline">Preview Public</span>
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((o) => !o);
              setUserMenuOpen(false);
            }}
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-ink-muted hover:bg-slate-100 hover:text-ink"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-border bg-white p-3 shadow-elevated">
              <p className="mb-2 text-xs font-semibold text-ink">Recent Notifications</p>
              <div className="space-y-2">
                {activities.slice(0, 4).map((act) => (
                  <div key={act.id} className="rounded-lg bg-canvas/70 p-2.5 text-xs">
                    <p className="font-medium text-ink">{act.action}</p>
                    <p className="text-ink-subtle">
                      {act.target} · {act.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setUserMenuOpen((o) => !o);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-transparent p-1 hover:bg-slate-50"
          >
            <img
              src={userSettings.avatar}
              alt={userSettings.fullName}
              className="h-8 w-8 rounded-full object-cover"
            />
            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold text-ink leading-tight">{userSettings.fullName}</p>
              <p className="text-[11px] text-ink-subtle leading-tight">{userSettings.role}</p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-ink-subtle md:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-white py-1.5 shadow-elevated">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  navigate('/settings');
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-slate-50"
              >
                <User className="h-3.5 w-3.5 text-ink-subtle" />
                My Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  navigate('/settings');
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-slate-50"
              >
                <Settings className="h-3.5 w-3.5 text-ink-subtle" />
                Settings
              </button>
              <div className="my-1 border-t border-border" />
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  navigate('/login');
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
