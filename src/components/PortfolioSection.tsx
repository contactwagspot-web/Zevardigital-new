import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  PROCESS_STEPS,
  PuzzleDirection,
  SERVICES_LIST,
} from '../data/zevarData';
import {
  AnimatedStatNumber,
  CINEMATIC_EASE,
  MagneticAction,
  ScrollTextReveal,
} from './MotionPrimitives';

const PUZZLE_GRID_LAYOUT: Record<string, string> = {
  skinityplus: 'lg:col-span-7',
  maaccbro: 'lg:col-span-5 lg:mt-14',
  emeraldwash: 'lg:col-span-5 lg:-mt-6 lg:z-10',
  emmanueltravels: 'lg:col-span-7 lg:mt-6',
  auramedpharmacy: 'lg:col-span-4 lg:mt-4',
  alankritweaves: 'lg:col-span-8 lg:-mt-6 lg:z-10',
  dreamshades: 'lg:col-span-5 lg:mt-8',
  marqa: 'lg:col-span-7 lg:-mt-2',
};

const ASPECT_CLASSES: Record<PortfolioProject['collageShape'], string> = {
  wide: 'aspect-[16/10]',
  portrait: 'aspect-[4/4.6] sm:aspect-[4/4.3]',
  landscape: 'aspect-[4/3]',
};

function getInitialOffset(direction: PuzzleDirection): { x: number; y: number; rotate: number } {
  switch (direction) {
    case 'left':
      return { x: -58, y: 12, rotate: -1.6 };
    case 'right':
      return { x: 58, y: 12, rotate: 1.6 };
    case 'top':
      return { x: 0, y: -52, rotate: -1.2 };
    case 'bottom':
      return { x: 0, y: 56, rotate: 1.2 };
  }
}

