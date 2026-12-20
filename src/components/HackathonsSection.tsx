import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { HACKATHONS } from '../data/portfolio';
import { HighlightText } from './HighlightText';

function renderHighlighted(text: string, keywords?: string[]) {
  if (!keywords || keywords.length === 0) return text;
  const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    keywords.some((k) => k.toLowerCase() === part.toLowerCase()) ? (
      <HighlightText key={idx} tone="cobalt">
        {part}
      </HighlightText>
    ) : (
      part
    )
  );
}

export function HackathonsSection() {
  const [openId, setOpenId] = useState<string | null>(HACKATHONS[0].id);

  return (
    <section
      id="hackathons"
      className="swiss-paper-grid mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
        <div className="space-y-2">
          <div className="font-mono-nums text-xs font-medium text-[#71717A]">03. Sprints</div>
          <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
            Hackathons
          </h2>
          <p className="text-sm text-[#4A4A4F]">
            <HighlightText tone="vermilion">3 podium finishes</HighlightText> built under 24-hour deadlines.
          </p>
        </div>
        <span className="font-mono-nums text-xs text-[#71717A]">2025 – 2026</span>
      </div>

      {/* Zero boxy cards — razor-sharp Swiss expanding rows */}
      <div className="divide-y divide-[#D8D8D2] border-y-[1.5px] border-[#0F0F0F]">
        {HACKATHONS.map((hack, idx) => {
          const isOpen = openId === hack.id;
          return (
            <div key={hack.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : hack.id)}
                aria-expanded={isOpen}
                className="group grid w-full grid-cols-1 items-center gap-3 py-6 text-left transition-colors hover:bg-white/75 md:grid-cols-12 md:gap-6 md:px-3 cursor-pointer"
              >
                <span className="font-mono-nums hidden text-xs font-semibold text-[#D93829] md:col-span-1 md:block">
                  0{idx + 1}
                </span>

                <div className="space-y-0.5 md:col-span-4">
                  <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold tracking-[-0.03em] text-[#0F0F0F]">
                    {hack.project}
                  </h3>
                  <p className="text-xs font-medium text-[#71717A]">
                    {hack.name} · {hack.teamSize}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <HighlightText tone="vermilion" className="text-xs">
                    {hack.placement}
                  </HighlightText>
                </div>

                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="font-mono-nums text-xs text-[#71717A]">{hack.year}</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center text-[#0F0F0F]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 gap-6 bg-white px-3 py-6 md:grid-cols-12">
                      <div className="md:col-span-1" />
                      <div className="space-y-2 md:col-span-5">
                        <span className="text-xs font-semibold text-[#0F0F0F]">Built</span>
                        <p className="text-sm leading-relaxed text-[#4A4A4F]">
                          {renderHighlighted(hack.brief, hack.keywords)}
                        </p>
                        <p className="text-xs font-medium text-[#71717A]">
                          {hack.stack.join(' · ')}
                        </p>
                      </div>
                      <div className="space-y-2 md:col-span-6">
                        <span className="text-xs font-semibold text-[#0F0F0F]">Takeaway</span>
                        <p className="text-sm leading-relaxed text-[#4A4A4F]">
                          {renderHighlighted(hack.takeaway, hack.keywords)}
                        </p>
                        {hack.postUrl && (
                          <a
                            href={hack.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link mt-2 inline-flex items-center gap-1.5 border border-[#0F0F0F]/20 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#0F0F0F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                          >
                            Read LinkedIn post
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
