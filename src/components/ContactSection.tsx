import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, MapPin, MessageCircle, Send } from 'lucide-react';
import { SERVICES_LIST, ZEVAR_CONTACT } from '../data/zevarData';
import {
  buildEnquiryWhatsappMessage,
  buildWhatsappUrl,
  validateEnquiryForm,
} from '../utils/whatsapp';
import { CINEMATIC_EASE, MagneticAction, ScrollTextReveal } from './MotionPrimitives';

interface ContactSectionProps {
  preselectedService?: string;
  preselectedNote?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES_LIST.map((s) => s.title),
  'International Project Quote',
] as const;

export function ContactSection({ preselectedService, preselectedNote }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setPreparedMessage(null);
      setError(null);
    }
    if (preselectedNote) {
      setDescription(preselectedNote);
    }
  }, [preselectedService, preselectedNote]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateEnquiryForm({ name, phone, service, description });
    if (validationError) {
      setError(validationError);
      setPreparedMessage(null);
      return;
    }

    setError(null);
    const msg = buildEnquiryWhatsappMessage({ name, phone, service, description });
    setPreparedMessage(msg);
  };

  const handleCopySummary = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact ZEVAR"
      className="bg-[radial-gradient(ellipse_at_bottom_right,rgba(124,58,237,0.16),transparent_60%),linear-gradient(to_bottom,#080612,#090714)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Business Info & Magnetic Direct WhatsApp */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.85, ease: CINEMATIC_EASE }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-3">
              Start a Conversation
            </p>
            <ScrollTextReveal
              as="h2"
              text="Ready to Build Your Next Digital Flagship."
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            />
          </div>

          <p className="text-sm sm:text-base text-[#B8B3C8] leading-relaxed">
            Share your project brief below or connect directly with {ZEVAR_CONTACT.businessName} on
            WhatsApp to discuss timelines, pricing scope, or custom requirements.
          </p>

          <div className="bg-gradient-to-br from-[#120D24] via-[#181133] to-[#0E0B1D] text-[#F5F3FA] border border-[#8B5CF6]/28 rounded-sm p-6 space-y-4 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C4B5FD] mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-mono uppercase text-[#9E97B4]">Studio Location</div>
                <div className="text-sm font-medium text-[#FFFFFF] mt-0.5">
                  {ZEVAR_CONTACT.businessName} — {ZEVAR_CONTACT.location}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#8B5CF6]/20">
              <MessageCircle className="w-4 h-4 text-[#A855F7] mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-mono uppercase text-[#9E97B4]">WhatsApp Direct</div>
                <div className="text-sm font-medium text-[#FFFFFF] tabular-nums mt-0.5">
                  {ZEVAR_CONTACT.whatsappDisplay}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticAction
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0 shadow-[0_0_26px_-6px_rgba(124,58,237,0.8)]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </MagneticAction>

            <MagneticAction
              onClick={() => {
                document.getElementById('enquiry-name')?.focus();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#130F24] text-[#F5F3FA] border border-[#8B5CF6]/30 text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-[#1E173B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </MagneticAction>
          </div>
        </motion.div>

        {/* Right: Validated Dark Project Enquiry Form */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.9, delay: 0.08, ease: CINEMATIC_EASE }}
          className="lg:col-span-7 bg-[#100D1E] border border-[#8B5CF6]/28 rounded-sm p-6 sm:p-8 md:p-10 shadow-[0_26px_64px_-24px_rgba(0,0,0,0.9)]"
        >
          <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="border-b border-[#8B5CF6]/18 pb-4">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
                Project Enquiry Brief
              </h3>
              <p className="text-xs text-[#A7A1BC] mt-1">
                Complete the fields below to prepare a pre-filled WhatsApp enquiry directly to{' '}
                {ZEVAR_CONTACT.whatsappDisplay}.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="px-4 py-3 bg-[#2B1228] border border-[#EC4899]/40 text-[#F9A8D4] text-sm rounded-sm"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name or brand"
                  className="w-full px-3.5 py-2.5 bg-[#090714] border border-[#8B5CF6]/25 rounded-sm text-sm text-[#FFFFFF] placeholder:text-[#6D6782] focus:outline-none focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7]/50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                >
                  Phone or WhatsApp *
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 bg-[#090714] border border-[#8B5CF6]/25 rounded-sm text-sm text-[#FFFFFF] placeholder:text-[#6D6782] focus:outline-none focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7]/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-1.5"
              >
                Service Selection *
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#090714] border border-[#8B5CF6]/25 rounded-sm text-sm text-[#FFFFFF] focus:outline-none focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7]/50 transition-colors"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-description"
                className="block text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mb-1.5"
              >
                Project Description *
              </label>
              <textarea
                id="enquiry-description"
                name="description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe your business, required features, or target timeline..."
                className="w-full px-3.5 py-2.5 bg-[#090714] border border-[#8B5CF6]/25 rounded-sm text-sm text-[#FFFFFF] placeholder:text-[#6D6782] focus:outline-none focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7]/50 transition-colors"
              />
            </div>

            <div className="pt-2">
              <MagneticAction
                type="submit"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_26px_-6px_rgba(124,58,237,0.8)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Prepare WhatsApp Enquiry</span>
              </MagneticAction>
            </div>
          </form>

          {/* Animated Pre-filled WhatsApp Handoff Panel */}
          {preparedMessage && (
            <motion.div
              data-testid="enquiry-handoff-panel"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="mt-6 p-5 bg-[#090714] text-[#F5F3FA] border border-[#A855F7]/40 rounded-sm space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono uppercase text-[#C4B5FD]">
                  Enquiry Brief Ready for WhatsApp
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C4B5FD] hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                </button>
              </div>

              <pre className="whitespace-pre-wrap text-xs font-mono text-[#D0CAE2] bg-[#120E24] p-3.5 rounded-sm border border-[#8B5CF6]/20">
                {preparedMessage}
              </pre>

              <MagneticAction
                href={buildWhatsappUrl(preparedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                dataTestId="prepared-whatsapp-link"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#F5F3FA] text-[#090714] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#C4B5FD] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open in WhatsApp ({ZEVAR_CONTACT.whatsappDisplay})</span>
              </MagneticAction>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
