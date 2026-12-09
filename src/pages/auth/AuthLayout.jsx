import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode } from 'lucide-react';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-canvas px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
            <QrCode className="h-5 w-5" />
          </div>
          <span className="font-display text-2xl font-bold text-ink">OneQR</span>
        </Link>

        <div className="rounded-2xl border border-border bg-white p-7 shadow-elevated sm:p-8">
          <div className="mb-6">
            <h1 className="font-display text-xl font-bold text-ink">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
