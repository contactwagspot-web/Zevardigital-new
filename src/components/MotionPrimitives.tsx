import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const CINEMATIC_EASE: readonly [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * 1. Word-by-word / line-by-line cinematic text reveal entering smoothly from outside its clip mask.
 * Slow, composed agency timing (0.9s) with zero aggressive bounce.
 */
export function ScrollTextReveal({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || isInView;
  const words = text.split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef} className={`${className} [text-wrap:balance]`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.26em]">
          <motion.span
            className="inline-block"
            initial={{ y: '115%', opacity: 0 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
            transition={{
              duration: 0.85,
              delay: delay + idx * 0.045,
              ease: CINEMATIC_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * 2. Smooth dark-purple section transition divider with animated architectural hairline beam.
 */
export function SectionTransitionDivider() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-px bg-[#8B5CF6]/15 overflow-hidden"
    >
      <motion.div
        className="h-full w-full bg-gradient-to-r from-transparent via-[#A855F7]/80 to-transparent origin-center"
        initial={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0.08, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
      />
    </div>
  );
}

/**
 * 3. Animated tabular count-up statistic (only used for verified structural business counts).
 */
export function AnimatedStatNumber({
  target,
  padZero = true,
  suffix = '',
}: {
  target: number;
  padZero?: boolean;
  suffix?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion || !inView) return;
    let rafId = 0;
    const start = performance.now();
    const durationMs = 1150;

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(Math.round(target * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, shouldReduceMotion]);

  const formatted = padZero && displayValue < 10 ? `0${displayValue}` : `${displayValue}`;

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * 4. Interactive 3D perspective tilt card with pointer-tracking purple rim sheen.
 */
export function Tilt3DCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.85, delay, ease: CINEMATIC_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative [perspective:1200px] h-full"
    >
      <div
        style={
          shouldReduceMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -4 : 0}px)`,
                transition: tilt.active
                  ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
        }
        className={`relative h-full overflow-hidden ${className}`}
      >
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(139, 92, 246, 0.16), transparent 65%)`,
              transition: 'opacity 250ms ease',
            }}
            className="pointer-events-none absolute inset-0"
          />
        )}
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </div>
    </motion.div>
  );
}

/**
 * 5. Magnetic interactive button/anchor for tactile contact & CTA micro-physics.
 */
export function MagneticAction({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  dataTestId,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  dataTestId?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 8;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style = shouldReduceMotion
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 80ms linear',
      };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-testid={dataTestId}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={style}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      data-testid={dataTestId}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
}
