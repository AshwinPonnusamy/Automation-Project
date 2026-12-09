import React from 'react';

const STATUS_STYLES = {
  Published: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'In Stock': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Public: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Draft: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Limited: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Private: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  Inactive: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  'Out of Stock': 'bg-rose-50 text-rose-700 ring-rose-600/20',
  Suspended: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  Business: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  Creator: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  Personal: 'bg-violet-50 text-violet-700 ring-violet-600/20',
};

const DOT_COLORS = {
  Published: 'bg-emerald-500',
  Active: 'bg-emerald-500',
  'In Stock': 'bg-emerald-500',
  Public: 'bg-emerald-500',
  Paid: 'bg-emerald-500',
  Draft: 'bg-amber-500',
  Limited: 'bg-amber-500',
  Private: 'bg-slate-400',
  Inactive: 'bg-slate-400',
  'Out of Stock': 'bg-rose-500',
  Suspended: 'bg-rose-500',
  Business: 'bg-indigo-500',
  Creator: 'bg-indigo-500',
  Personal: 'bg-violet-500',
};

export default function StatusBadge({ status, showDot = true, className = '' }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
  const dot = DOT_COLORS[status] || 'bg-slate-400';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style} ${className}`}
    >
      {showDot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
      {status}
    </span>
  );
}
