import { useRef, useState, useEffect, ChangeEvent } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  Camera,
  FileText,
  Github,
  Linkedin,
  Instagram,
  Clapperboard,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HighlightText } from './HighlightText';
import { SwissTooltip } from './SwissTooltip';
import { ImageWithFallback } from './ImageWithFallback';
import { MaskedReveal } from './MaskedReveal';
import { Magnetic } from './Magnetic';
import { useScanMode } from '../context/ScanModeContext';
import { useGitHubActivity } from '../hooks/useGitHubActivity';

const PHOTO_STORAGE_KEY = 'bismay_portfolio_custom_photo';

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    tooltip: 'GitHub · Code & projects',
    href: PROFILE.githubUrl,
    icon: Github,
    hoverClass: 'hover:bg-[#0F0F0F] hover:text-white hover:border-[#0F0F0F]',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    tooltip: 'LinkedIn · Let’s connect',
    href: PROFILE.linkedinUrl,
    icon: Linkedin,
    hoverClass: 'hover:bg-[#1D4ED8] hover:text-white hover:border-[#1D4ED8]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    tooltip: 'Instagram · Films & moments',
    href: PROFILE.instagramUrl,
    icon: Instagram,
    hoverClass: 'hover:bg-[#D93829] hover:text-white hover:border-[#D93829]',
  },
  {
    id: 'moctale',
    label: 'Moctale',
    tooltip: 'Moctale · Movie log & reviews',
    href: PROFILE.moctaleUrl,
    icon: Clapperboard,
    hoverClass: 'hover:bg-[#B45309] hover:text-white hover:border-[#B45309]',
  },
];

export function Hero() {
  const { scanMode } = useScanMode();
  const { activeDays, currentYear } = useGitHubActivity();
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Apple-style continuous scroll-linked depth & Swiss horizontal typography drift
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const lineOneX = useTransform(smoothProgress, [0, 1], [0, -34]);
  const lineTwoX = useTransform(smoothProgress, [0, 1], [0, 40]);
  const heroScale = useTransform(smoothProgress, [0, 1], [1, 0.968]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.88], [1, 0.4]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -24]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PHOTO_STORAGE_KEY);
      if (saved) setCustomPhoto(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setCustomPhoto(result);
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, result);
        } catch {
          // Ignore quota error
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="swiss-paper-grid mx-auto max-w-[1280px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20"
    >
      {/* Unified Asymmetric 12-Column Swiss Poster Composition */}
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="origin-top"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Anchor (8 cols) */}
          <div className="space-y-7 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#4A4A4F] md:text-sm"
            >
              <span className="font-semibold text-[#0F0F0F]">{PROFILE.fullName}</span>
              <span aria-hidden="true" className="text-[#C4C4BC]">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="text-[#C4C4BC]">·</span>
              <span className="font-medium text-[#047857]">{PROFILE.availability}</span>
            </motion.div>

            <h1 className="text-[clamp(3rem,7.2vw,6.25rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#0F0F0F]">
              <motion.span style={{ x: lineOneX }} className="block will-change-transform">
                <MaskedReveal delay={0.05}>Building reliable</MaskedReveal>
              </motion.span>
              <motion.span style={{ x: lineTwoX }} className="block will-change-transform">
                <MaskedReveal delay={0.14}>
                  <span className="text-[#1D4ED8]">backend</span> systems.
                </MaskedReveal>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[54ch] text-base leading-[1.65] text-[#4A4A4F] md:text-lg"
            >
              Student at NIT Jamshedpur, building applications with{' '}
              <HighlightText tone="cobalt">TypeScript, Python & Go</HighlightText>. Experienced with{' '}
              <HighlightText tone="purple">React, Express, FastAPI</HighlightText> and databases,
              with <HighlightText tone="emerald">300+ problems solved</HighlightText> and{' '}
              <HighlightText tone="vermilion">3 hackathon wins</HighlightText>.
            </motion.p>
          </div>

          {/* Right Anchored Rectangular Portrait (4 cols) */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:col-span-4 lg:items-end"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload your own portrait photo"
            />
            <div className="space-y-2.5">
              <SwissTooltip content="Click to replace with your own photo" position="top">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative aspect-[4/5] w-[184px] overflow-hidden bg-[#EAEAE4] ring-1 ring-[#0F0F0F]/14 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] sm:w-[208px] lg:w-[232px] cursor-pointer"
                >
                  <ImageWithFallback
                    src={customPhoto || PROFILE.portrait}
                    alt={PROFILE.fullName}
                    fallbackLabel="BB"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Camera className="h-5 w-5 text-white" strokeWidth={1.75} />
                  </span>
                </button>
              </SwissTooltip>
              <div className="flex items-center justify-between text-[11px] font-medium text-[#71717A]">
                <span>Portrait · 2026</span>
                <span className="font-mono-nums">B.Tech EE</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Balanced Action & Social Row aligned cleanly across 12 cols */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-between gap-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F0F0F] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
              >
                View Index
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <SwissTooltip content="Opens resume in a new tab">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#0F0F0F]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#0F0F0F] whitespace-nowrap shrink-0 transition-colors hover:border-[#0F0F0F]"
                >
                  <FileText className="h-4 w-4 text-[#4A4A4F]" strokeWidth={1.75} />
                  View Resume
                </a>
              </SwissTooltip>
            </Magnetic>
          </div>

          {/* Magnetic Social Links with crisp hover micro-interactions & tooltips */}
          <div className="flex items-center gap-2" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <Magnetic key={social.id} strength={0.28}>
                  <SwissTooltip content={social.tooltip} position="top">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`inline-flex h-11 w-11 items-center justify-center border border-[#0F0F0F]/18 bg-white text-[#0F0F0F] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-95 ${social.hoverClass}`}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </a>
                  </SwissTooltip>
                </Magnetic>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Unboxed Swiss ruled stat ledger */}
      <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t-[1.5px] border-[#0F0F0F] pt-7 md:grid-cols-4">
        {PROFILE.proofStats.map((stat, idx) => {
          const color =
            stat.tone === 'emerald'
              ? 'text-[#047857]'
              : stat.tone === 'vermilion'
                ? 'text-[#D93829]'
                : idx === 3
                  ? 'text-[#B45309]'
                  : 'text-[#1D4ED8]';

          const isGithubStat = stat.label === 'GitHub Active Days';
          const displayValue =
            isGithubStat && activeDays !== null ? String(activeDays) : stat.value;
          const displayLabel = isGithubStat ? `GitHub Active Days in ${currentYear}` : stat.label;
          const displayNote =
            isGithubStat && activeDays !== null
              ? `${activeDays} active days on GitHub in ${currentYear}.`
              : stat.note;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <SwissTooltip content={displayNote} position="bottom" className="w-full justify-start">
                <div className="group flex flex-col items-start">
                  <span
                    className={`font-['Bricolage_Grotesque'] text-4xl font-bold tracking-[-0.04em] tabular-nums transition-transform duration-200 group-hover:translate-x-0.5 md:text-5xl ${scanMode ? color : 'text-[#0F0F0F]'
                      }`}
                  >
                    {displayValue}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-[#0F0F0F]">{displayLabel}</span>
                </div>
              </SwissTooltip>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
