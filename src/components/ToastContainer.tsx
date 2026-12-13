import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastItem } from '../types/portal';

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      className="fixed top-4 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const toneStyle = {
            success:
              'bg-white dark:bg-[#191C24] border-emerald-600/30 dark:border-emerald-500/35 text-[#14171F] dark:text-[#F4F5F7]',
            info:
              'bg-white dark:bg-[#191C24] border-[#800000]/25 dark:border-[#D4A017]/35 text-[#14171F] dark:text-[#F4F5F7]',
            warning:
              'bg-white dark:bg-[#191C24] border-amber-600/35 dark:border-amber-500/40 text-[#14171F] dark:text-[#F4F5F7]',
            error:
              'bg-white dark:bg-[#191C24] border-rose-600/35 dark:border-rose-500/40 text-[#14171F] dark:text-[#F4F5F7]',
          }[toast.tone];

          const icon = {
            success: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
            info: <Info className="w-4 h-4 text-[#800000] dark:text-[#D4A017] shrink-0" />,
            warning: <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />,
            error: <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />,
          }[toast.tone];

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-lg shadow-black/8 dark:shadow-black/35 ${toneStyle}`}
            >
              {icon}
              <p className="text-xs sm:text-sm font-medium leading-snug flex-1">{toast.message}</p>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
