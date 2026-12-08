import { PORTFOLIO_PROJECTS, SERVICES_LIST, ZEVAR_CONTACT } from '../data/zevarData';
import { buildWhatsappUrl } from '../utils/whatsapp';
import type { NavSectionId } from './TopNav';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = 2026;

  return (
    <footer className="bg-[#06050B] text-[#F5F3FA] border-t border-[#8B5CF6]/20 pt-16 pb-10 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#8B5CF6]/16">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-display text-2xl font-semibold tracking-[0.24em] text-[#FFFFFF]">
              ZEVAR
            </div>
            <p className="text-sm text-[#B8B3C8] leading-relaxed max-w-sm">
              Digital agency crafting custom websites, Shopify e-commerce storefronts, website
              redesigns, and strategic digital marketing from Calicut, Kerala, India.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#B8B3C8]">
              {(['home', 'portfolio', 'about', 'services', 'pricing', 'contact'] as const).map(
                (id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(id);
                      }}
                      className="capitalize hover:text-[#FFFFFF] transition-colors"
                    >
                      {id}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">Services</h3>
            <ul className="space-y-2 text-sm text-[#B8B3C8]">
              {SERVICES_LIST.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                    }}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Portfolio (08 verified launches) */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">
              Portfolio
            </h3>
            <ul className="space-y-2 text-sm text-[#B8B3C8]">
              {PORTFOLIO_PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {proj.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">Contact</h3>
            <div className="space-y-2 text-sm text-[#B8B3C8]">
              <p>{ZEVAR_CONTACT.location}</p>
              <p className="tabular-nums">{ZEVAR_CONTACT.whatsappDisplay}</p>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[#C4B5FD] hover:text-[#FFFFFF] transition-colors underline underline-offset-4"
              >
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#89829E] font-mono">
          <span>© {year} ZEVAR. All rights reserved.</span>
          <span>{ZEVAR_CONTACT.location}</span>
        </div>
      </div>
    </footer>
  );
}
