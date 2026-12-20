import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE, ContributionCategory, PROFILE } from '../data/portfolio';
import { HighlightText } from './HighlightText';
import { SwissTooltip } from './SwissTooltip';
import {
  useGitHubActivity,
  GITHUB_USERNAME,
  ContributionDay,
} from '../hooks/useGitHubActivity';

const OSS_FILTERS: ContributionCategory[] = [
  'All',
  'Performance',
  'Core Fixes',
  'Docs & DX',
];

const MATRIX_COLORS = ['#E6E6DF', '#A7F3D0', '#34D399', '#059669', '#065F46'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function OpenSourceSection() {
  const [filter, setFilter] = useState<ContributionCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(OPEN_SOURCE[0].id);

  const { currentYear, days, activeDays, totalContributions, loading, error } =
    useGitHubActivity();

  // Organize days into Sunday–Saturday week columns for crisp edge-to-edge layout
  const { weeks, monthMarkers } = useMemo(() => {
    if (days.length === 0) return { weeks: [] as Array<Array<ContributionDay | null>>, monthMarkers: [] as Array<{ weekIdx: number; label: string }> };

    const [y, m, d] = days[0].date.split('-').map(Number);
    const startOffset = y && m && d ? new Date(y, m - 1, d).getDay() : 0;
    const padded: Array<ContributionDay | null> = [
      ...Array.from({ length: startOffset }, () => null),
      ...days,
    ];

    const grouped: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      grouped.push(slice);
    }

    const markers: Array<{ weekIdx: number; label: string }> = [];
    let lastMonth = -1;
    grouped.forEach((week, weekIdx) => {
      const firstReal = week.find((cell) => cell !== null);
      if (!firstReal) return;
      const month = Number(firstReal.date.split('-')[1]) - 1;
      if (month !== lastMonth && month >= 0 && month < 12) {
        markers.push({ weekIdx, label: MONTH_NAMES[month] });
        lastMonth = month;
      }
    });

    return { weeks: grouped, monthMarkers: markers };
  }, [days]);

  const visibleItems =
    filter === 'All'
      ? OPEN_SOURCE
      : OPEN_SOURCE.filter((item) => item.category === filter);

  const totalPrs = visibleItems.reduce((acc, item) => acc + item.prs, 0);
  const weekCount = weeks.length || 53;

  return (
    <section
      id="open-source"
      className="swiss-paper-grid mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="space-y-10 pb-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="font-mono-nums text-xs font-medium text-[#71717A]">
              02. Contributions
            </div>
            <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
              Open Source
            </h2>
            <p className="text-sm text-[#4A4A4F]">
              Showing <HighlightText tone="emerald">{totalPrs} pull requests</HighlightText>. Click a
              repository to inspect details.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono-nums text-xs font-medium text-[#0F0F0F] underline decoration-[#A1A1AA] underline-offset-4 transition-colors hover:text-[#047857] hover:decoration-[#047857]"
          >
            github.com/{GITHUB_USERNAME}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Unboxed Full-Width Swiss GitHub Activity Strip (zero vacant space) */}
        <div className="border-t-[1.5px] border-[#0F0F0F] pt-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            {loading ? (
              <span className="font-mono-nums text-xs text-[#71717A]">
                Loading {currentYear} GitHub activity…
              </span>
            ) : error ? (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#4A4A4F] underline underline-offset-4 hover:text-[#0F0F0F]"
              >
                Unable to reach GitHub right now — view profile
              </a>
            ) : (
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-['Bricolage_Grotesque'] text-3xl font-bold tracking-[-0.04em] tabular-nums text-[#047857] md:text-4xl">
                    {activeDays ?? 0}
                  </span>
                  <span className="text-xs font-medium text-[#4A4A4F]">
                    active days in <span className="font-mono-nums">{currentYear}</span>
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Bricolage_Grotesque'] text-3xl font-bold tracking-[-0.04em] tabular-nums text-[#0F0F0F] md:text-4xl">
                    {totalContributions ?? 0}
                  </span>
                  <span className="text-xs font-medium text-[#4A4A4F]">contributions</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#71717A]">
              <span>Less</span>
              {MATRIX_COLORS.map((hex) => (
                <span
                  key={hex}
                  className="block h-2.5 w-2.5"
                  style={{ backgroundColor: hex }}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>

          {loading ? (
            <div
              className="grid w-full gap-[3px]"
              style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}
              aria-hidden="true"
            >
              {Array.from({ length: 53 }).map((_, w) => (
                <div key={w} className="grid grid-rows-7 gap-[3px]">
                  {Array.from({ length: 7 }).map((__, r) => (
                    <span
                      key={r}
                      className="block aspect-square w-full animate-pulse bg-[#E6E6DF]"
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex min-h-[104px] items-center justify-center border border-[#D8D8D2] bg-white px-4 py-6 text-center text-xs text-[#4A4A4F]">
              Live contribution graph for{' '}
              <span className="mx-1 font-mono-nums font-medium text-[#0F0F0F]">
                @{GITHUB_USERNAME}
              </span>{' '}
              couldn&apos;t load in this browser session.
            </div>
          ) : (
            <div className="overflow-x-auto pb-2 pt-10 -mt-10">
              <div className="min-w-[680px] w-full space-y-2">
                {/* Month labels aligned to exact week columns */}
                <div
                  className="grid w-full gap-[3px] text-[10px] font-medium text-[#71717A] md:gap-[4px]"
                  style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))` }}
                  aria-hidden="true"
                >
                  {Array.from({ length: weekCount }).map((_, weekIdx) => {
                    const marker = monthMarkers.find((mk) => mk.weekIdx === weekIdx);
                    return (
                      <span key={weekIdx} className="font-mono-nums overflow-visible whitespace-nowrap">
                        {marker ? marker.label : ''}
                      </span>
                    );
                  })}
                </div>

                {/* Full-width edge-to-edge 7-row contribution grid */}
                <div
                  className="grid w-full gap-[3px] md:gap-[4px]"
                  style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))` }}
                  role="img"
                  aria-label={`${activeDays} active GitHub days and ${totalContributions ?? 0} contributions in ${currentYear} for ${GITHUB_USERNAME}`}
                >
                  {weeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="grid grid-rows-7 gap-[3px] md:gap-[4px]">
                      {week.map((cell, dayIdx) => {
                        if (!cell) {
                          return (
                            <span
                              key={`blank-${weekIdx}-${dayIdx}`}
                              className="block aspect-square w-full"
                            />
                          );
                        }
                        const countText =
                          cell.count === 0
                            ? 'No contributions'
                            : `${cell.count} ${cell.count === 1 ? 'contribution' : 'contributions'}`;
                        return (
                          <SwissTooltip
                            key={cell.date}
                            content={`${formatDateLabel(cell.date)} · ${countText}`}
                            className="w-full"
                          >
                            <span
                              className="block aspect-square w-full transition-transform duration-150 hover:z-10 hover:scale-125 hover:ring-1 hover:ring-[#0F0F0F]/40"
                              style={{
                                backgroundColor: MATRIX_COLORS[cell.level] ?? MATRIX_COLORS[0],
                              }}
                            />
                          </SwissTooltip>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter underline tabs */}
      <div
        role="tablist"
        aria-label="Filter open source contributions"
        className="mb-4 flex flex-wrap items-center gap-5"
      >
        {OSS_FILTERS.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setFilter(tab);
                setExpandedId(null);
              }}
              className={`relative pb-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active ? 'text-[#047857]' : 'text-[#71717A] hover:text-[#0F0F0F]'
              }`}
            >
              {tab}
              {active && (
                <motion.span
                  layoutId="ossUnderline"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#047857]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Hairline Ledger */}
      <div className="divide-y divide-[#D8D8D2] border-y-[1.5px] border-[#0F0F0F]">
        {visibleItems.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="group grid w-full grid-cols-1 items-center gap-2 py-5 text-left transition-colors hover:bg-white/75 md:grid-cols-12 md:gap-4 md:px-3 cursor-pointer"
              >
                <span className="font-mono-nums text-sm font-medium text-[#0F0F0F] md:col-span-3">
                  {item.repo}
                </span>
                <span className="text-sm text-[#4A4A4F] md:col-span-6">{item.headline}</span>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <SwissTooltip content={`Merged PRs: ${item.prRefs.join(', ')}`}>
                    <span className="font-mono-nums text-xs font-semibold text-[#047857]">
                      {item.prs} PRs
                    </span>
                  </SwissTooltip>
                  <span className="font-mono-nums text-xs text-[#71717A]">{item.year}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#71717A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0F0F0F]' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 gap-4 bg-white px-3 py-5 md:grid-cols-12 md:items-end">
                      <div className="space-y-2 md:col-span-9">
                        <p className="max-w-[66ch] text-sm leading-relaxed text-[#4A4A4F]">
                          {item.detail}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <HighlightText tone="emerald">{item.impact}</HighlightText>
                          <span className="font-mono-nums text-[#71717A]">
                            {item.prRefs.join(' · ')}
                          </span>
                        </div>
                      </div>
                      <div className="md:col-span-3 md:text-right">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F0F0F] underline decoration-[#A1A1AA] underline-offset-4 hover:text-[#047857] hover:decoration-[#047857]"
                        >
                          GitHub
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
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
