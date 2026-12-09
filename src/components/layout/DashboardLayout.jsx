import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, UserSquare2, Share2, QrCode, ExternalLink } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useOneQR } from '../../context/OneQRContext';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { activeProfile } = useOneQR();

  const mobileTabs = [
    { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
    { to: '/profiles', label: 'Profiles', icon: UserSquare2 },
    { to: '/social', label: 'Links', icon: Share2 },
    { to: '/qr-codes', label: 'My QR', icon: QrCode },
  ];

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-white/95 px-2 py-1.5 backdrop-blur-md lg:hidden"
      >
        {mobileTabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-indigo-600' : 'text-ink-muted'
              }`
            }
          >
            <Icon className="h-4.5 w-4.5" />
            <span>{label}</span>
          </NavLink>
        ))}
        <Link
          to={`/p/${activeProfile.slug}`}
          target="_blank"
          className="flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[11px] font-medium text-ink-muted hover:text-indigo-600"
        >
          <ExternalLink className="h-4.5 w-4.5" />
          <span>View</span>
        </Link>
      </nav>
    </div>
  );
}
