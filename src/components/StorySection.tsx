import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from 'framer-motion';
import { STORY_CHAPTERS } from '../data/portfolio';
import { HighlightText } from './HighlightText';

/**
 * Apple Keynote-inspired sticky scroll narrative.
 * As you scroll through the chapters on the right, the giant Swiss year counter
 * on the left rolls like a precision odometer and inactive chapters gently dim.
 */
export function StorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 45%', 'end 60%'],
  });

  const smoothBar = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * STORY_CHAPTERS.length);
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const current = STORY_CHAPTERS[activeIndex];

  const scrollToChapter = (idx: number) => {
    setActiveIndex(idx);
    const el = document.getElementById(`story-step-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="story"
      className="swiss-paper-grid mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="space-y-2 pb-12">
        <div className="font-mono-nums text-xs font-medium text-[#71717A]">05. Origin Story</div>
        <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
          How I Started Coding
        </h2>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Apple Keynote Left Stage with rolling year odometer */}
        <div className="lg:col-span-5">
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="relative h-[88px] overflow-hidden md:h-[112px]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.year}
                  initial={{ y: '75%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-75%', opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="font-['Bricolage_Grotesque'] text-[72px] font-bold leading-none tracking-[-0.055em] tabular-nums text-[#0F0F0F] md:text-[98px]"
                >
                  {current.year}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0F0F0F]">{current.shortLabel}</p>
              <p className="max-w-[32ch] text-xs leading-relaxed text-[#4A4A4F]">
                “{current.lesson}”
              </p>
            </div>

            {/* Precision scroll track */}
            <div className="space-y-3 pt-2">
              <div className="h-[2px] w-full max-w-[260px] bg-[#D8D8D2]">
                <motion.div
                  style={{ scaleX: smoothBar }}
                  className="h-full w-full origin-left bg-[#1D4ED8]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {STORY_CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => scrollToChapter(idx)}
                      className={`font-mono-nums text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#1D4ED8] underline underline-offset-4'
                          : 'text-[#71717A] hover:text-[#0F0F0F]'
                      }`}
                    >
                      {ch.year}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right scrolling chapters with keynote focus opacity */}
        <div className="divide-y divide-[#D8D8D2] border-t-[1.5px] border-[#0F0F0F] lg:col-span-7">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                id={`story-step-${idx}`}
                key={chapter.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  opacity: isActive ? 1 : 0.42,
                  x: isActive ? 0 : 8,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="cursor-pointer space-y-4 py-12 first:pt-8 md:py-16"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#71717A]">
                  <span className="font-mono-nums">{chapter.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{chapter.shortLabel}</span>
                </div>

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0F0F0F] md:text-3xl">
                  {chapter.headline}
                </h3>

                <p className="max-w-[58ch] text-base leading-[1.7] text-[#4A4A4F]">
                  {chapter.body}
                </p>

                <div className="pt-1">
                  <HighlightText tone={chapter.tone} className="text-xs">
                    {chapter.highlight}
                  </HighlightText>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
