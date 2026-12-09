import React from 'react';
import { Filter } from 'lucide-react';

export default function FilterDropdown({ label = 'Filter', value, onChange, options = [], className = '' }) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-ink-subtle" />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-border bg-white py-2 pl-8 pr-8 text-sm font-medium text-ink focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2.5 text-xs text-ink-subtle">▾</span>
    </div>
  );
}
