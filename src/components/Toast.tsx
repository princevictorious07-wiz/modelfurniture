import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-lg border border-[#1A1816]/15 bg-[#1A1816] px-4 py-3 text-sm font-medium text-[#FAF9F6] shadow-lg"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5A97C]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
