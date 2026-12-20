import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './Magnetic';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'My Story', href: '#story' },
  { label: 'Cinema', href: '#cinema' },
];

interface HeaderProps {
  onOpenContact: () => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8D8D2]/90 bg-[#F8F8F6]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-['Bricolage_Grotesque'] text-xl font-bold tracking-[-0.04em] text-[#0F0F0F] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
        >
          {PROFILE.firstName}
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#4A4A4F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F0F0F]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#0F0F0F] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 magnetic primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Magnetic strength={0.25} className="hidden sm:inline-flex">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center bg-[#0F0F0F] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.96] cursor-pointer"
            >
              Contact
            </button>
          </Magnetic>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center text-[#0F0F0F] hover:bg-[#E8E8E2] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Continuous scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#D93829]"
        aria-hidden="true"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#D8D8D2] bg-[#F8F8F6] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-medium text-[#0F0F0F] border-b border-[#E5E5DF] last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center bg-[#0F0F0F] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Contact
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
