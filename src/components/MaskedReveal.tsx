import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span';
}

/**
 * Swiss poster / Apple keynote masked line reveal.
 * Slides crisp typography up from beneath an overflow-hidden baseline with spring settle.
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: MaskedRevealProps) {
  const Inner = as === 'span' ? motion.span : motion.div;
  const Outer = as === 'span' ? 'span' : 'div';

  return (
    <Outer className={`block overflow-hidden ${className}`}>
      <Inner
        initial={{ y: '108%', opacity: 0.2 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="block will-change-transform"
      >
        {children}
      </Inner>
    </Outer>
  );
}
