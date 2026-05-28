import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const ICONS = {
  success: <CheckCircle size={18} className="text-[#4A7C59]" />,
  error: <XCircle size={18} className="text-red-500" />,
  warning: <AlertCircle size={18} className="text-[#C9883A]" />,
  info: <Info size={18} className="text-blue-500" />,
};

const COLORS = {
  success: 'border-l-[#4A7C59] bg-white',
  error: 'border-l-red-500 bg-white',
  warning: 'border-l-[#C9883A] bg-white',
  info: 'border-l-blue-500 bg-white',
};

function ToastItem({ toast, onRemove }) {
  return (
    <div className={`flex items-start gap-3 px-4 py-3.5 rounded-xl border-l-4 shadow-[0_4px_20px_rgba(28,16,8,0.12)] min-w-[280px] max-w-[360px] toast-enter ${COLORS[toast.type]}`}>
      <span className="mt-0.5 flex-shrink-0">{ICONS[toast.type]}</span>
      <p className="font-['DM_Sans'] text-sm text-[#1C1008] flex-1 leading-relaxed">{toast.message}</p>
      <button onClick={() => onRemove(toast.id)}
        className="flex-shrink-0 text-[#7A6652] hover:text-[#1C1008] transition-colors mt-0.5">
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 items-end pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={removeToast} />
        </div>
      ))}
    </div>
  );
}
