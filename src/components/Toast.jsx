import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const TOAST_STYLES = {
  success: {
    container: 'border-emerald-200 bg-white/95 text-slate-800',
    iconWrap: 'bg-emerald-100 text-emerald-600',
    Icon: CheckCircle2,
  },
  error: {
    container: 'border-rose-200 bg-rose-50/95 text-rose-950',
    iconWrap: 'bg-rose-100 text-rose-600',
    Icon: AlertCircle,
  },
  info: {
    container: 'border-indigo-200 bg-white/95 text-slate-800',
    iconWrap: 'bg-indigo-100 text-indigo-600',
    Icon: Info,
  },
};

export function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const style = TOAST_STYLES[type] || TOAST_STYLES.success;
  const Icon = style.Icon;

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className={`fixed bottom-24 right-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md transition-all sm:right-6 ${style.container}`}
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.iconWrap}`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
