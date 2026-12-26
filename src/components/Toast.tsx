import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-xl border border-[#2D3934] bg-[#141A18] px-4 py-3 text-sm text-[#F1F5F3] shadow-2xl"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#29C27B]" />
      <span className="flex-1 leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Скрыть уведомление"
        className="text-[#7F9089] hover:text-[#F1F5F3] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