function AuraMedEditorialPlate({ project }: { project: PortfolioProject }) {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#0F0B1F] via-[#181135] to-[#0B0917] p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#C4B5FD] border-b border-[#8B5CF6]/20 pb-3">
        <span>{project.url.replace(/^https?:\/\//, '')}</span>
        <span>{project.index}</span>
      </div>

      {/* Custom Architectural Digital Preview Diagram */}
      <div className="my-auto py-4">
        <svg viewBox="0 0 360 170" aria-hidden="true" className="w-full h-36" fill="none">
          <rect
            x="8"
            y="8"
            width="344"
            height="154"
            rx="4"
            stroke="#8B5CF6"
            strokeOpacity="0.35"
          />
          <rect x="24" y="24" width="132" height="122" rx="3" fill="#1F1642" />
          <path d="M90 54V116M59 85H121" stroke="#C4B5FD" strokeWidth="6" strokeLinecap="round" />
          <rect x="176" y="28" width="144" height="14" rx="2" fill="#E9E4FA" fillOpacity="0.88" />
          <rect x="176" y="54" width="118" height="9" rx="2" fill="#9E97B4" fillOpacity="0.55" />
          <rect x="176" y="72" width="132" height="9" rx="2" fill="#9E97B4" fillOpacity="0.4" />
          <rect x="176" y="108" width="98" height="32" rx="3" fill="#7C3AED" />
        </svg>
      </div>

      <div className="text-[11px] font-mono text-[#9E97B4]">
        {project.referenceNote ?? project.category}
      </div>
    </div>
  );
}

function PuzzleProjectCard({
  project,
  index,
  onInspect,
}: {
  project: PortfolioProject;
  index: number;
  onInspect: (project: PortfolioProject) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const initialOffset = getInitialOffset(project.puzzleDirection);
  const colSpanClass = PUZZLE_GRID_LAYOUT[project.id] ?? 'lg:col-span-6';
  const aspectClass = ASPECT_CLASSES[project.collageShape];

  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : {
              opacity: 0,
              x: initialOffset.x,
              y: initialOffset.y,
              rotate: initialOffset.rotate,
            }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.08,
        ease: CINEMATIC_EASE,
      }}
      className={`${colSpanClass} [perspective:1200px]`}
    >
      <div className="group relative bg-[#100D1C] border border-[#8B5CF6]/22 hover:border-[#A855F7]/65 rounded-sm overflow-hidden shadow-[0_28px_64px_-28px_rgba(0,0,0,0.9)] hover:shadow-[0_32px_72px_-20px_rgba(124,58,237,0.35)] transition-all duration-500 ease-out md:hover:-translate-y-1.5">
        {/* Top Browser Bar Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#151126] border-b border-[#8B5CF6]/18 text-[11px] font-mono text-[#B8B3C8]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              <span className="w-2 h-2 rounded-full bg-[#A855F7]/75" />
              <span className="w-2 h-2 rounded-full bg-[#C4B5FD]/60" />
            </span>
            <span className="truncate text-[#E7E3F3]">
              {project.url.replace(/^https?:\/\//, '')}
            </span>
          </div>
          <span className="text-[#C4B5FD] tabular-nums shrink-0">{project.index}</span>
        </div>

        {/* Media Visual Frame (100% Unobstructed Website Capture) */}
        <div className={`relative w-full ${aspectClass} bg-[#090712] overflow-hidden`}>
          {project.verifiedScreenshot && !imgFailed ? (
            <img
              src={project.verifiedScreenshot}
              alt={`${project.name} live storefront and website capture`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <AuraMedEditorialPlate project={project} />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0E0B1A] to-transparent"
          />
        </div>

        {/* Clean Dark Obsidian Card Body Below Frame */}
        <div className="p-5 sm:p-6 bg-[#0E0B1A] border-t border-[#8B5CF6]/18 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#C4B5FD] uppercase tracking-wider">
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#FFFFFF]">
            {project.name}
          </h3>

          <p className="text-xs sm:text-sm text-[#B8B3C8] leading-relaxed line-clamp-2">
            {project.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1A1432] border border-[#8B5CF6]/40 text-[#FFFFFF] text-[11px] font-medium tracking-wider uppercase rounded-sm hover:bg-[#7C3AED] hover:border-[#A855F7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Explore Project</span>
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F5F3FA] text-[#090714] text-[11px] font-semibold tracking-wider uppercase rounded-sm hover:bg-[#C4B5FD] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);
  const collageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });
  const bgOrbY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const firstCluster = PORTFOLIO_PROJECTS.slice(0, 4);
  const secondCluster = PORTFOLIO_PROJECTS.slice(4, 8);

  return (
    <section
      id="portfolio"
      ref={collageRef}
      aria-label="ZEVAR Selected Portfolio"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16),transparent_60%),linear-gradient(to_bottom,#080612,#0D091D,#080612)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      {/* Subtle Parallax Background Violet Glow */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ y: bgOrbY }}
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#7C3AED]/10 blur-[110px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#8B5CF6]/20">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-3">
              Selected Client Gallery · 08 Digital Flagships
            </p>
            <ScrollTextReveal
              as="h2"
              text="Asymmetric Craft Across Commerce & Digital Platforms."
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            />
          </div>
          <p className="text-sm sm:text-base text-[#B8B3C8] max-w-md leading-relaxed">
            A curated puzzle gallery of live storefronts, corporate builds, and custom web
            experiences across beauty, fashion, healthcare, travel, and fine jewellery.
          </p>
        </div>

        {/* Verified Structural Agency Figures (Animated Count-Up on Scroll) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 mb-14">
          <div className="bg-[#110D20] border border-[#8B5CF6]/20 rounded-sm p-5">
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              <AnimatedStatNumber target={PORTFOLIO_PROJECTS.length} />
            </div>
            <div className="text-xs font-mono text-[#A7A1BC] mt-1.5 uppercase tracking-wider">
              Verified Client Projects
            </div>
          </div>
          <div className="bg-[#110D20] border border-[#8B5CF6]/20 rounded-sm p-5">
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              <AnimatedStatNumber target={SERVICES_LIST.length} />
            </div>
            <div className="text-xs font-mono text-[#A7A1BC] mt-1.5 uppercase tracking-wider">
              Core Digital Disciplines
            </div>
          </div>
          <div className="bg-[#110D20] border border-[#8B5CF6]/20 rounded-sm p-5">
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              <AnimatedStatNumber target={PROCESS_STEPS.length} />
            </div>
            <div className="text-xs font-mono text-[#A7A1BC] mt-1.5 uppercase tracking-wider">
              Delivery Stages
            </div>
          </div>
          <div className="bg-[#110D20] border border-[#8B5CF6]/20 rounded-sm p-5">
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              <AnimatedStatNumber target={5} />
            </div>
            <div className="text-xs font-mono text-[#A7A1BC] mt-1.5 uppercase tracking-wider">
              Global Markets Served
            </div>
          </div>
        </div>

        {/* Shuffled Overlapping Asymmetric Puzzle Grid — Cluster 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {firstCluster.map((project, idx) => (
            <PuzzleProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={setActiveModalProject}
            />
          ))}
        </div>

        {/* Shuffled Overlapping Asymmetric Puzzle Grid — Cluster 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start mt-10 lg:mt-16">
          {secondCluster.map((project, idx) => (
            <PuzzleProjectCard
              key={project.id}
              project={project}
              index={idx + 4}
              onInspect={setActiveModalProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Spotlight Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalProject.name} project preview`}
          onClick={() => setActiveModalProject(null)}
          className="fixed inset-0 z-50 bg-[#05040A]/88 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#100D1D] border border-[#8B5CF6]/40 rounded-sm overflow-hidden shadow-[0_32px_90px_-16px_rgba(124,58,237,0.45)]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#151128] border-b border-[#8B5CF6]/20">
              <div className="flex items-center gap-3 text-xs font-mono text-[#C4B5FD]">
                <span>{activeModalProject.index} / 08</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FFFFFF]">{activeModalProject.name}</span>
              </div>
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setActiveModalProject(null)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#8B5CF6]/30 text-[#F5F3FA] hover:bg-[#7C3AED] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-[#090712] aspect-[16/10] overflow-hidden">
                {activeModalProject.verifiedScreenshot ? (
                  <img
                    src={activeModalProject.verifiedScreenshot}
                    alt={`${activeModalProject.name} live storefront capture`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <AuraMedEditorialPlate project={activeModalProject} />
                )}
              </div>

              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">
                    {activeModalProject.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF]">
                    {activeModalProject.name}
                  </h3>
                  <p className="text-sm text-[#C9C2DC] leading-relaxed">
                    {activeModalProject.description}
                  </p>
                  {activeModalProject.referenceNote && (
                    <p className="text-xs font-mono text-[#9E97B4] pt-2 border-t border-[#8B5CF6]/15">
                      {activeModalProject.referenceNote}
                    </p>
                  )}
                </div>

                <MagneticAction
                  href={activeModalProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticAction>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
