import { useState, ReactNode, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SwissTooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom';
  className?: string;
}

export function SwissTooltip({
  content,
  children,
  position = 'top',
  className = '',
}: SwissTooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const isTop = position === 'top';

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, y: isTop ? 6 : -6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isTop ? 4 : -4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 480, damping: 28 }}
            className={`pointer-events-none absolute left-1/2 z-50 w-max max-w-[230px] -translate-x-1/2 bg-[#0F0F0F] px-2.5 py-1.5 text-center text-[11px] font-medium leading-snug text-white shadow-[0_10px_28px_rgba(0,0,0,0.16)] ${
              isTop ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            {content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
