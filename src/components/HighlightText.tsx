import { ReactNode } from 'react';
import { useScanMode } from '../context/ScanModeContext';

export type HighlightTone = 'cobalt' | 'vermilion' | 'emerald' | 'amber' | 'purple';

const TONE_MAP: Record<HighlightTone, { active: string; inactive: string }> = {
  cobalt: {
    active: 'bg-[#DBEAFE] text-[#1E3A8A] shadow-[inset_0_-1.5px_0_#1D4ED8]',
    inactive: 'bg-transparent text-inherit shadow-[inset_0_-1px_0_rgba(29,78,216,0.28)]',
  },
  vermilion: {
    active: 'bg-[#FEE2E2] text-[#991B1B] shadow-[inset_0_-1.5px_0_#D93829]',
    inactive: 'bg-transparent text-inherit shadow-[inset_0_-1px_0_rgba(217,56,41,0.28)]',
  },
  emerald: {
    active: 'bg-[#D1FAE5] text-[#065F46] shadow-[inset_0_-1.5px_0_#047857]',
    inactive: 'bg-transparent text-inherit shadow-[inset_0_-1px_0_rgba(4,120,87,0.28)]',
  },
  amber: {
    active: 'bg-[#FEF3C7] text-[#92400E] shadow-[inset_0_-1.5px_0_#B45309]',
    inactive: 'bg-transparent text-inherit shadow-[inset_0_-1px_0_rgba(180,83,9,0.28)]',
  },
  purple: {
    active: 'bg-[#EDE9FE] text-[#5B21B6] shadow-[inset_0_-1.5px_0_#7C3AED]',
    inactive: 'bg-transparent text-inherit shadow-[inset_0_-1px_0_rgba(124,58,237,0.28)]',
  },
};

interface HighlightTextProps {
  children: ReactNode;
  tone?: HighlightTone;
  className?: string;
}

export function HighlightText({
  children,
  tone = 'cobalt',
  className = '',
}: HighlightTextProps) {
  const { scanMode } = useScanMode();
  const styles = TONE_MAP[tone];

  return (
    <span
      className={`inline box-decoration-clone px-1.5 py-[1px] font-semibold transition-all duration-200 ${scanMode ? styles.active : styles.inactive
        } ${className}`}
    >
      {children}
    </span>
  );
}
