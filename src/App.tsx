import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { evaluateTimeline, SceneTimelineState } from './scene/timelineLogic';
import { SceneCanvas } from './components/SceneCanvas';
import { NavSectionId, TopNav } from './components/TopNav';
import { CinematicOverlay } from './components/CinematicOverlay';
import { FallbackView } from './components/FallbackView';
import {
  MagneticAction,
  ScrollTextReveal,
  SectionTransitionDivider,
} from './components/MotionPrimitives';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection, ProcessSection, ServicesSection } from './components/AgencySections';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [timelineState, setTimelineState] = useState<SceneTimelineState>(() =>
    evaluateTimeline(0),
  );
  const [fallbackReason, setFallbackReason] = useState<
    null | 'reduced-motion' | 'webgl-unavailable'
  >(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    if (params.get('fallback') === '1') return 'webgl-unavailable';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'reduced-motion';
    }
    return null;
  });

  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.body.setAttribute('data-stage', timelineState.activeStage.slug);
    document.body.setAttribute('data-progress', timelineState.progress.toFixed(2));
  }, [timelineState.activeStage.slug, timelineState.progress]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setFallbackReason('reduced-motion');
      } else {
        setFallbackReason((prev) => (prev === 'reduced-motion' ? null : prev));
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleJumpToStage = useCallback(
    (jumpTarget: number) => {
      if (fallbackReason) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      const el = scrollContainerRef.current;
      if (!el) return;
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = Math.max(0, Math.round(maxScroll * jumpTarget));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [fallbackReason],
  );

  const handleNavigateSection = useCallback((sectionId: NavSectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleServiceInquiry = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      setPreselectedNote(`Interested in ${serviceTitle}.`);
      handleNavigateSection('contact');
    },
    [handleNavigateSection],
  );

  const handlePricingInquiry = useCallback(
    (serviceName: string, note: string) => {
      setPreselectedService(serviceName);
      setPreselectedNote(note);
      handleNavigateSection('contact');
    },
    [handleNavigateSection],
  );

  // Show the opening left-aligned Hero Entrance typography only on screen 1 before scrolling begins
  const heroEntranceOpacity = Math.max(0, Math.min(1, 1 - timelineState.progress / 0.08));

  return (
    <div className="relative min-h-screen bg-[#07060D] text-[#F5F3FA]">
      <TopNav onNavigate={handleNavigateSection} />

      {/* #home: Unified Dark-Purple 3D Cinematic Experience */}
      {fallbackReason ? (
        <FallbackView reason={fallbackReason} onNavigate={handleNavigateSection} />
      ) : (
        <section
          id="home"
          ref={scrollContainerRef}
          aria-label="ZEVAR 3D Cinematic Experience"
          className="relative h-[480vh] w-full bg-[#07060D]"
        >
          <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden bg-[#07060D]">
            {/* Top spacer matching fixed 65px TopNav */}
            <div aria-hidden="true" className="h-[65px] shrink-0 bg-[#07060D]" />

            {/* Unobstructed 3D Viewport + Screen-1 Left-Side Hero Entrance */}
            <div className="relative flex-1 min-h-0 w-full overflow-hidden">
              <SceneCanvas
                scrollContainerRef={scrollContainerRef}
                onStateUpdate={setTimelineState}
                onWebGLUnsupported={() => setFallbackReason('webgl-unavailable')}
              />

              {/* Opening Screen Agency Hero Typography (slides out cleanly as scrolling starts) */}
              {heroEntranceOpacity > 0.02 && (
                <div
                  style={{
                    opacity: heroEntranceOpacity,
                    transform: `translate3d(0, ${(1 - heroEntranceOpacity) * -28}px, 0)`,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-3 md:top-1/2 md:-translate-y-1/2 z-10 px-5 md:px-12"
                >
                  <div className="mx-auto max-w-[1440px]">
                    <div className="max-w-lg lg:max-w-xl bg-[#07060D]/72 md:bg-transparent p-4 md:p-0 border border-[#8B5CF6]/20 md:border-none rounded-sm">
                      <p className="text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase text-[#C4B5FD] mb-2 md:mb-3">
                        ZEVAR Digital Agency · Calicut, Kerala
                      </p>

                      <ScrollTextReveal
                        as="h1"
                        immediate
                        text="Digital Flagships Engineered For Modern Growth."
                        className="font-display text-2xl sm:text-4xl lg:text-[52px] font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
                      />

                      <p className="mt-2.5 md:mt-3 text-xs sm:text-sm md:text-base text-[#C9C2DC] leading-relaxed max-w-md">
                        Custom websites, Shopify commerce systems, strategic redesigns, and focused
                        digital marketing crafted for Indian and global brands.
                      </p>

                      <div className="pointer-events-auto mt-4 md:mt-5 flex flex-wrap items-center gap-3">
                        <MagneticAction
                          onClick={() => handleNavigateSection('portfolio')}
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_26px_-6px_rgba(124,58,237,0.8)]"
                        >
                          <span>Explore Work</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </MagneticAction>
                        <MagneticAction
                          onClick={() => handleNavigateSection('contact')}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#120F22]/90 border border-[#8B5CF6]/35 text-[#F5F3FA] text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-[#1E173B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Contact Us</span>
                        </MagneticAction>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Docked Stage Stepper & Captions Below the 3D Viewport */}
            <CinematicOverlay
              timelineState={timelineState}
              onJumpToStage={handleJumpToStage}
              onNavigateSection={handleNavigateSection}
            />
          </div>
        </section>
      )}

      <SectionTransitionDivider />

      {/* Unified Dark-Theme Website Sections */}
      <main className="bg-[#07060D]">
        <PortfolioSection />
        <SectionTransitionDivider />
        <AboutSection
          onExploreWork={() => handleNavigateSection('portfolio')}
          onContactUs={() => handleNavigateSection('contact')}
        />
        <SectionTransitionDivider />
        <ServicesSection onSelectServiceInquiry={handleServiceInquiry} />
        <SectionTransitionDivider />
        <ProcessSection />
        <SectionTransitionDivider />
        <PricingSection onContactForDetails={handlePricingInquiry} />
        <SectionTransitionDivider />
        <ContactSection
          preselectedService={preselectedService}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer onNavigate={handleNavigateSection} />
    </div>
  );
}
