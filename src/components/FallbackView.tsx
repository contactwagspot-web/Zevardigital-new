import { ArrowRight } from 'lucide-react';
import { MagneticAction, ScrollTextReveal } from './MotionPrimitives';
import type { NavSectionId } from './TopNav';

interface FallbackViewProps {
  reason: 'reduced-motion' | 'webgl-unavailable';
  onNavigate: (sectionId: NavSectionId) => void;
}

export function FallbackView({ reason, onNavigate }: FallbackViewProps) {
  return (
    <section
      id="home"
      aria-label="ZEVAR Architectural Overview"
      className="bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.22),transparent_60%),linear-gradient(to_bottom,#07060D,#0B0818)] text-[#F5F3FA] pt-28 pb-20 md:pt-36 md:pb-24 px-6 md:px-12 border-b border-[#8B5CF6]/20"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD]">
            ZEVAR · Calicut, Kerala ·{' '}
            {reason === 'reduced-motion' ? 'Reduced Motion Mode' : 'Architectural Static View'}
          </p>
          <ScrollTextReveal
            as="h1"
            immediate
            text="Digital Experiences That Move Businesses Forward."
            className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
          />
          <p className="text-base text-[#B8B3C8] leading-relaxed max-w-xl">
            Custom websites, Shopify stores, website redesigns, and strategic digital marketing
            crafted for Indian brands and global partners.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticAction
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_26px_-6px_rgba(124,58,237,0.8)]"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticAction>
            <MagneticAction
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#130F24] text-[#F5F3FA] border border-[#8B5CF6]/30 text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-[#1E1838] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Services</span>
            </MagneticAction>
            <MagneticAction
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[#C4B5FD] hover:text-[#FFFFFF] text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </MagneticAction>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#110D20] border border-[#8B5CF6]/25 rounded-sm p-8 shadow-[0_24px_60px_-24px_rgba(124,58,237,0.3)]">
          <svg viewBox="0 0 600 280" aria-hidden="true" className="w-full h-56" fill="none">
            <rect x="24" y="24" width="552" height="232" stroke="#8B5CF6" strokeOpacity="0.28" />
            <line x1="24" y1="240" x2="256" y2="140" stroke="#A855F7" strokeWidth="1.5" />
            <line x1="576" y1="240" x2="344" y2="140" stroke="#7C3AED" strokeWidth="1.5" />
            <rect x="130" y="50" width="340" height="180" stroke="#F5F3FA" strokeOpacity="0.16" />
            <circle cx="300" cy="140" r="54" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.5" />
            <circle cx="300" cy="140" r="34" stroke="#C4B5FD" strokeWidth="2" />
            <text
              x="300"
              y="146"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Outfit, sans-serif"
              fontSize="16"
              fontWeight="600"
              letterSpacing="6"
            >
              ZEVAR
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
