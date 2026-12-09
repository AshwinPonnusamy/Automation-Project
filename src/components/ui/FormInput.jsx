import React from 'react';

export default function FormInput({
  label,
  error,
  hint,
  required,
  multiline = false,
  rows = 3,
  className = '',
  id,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const baseClass = `w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none focus:ring-2 ${
    error
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
      : 'border-border focus:border-indigo-500 focus:ring-indigo-500/15'
  }`;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      {multiline ? (
        <textarea id={inputId} rows={rows} className={baseClass} {...props} />
      ) : (
        <input id={inputId} className={baseClass} {...props} />
      )}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
      {!error && hint && <p className="mt-1 text-xs text-ink-subtle">{hint}</p>}
    </div>
  );
}
