import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Shuffle, Bookmark, BookmarkCheck } from 'lucide-react';
import { MOVIES, MovieGenre } from '../data/portfolio';
import { SwissTooltip } from './SwissTooltip';
import { HighlightText } from './HighlightText';
import { ImageWithFallback } from './ImageWithFallback';

const GENRES: MovieGenre[] = ['All', 'Movies', 'Series', 'Animation'];
const WATCHLIST_KEY = 'bismay_cinema_watchlist_v2';

/**
 * Interactive Apple Cover-Flow Poster Deck using static local HD theatrical artwork
 * paired with a sharp Swiss ruled index.
 */
export function CinemaSection() {
  const [genre, setGenre] = useState<MovieGenre>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const filtered = genre === 'All' ? MOVIES : MOVIES.filter((m) => m.genre === genre);
  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;
  const activeMovie = filtered[safeIndex];

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(WATCHLIST_KEY);
      if (stored) setWatchlist(JSON.parse(stored));
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleWatchlist = (id: string) => {
    setWatchlist((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? filtered.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= filtered.length - 1 ? 0 : prev + 1));
  };

  const handleShuffle = () => {
    if (filtered.length <= 1) return;
    let next = safeIndex;
    while (next === safeIndex) {
      next = Math.floor(Math.random() * filtered.length);
    }
    setActiveIndex(next);
  };

  const isSaved = watchlist.includes(activeMovie.id);

  return (
    <section
      id="cinema"
      className="swiss-paper-grid mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
        <div className="space-y-2">
          <div className="font-mono-nums text-xs font-medium text-[#71717A]">
            06. Off the Keyboard
          </div>
          <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
            Movies &amp; Series
          </h2>
          <p className="text-sm text-[#4A4A4F]">
            My favorite hobby — recommending films, shows, and anime worth your weekend.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter recommendations by format"
          className="flex flex-wrap items-center gap-5"
        >
          {GENRES.map((g) => {
            const active = genre === g;
            return (
              <button
                key={g}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setGenre(g);
                  setActiveIndex(0);
                }}
                className={`relative pb-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#0F0F0F]' : 'text-[#71717A] hover:text-[#0F0F0F]'
                }`}
              >
                {g}
                {active && (
                  <motion.span
                    layoutId="cinemaGenreUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0F0F0F]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Cover-Flow Stage + Curated Notes */}
      <div className="grid grid-cols-1 items-center gap-12 border-t-[1.5px] border-[#0F0F0F] pt-10 lg:grid-cols-12">
        {/* Interactive Stacked HD Poster Deck */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto flex h-[390px] w-full max-w-[480px] items-center justify-center sm:h-[430px]">
            {filtered.map((movie, idx) => {
              let offset = idx - safeIndex;
              if (offset > filtered.length / 2) offset -= filtered.length;
              if (offset < -filtered.length / 2) offset += filtered.length;

              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              if (!isVisible) return null;

              const isCenter = offset === 0;

              return (
                <motion.button
                  key={movie.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${movie.title}`}
                  animate={{
                    x: offset * 78,
                    scale: isCenter ? 1 : 1 - absOffset * 0.14,
                    rotate: offset * 3.5,
                    opacity: isCenter ? 1 : absOffset === 1 ? 0.68 : 0.32,
                    zIndex: 20 - absOffset,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 28, mass: 0.75 }}
                  whileHover={isCenter ? { scale: 1.02 } : { opacity: 0.9 }}
                  className="absolute aspect-[2/3] w-[238px] overflow-hidden border border-[#0F0F0F]/15 bg-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:w-[266px] cursor-pointer"
                >
                  <ImageWithFallback
                    src={movie.posterImage}
                    alt={`${movie.title} official poster`}
                    fallbackLabel={movie.title}
                    className="h-full w-full object-cover"
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Deck Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous title"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0F0F0F]/20 bg-white text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <SwissTooltip content="Pick a random title">
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex h-10 items-center gap-2 bg-[#0F0F0F] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Pick Random
              </button>
            </SwissTooltip>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next title"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0F0F0F]/20 bg-white text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Curated Editorial Details & Quick Index */}
        <div className="space-y-8 lg:col-span-6">
          <div className="min-h-[210px] space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMovie.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#71717A]">
                  <span>{activeMovie.subgenre}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-nums">{activeMovie.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-nums">{activeMovie.runtime}</span>
                </div>

                <h3 className="text-3xl font-bold tracking-[-0.035em] text-[#0F0F0F] md:text-4xl">
                  {activeMovie.title}
                </h3>

                <p className="text-sm font-medium text-[#0F0F0F]">
                  {activeMovie.creatorLabel} {activeMovie.director}
                </p>

                <p className="max-w-[52ch] text-base leading-[1.65] text-[#4A4A4F]">
                  {activeMovie.whyWatch}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <HighlightText tone="cobalt" className="text-xs">
                    Best for: {activeMovie.bestFor}
                  </HighlightText>

                  <button
                    type="button"
                    onClick={() => toggleWatchlist(activeMovie.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isSaved
                        ? 'text-[#047857]'
                        : 'text-[#4A4A4F] underline decoration-[#A1A1AA] underline-offset-4 hover:text-[#0F0F0F]'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        Saved to Watchlist
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        Save to Watchlist
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Crisp ruled filmography index */}
          <div className="divide-y divide-[#D8D8D2] border-t border-[#D8D8D2]">
            {filtered.map((movie, idx) => {
              const active = idx === safeIndex;
              const saved = watchlist.includes(movie.id);
              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between py-2.5 text-left text-xs transition-colors cursor-pointer ${
                    active ? 'font-bold text-[#0F0F0F]' : 'text-[#71717A] hover:text-[#0F0F0F]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono-nums w-5 text-[11px]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{movie.title}</span>
                    {saved && <BookmarkCheck className="h-3 w-3 text-[#047857]" />}
                  </span>
                  <span className="font-mono-nums">{movie.year}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
