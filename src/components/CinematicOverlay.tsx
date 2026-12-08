import { ArrowDown, ArrowRight } from 'lucide-react';
import { CINEMATIC_STAGES, SceneTimelineState } from '../scene/timelineLogic';
import type { NavSectionId } from './TopNav';

interface CinematicOverlayProps {
  timelineState: SceneTimelineState;
  onJumpToStage: (jumpTarget: number) => void;
  onNavigateSection: (sectionId: NavSectionId) => void;
}

export function CinematicOverlay({
  timelineState,
  onJumpToStage,
  onNavigateSection,
}: CinematicOverlayProps) {
  const { progress, activeStage, activeStageIndex } = timelineState;
  const HeadingTag = activeStageIndex === 0 ? 'h2' : 'h3';
  const showHeroOnScreen = progress < 0.08;

  return (
    <div
      data-testid="cinematic-caption-bar"
      className="shrink-0 border-t border-[#8B5CF6]/25 bg-[#090714] px-5 py-3 md:px-12 md:py-4 text-[#F5F3FA]"
    >
      <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-8">
        {/* Left: Minimal Stage Indicator + Concise Heading & Supporting Line */}
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2.5 text-[11px] font-mono tabular-nums tracking-wider uppercase">
            <span className="text-[#C4B5FD]">{activeStage.indexLabel} / 06</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="text-[#9E97B4]">{activeStage.title}</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="text-[#8B5CF6]">{Math.round(progress * 100)}%</span>
          </div>

          <HeadingTag className="font-display text-sm sm:text-lg lg:text-[20px] font-semibold tracking-tight leading-snug lg:truncate text-[#FFFFFF] [text-wrap:balance]">
            {activeStage.captionHeadline}
          </HeadingTag>

          <p className="text-xs sm:text-sm leading-relaxed text-[#A7A1BC] hidden sm:block line-clamp-1">
            {activeStage.subtitle}
          </p>
        </div>

        {/* Right: Compact 01..06 Scene Stepper + Primary Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
          <nav
            aria-label="Cinematic 3D stages"
            className="inline-flex items-center gap-1 p-1 border border-[#8B5CF6]/25 bg-[#120F22] rounded-sm"
          >
            {CINEMATIC_STAGES.map((stage, index) => {
              const isActive = index === activeStageIndex;
              return (
                <button
                  key={stage.slug}
                  type="button"
                  onClick={() => onJumpToStage(stage.jumpTarget)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`${stage.indexLabel} ${stage.title}`}
                  className={`px-2 py-1 text-[11px] font-mono tabular-nums rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#7C3AED] text-[#FFFFFF] font-semibold shadow-[0_0_16px_-4px_rgba(124,58,237,0.8)]'
                      : 'text-[#9E97B4] hover:text-[#FFFFFF] hover:bg-[#1D1836]'
                  }`}
                >
                  {stage.indexLabel}
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {!showHeroOnScreen && (
              <button
                type="button"
                onClick={() => onNavigateSection('portfolio')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold tracking-wider uppercase rounded-sm bg-[#F5F3FA] text-[#090714] hover:bg-[#C4B5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigateSection('services')}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#8B5CF6]/30 bg-[#130F24] text-[#F5F3FA] hover:bg-[#1F183B] text-[11px] font-medium tracking-wider uppercase rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Services</span>
            </button>

            {!showHeroOnScreen && (
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium tracking-wider uppercase rounded-sm text-[#C4B5FD] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigateSection('portfolio')}
              aria-label="Skip to website sections"
              className="inline-flex items-center gap-1 px-2.5 py-2 text-[11px] font-mono uppercase rounded-sm text-[#9E97B4] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Skip</span>
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
