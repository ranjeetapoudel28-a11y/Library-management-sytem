import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

export function ToastContainer() {
  const { toasts, removeToast } = useLibrary();

  const styles = {
    success: {
      bg: 'bg-[#1B3B2B] text-[#F6F1E7] border-[#C89B4B]/50',
      icon: <CheckCircle2 className="w-4 h-4 text-[#C89B4B] shrink-0" />,
    },
    warning: {
      bg: 'bg-[#C89B4B] text-[#26231E] border-[#1B3B2B]/20',
      icon: <AlertTriangle className="w-4 h-4 text-[#26231E] shrink-0" />,
    },
    info: {
      bg: 'bg-[#12281D] text-[#F6F1E7] border-[#F6F1E7]/20',
      icon: <Info className="w-4 h-4 text-[#C89B4B] shrink-0" />,
    },
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = styles[toast.type] || styles.info;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${style.bg}`}
            >
              {style.icon}
              <p className="text-sm font-medium flex-1">{toast.message}</p>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-md opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
