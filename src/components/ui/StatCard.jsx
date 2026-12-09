import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, change, trend = 'up', icon: Icon, accent = 'indigo' }) {
  const accents = {
    indigo: 'bg-indigo-50 text-indigo-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
  };

  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink-muted">{title}</p>
          <p className="mt-2 font-display text-2xl font-bold text-ink tabular-nums">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accents[accent] || accents.indigo}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {change && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {trend === 'up' ? (
            <span className="inline-flex items-center gap-0.5 font-medium text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5" />
              {change}
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 font-medium text-rose-600">
              <TrendingDown className="h-3.5 w-3.5" />
              {change}
            </span>
          )}
          <span className="text-ink-subtle">vs last 30 days</span>
        </div>
      )}
    </div>
  );
}
