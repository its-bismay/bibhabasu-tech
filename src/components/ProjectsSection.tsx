import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, X, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import { HighlightText } from './HighlightText';
import { ImageWithFallback } from './ImageWithFallback';

const CATEGORIES: ProjectCategory[] = ['All', 'Systems', 'Frontend', 'AI Tools'];

function PreviewPlateArtwork({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <ImageWithFallback
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover"
      />
    );
  }
  const poster = project.poster;
  if (!poster) return null;

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-5"
      style={{ backgroundColor: poster.bg }}
    >
      <div className="flex items-center justify-between text-[11px] font-medium opacity-70" style={{ color: poster.ink }}>
        <span>{poster.label}</span>
        <span className="tabular-nums">{project.year}</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="0 0 220 120" className="h-24 w-44" aria-hidden="true">
          {poster.motif === 'grid' &&
            [0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const on = (r === 1 && c === 1) || (r === 2 && c === 2);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={22 + c * 46}
                    y={12 + r * 34}
                    width="34"
                    height="24"
                    fill={on ? poster.accent : 'none'}
                    stroke={on ? poster.accent : poster.ink}
                    strokeOpacity={on ? 1 : 0.22}
                    strokeWidth="1.5"
                  />
                );
              })
            )}
          {poster.motif === 'bars' &&
            [28, 62, 96, 130, 164, 198].map((x, i) => {
              const hs = [42, 76, 56, 94, 68, 48];
              return (
                <rect
                  key={x}
                  x={x - 10}
                  y={104 - hs[i]}
                  width="20"
                  height={hs[i]}
                  fill={i === 3 ? poster.accent : poster.ink}
                  fillOpacity={i === 3 ? 1 : 0.14}
                />
              );
            })}
          {poster.motif === 'rings' && (
            <g transform="translate(110,60)">
              {[48, 36, 24, 12].map((r, i) => (
                <circle
                  key={r}
                  r={r}
                  fill={i === 3 ? poster.accent : 'none'}
                  stroke={i === 1 ? poster.accent : poster.ink}
                  strokeOpacity={i === 1 || i === 3 ? 1 : 0.2}
                  strokeWidth={i === 1 ? 2.5 : 1.5}
                />
              ))}
            </g>
          )}
        </svg>
      </div>
      <div className="font-['Bricolage_Grotesque'] text-lg font-bold tracking-tight" style={{ color: poster.ink }}>
        {project.title}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Smooth Apple-spring pointer tracker for floating hover preview plate
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 280, damping: 28, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 280, damping: 28, mass: 0.45 });

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    pointerX.set(e.clientX + 26);
    pointerY.set(e.clientY - 108);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="swiss-paper-grid relative mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-28"
    >
      {/* Swiss numbered section header */}
      <div className="grid grid-cols-1 items-end gap-6 pb-10 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <div className="font-mono-nums text-xs font-medium text-[#71717A]">01. Selected Work</div>
          <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
            Project Index
          </h2>
          <p className="text-sm text-[#4A4A4F]">
            Hover any row to preview. Click to slide open the engineering brief.
          </p>
        </div>

        {/* Underline tab filter with sliding layoutId indicator */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex flex-wrap items-center gap-5 border-b border-[#D8D8D2] pb-2 md:col-span-5 md:justify-end"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#0F0F0F]' : 'text-[#71717A] hover:text-[#0F0F0F]'
                }`}
              >
                {category}
                {active && (
                  <motion.span
                    layoutId="projectIndexTabLine"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-[#0F0F0F]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Swiss Ruled Typographic Index (Zero e-commerce boxes!) */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="divide-y divide-[#D8D8D2] border-y-[1.5px] border-[#0F0F0F]"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredProject(project)}
                onFocus={() => setHoveredProject(project)}
                onBlur={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project)}
                className="group grid w-full grid-cols-1 items-center gap-3 py-6 text-left transition-colors duration-150 hover:bg-white/75 md:grid-cols-12 md:gap-6 md:px-3 cursor-pointer"
              >
                {/* Index number */}
                <span className="font-mono-nums hidden text-xs text-[#71717A] transition-colors group-hover:text-[#0F0F0F] md:col-span-1 md:block">
                  {project.indexLabel ?? String(idx + 1).padStart(2, '0')}
                </span>

                {/* Title + brief */}
                <div className="space-y-1 md:col-span-5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold tracking-[-0.03em] text-[#0F0F0F] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-[26px]">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium text-[#71717A] md:hidden">
                      {project.year}
                    </span>
                  </div>
                  <p className="line-clamp-1 text-sm text-[#4A4A4F] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {project.summary}
                  </p>
                </div>

                {/* Highlighted impact */}
                <div className="md:col-span-3">
                  <HighlightText tone={project.impactTone} className="text-xs">
                    {project.impact}
                  </HighlightText>
                </div>

                {/* Stack & Year */}
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="text-xs text-[#71717A]">
                    {project.stack.slice(0, 2).join(' · ')}
                  </span>
                  <span className="font-mono-nums hidden text-xs text-[#71717A] md:inline">
                    {project.year}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F0F0F]"
                    strokeWidth={1.75}
                  />
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Desktop Floating Cursor-Following Preview Plate */}
      <AnimatePresence>
        {hoveredProject && !selectedProject && (
          <motion.div
            key="cursor-plate"
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden h-[210px] w-[300px] overflow-hidden border border-[#0F0F0F]/15 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.16)] lg:block"
            aria-hidden="true"
          >
            <PreviewPlateArtwork project={hoveredProject} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple-style Fluid Side-Sheet Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-[2px]"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-project-title"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 36, mass: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#D8D8D2] bg-[#F8F8F6] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D8D8D2] bg-[#F8F8F6]/92 px-6 py-4 backdrop-blur-md">
                <span className="font-mono-nums text-xs text-[#71717A]">
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project brief"
                  className="inline-flex h-8 w-8 items-center justify-center text-[#0F0F0F] hover:bg-[#E8E8E2] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[21/9] w-full shrink-0 overflow-hidden border-b border-[#D8D8D2] bg-white">
                <PreviewPlateArtwork project={selectedProject} />
              </div>

              <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
                {/* Title + immediate Live Preview & Source links right at the top */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3
                      id="drawer-project-title"
                      className="text-3xl font-bold tracking-[-0.035em] text-[#0F0F0F]"
                    >
                      {selectedProject.title}
                    </h3>
                    <HighlightText tone={selectedProject.impactTone} className="text-xs">
                      {selectedProject.impact}
                    </HighlightText>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 bg-[#0F0F0F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      {selectedProject.liveLabel ?? 'Live Preview'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 border border-[#0F0F0F]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source Code
                    </a>
                  </div>
                </div>

                {/* Only the essentials: Problem, How we solved it, Tech Stack */}
                <div className="divide-y divide-[#D8D8D2] border-y border-[#D8D8D2]">
                  <div className="space-y-1.5 py-4">
                    <h4 className="font-mono-nums text-[11px] font-medium text-[#71717A]">
                      Problem
                    </h4>
                    <p className="text-sm leading-relaxed text-[#0F0F0F]">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="space-y-1.5 py-4">
                    <h4 className="font-mono-nums text-[11px] font-medium text-[#71717A]">
                      How we solved it
                    </h4>
                    <p className="text-sm leading-relaxed text-[#0F0F0F]">
                      {selectedProject.approach}
                    </p>
                  </div>

                  <div className="space-y-1.5 py-4">
                    <h4 className="font-mono-nums text-[11px] font-medium text-[#71717A]">
                      Tech Stack
                    </h4>
                    <p className="text-sm font-medium text-[#0F0F0F]">
                      {selectedProject.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
