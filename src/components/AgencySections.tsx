import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, SERVICES_LIST } from '../data/zevarData';
import {
  AnimatedStatNumber,
  CINEMATIC_EASE,
  MagneticAction,
  ScrollTextReveal,
  Tilt3DCard,
} from './MotionPrimitives';

interface AgencySectionsProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

export function AboutSection({
  onExploreWork,
  onContactUs,
}: {
  onExploreWork: () => void;
  onContactUs: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const aboutRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-35, 35]);

  return (
    <section
      id="about"
      ref={aboutRef}
      aria-label="About ZEVAR"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.14),transparent_60%),linear-gradient(to_bottom,#080612,#0B0818)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ y: glowY }}
          className="pointer-events-none absolute -bottom-28 left-1/4 w-[440px] h-[440px] rounded-full bg-[#6D28D9]/12 blur-[100px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-3">
              About ZEVAR · Calicut, Kerala
            </p>
            <ScrollTextReveal
              as="h2"
              text="Design Clarity Rooted In Engineering Discipline."
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            />
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.85, ease: CINEMATIC_EASE }}
            className="bg-gradient-to-br from-[#120D24] via-[#171132] to-[#0D0A1B] text-[#F5F3FA] border border-[#8B5CF6]/28 rounded-sm p-6 sm:p-7 space-y-4 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between text-[11px] font-mono text-[#C4B5FD] border-b border-[#8B5CF6]/20 pb-3">
              <span>ZEVAR STUDIO PROFILE</span>
              <span>INDIA &amp; GLOBAL</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase text-[#9E97B4]">Studio Base</div>
                <div className="text-sm font-medium text-[#FFFFFF] mt-1">
                  Calicut, Kerala, India
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-[#9E97B4]">Delivery Reach</div>
                <div className="text-sm font-medium text-[#FFFFFF] mt-1">
                  India · UAE · UK · USA · Australia
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.9, delay: 0.08, ease: CINEMATIC_EASE }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="text-base sm:text-lg text-[#E6E2F2] leading-relaxed">
            ZEVAR is a digital agency based in Calicut, Kerala, India. We partner with retail
            brands, service businesses, and modern founders to build high-clarity digital
            storefronts, bespoke websites, and growth-focused digital campaigns.
          </p>
          <p className="text-sm sm:text-base text-[#B8B3C8] leading-relaxed">
            Every engagement pairs architectural layout proportion with real commercial focus—helping
            brands across India as well as international clients in the UAE, UK, USA, and Australia
            establish digital foundations built to convert and endure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#8B5CF6]/18">
            <div className="bg-[#110D20] border border-[#8B5CF6]/22 rounded-sm p-5">
              <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
                Studio Location
              </h3>
              <p className="text-sm text-[#B8B3C8] mt-1">Calicut, Kerala, India</p>
            </div>
            <div className="bg-[#110D20] border border-[#8B5CF6]/22 rounded-sm p-5">
              <h3 className="font-display text-base font-semibold text-[#FFFFFF]">Core Focus</h3>
              <p className="text-sm text-[#B8B3C8] mt-1">
                Custom Websites · Shopify Stores · Redesign · Digital Marketing
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticAction
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_24px_-6px_rgba(124,58,237,0.75)]"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticAction>
            <MagneticAction
              onClick={onContactUs}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#130F24] text-[#F5F3FA] border border-[#8B5CF6]/30 text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-[#1E1838] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </MagneticAction>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ServicesSection({ onSelectServiceInquiry }: AgencySectionsProps) {
  return (
    <section
      id="services"
      aria-label="ZEVAR Services"
      className="bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.18),transparent_58%),linear-gradient(to_bottom,#0B0818,#080612)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#8B5CF6]/20">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-3">
              Capabilities · 04 Disciplines
            </p>
            <ScrollTextReveal
              as="h2"
              text="Four Connected Digital Services."
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            />
          </div>
          <p className="text-sm sm:text-base text-[#B8B3C8] max-w-md leading-relaxed">
            Focused execution across bespoke web design, Shopify storefront systems, structural
            redesigns, and audience acquisition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {SERVICES_LIST.map((service, idx) => (
            <Tilt3DCard
              key={service.id}
              delay={idx * 0.08}
              className="bg-gradient-to-br from-[#130F25] to-[#0D0A1A] border border-[#8B5CF6]/24 hover:border-[#A855F7]/65 rounded-sm p-7 sm:p-9 shadow-[0_24px_56px_-26px_rgba(0,0,0,0.85)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#C4B5FD]">SERVICE {service.index}</span>
                  <span className="text-[#8B5CF6]">ZEVAR</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-[#D0CAE2] leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#8B5CF6]/18 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#9E97B4]">{service.deliverablesNote}</span>
                <button
                  type="button"
                  onClick={() => onSelectServiceInquiry(service.title)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5F3FA] text-[#090714] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#C4B5FD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-label="Our Creative Process"
      className="bg-[radial-gradient(ellipse_at_center,rgba(109,40,217,0.12),transparent_65%),linear-gradient(to_bottom,#080612,#0D091D)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#8B5CF6]/20">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-2">
              Creative Process · 05 Stages
            </p>
            <ScrollTextReveal
              as="h2"
              text="From Discovery to Delivery."
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFFFFF]"
            />
          </div>
          <p className="text-sm text-[#B8B3C8] max-w-md leading-relaxed">
            A structured five-step workflow keeping strategy, design clarity, and agreed launch
            deliverables aligned from day one.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.85, delay: idx * 0.08, ease: CINEMATIC_EASE }}
              className="bg-[#110D20] border border-[#8B5CF6]/24 hover:border-[#A855F7]/60 rounded-sm p-6 flex flex-col justify-between gap-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between border-b border-[#8B5CF6]/18 pb-3">
                <span className="font-mono text-xs text-[#C4B5FD] font-medium">
                  STEP <AnimatedStatNumber target={Number(step.number)} />
                </span>
                <span className="w-5 h-0.5 bg-[#8B5CF6]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#B8B3C8] leading-relaxed mt-2">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
