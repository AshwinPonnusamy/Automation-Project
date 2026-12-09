import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useOneQR } from '../../context/OneQRContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useOneQR();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[60] flex max-w-sm flex-col gap-2 lg:bottom-4">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : CheckCircle2;
        const style =
          toast.type === 'error'
            ? 'border-rose-200 bg-rose-50 text-rose-900'
            : toast.type === 'info'
            ? 'border-indigo-200 bg-indigo-50 text-indigo-900'
            : 'border-emerald-200 bg-white text-ink';

        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-elevated ${style}`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                toast.type === 'error'
                  ? 'text-rose-600'
                  : toast.type === 'info'
                  ? 'text-indigo-600'
                  : 'text-emerald-600'
              }`}
            />
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-ink-subtle hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
