import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSectionId =
  | 'home'
  | 'portfolio'
  | 'about'
  | 'services'
  | 'pricing'
  | 'contact';

interface TopNavProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

const NAV_LINKS: ReadonlyArray<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Work' },
  { id: 'about', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
];

export function TopNav({ onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#8B5CF6]/20 bg-[#07060D]/95 text-[#F5F3FA]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-semibold tracking-[0.24em] text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7]"
        >
          ZEVAR
        </a>

        {/* Zone 2: Clean Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B3C8]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="hover:text-[#FFFFFF] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm bg-[#7C3AED] text-[#FFFFFF] hover:bg-[#8B5CF6] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_24px_-6px_rgba(124,58,237,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
          >
            Contact Us
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#8B5CF6]/30 text-[#F5F3FA] hover:bg-[#17122B] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Dark-Purple Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#8B5CF6]/20 bg-[#0A0814] px-6 py-5 space-y-1.5 text-[#F5F3FA]"
        >
          {[...NAV_LINKS, { id: 'contact' as NavSectionId, label: 'Contact' }].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="block py-2.5 px-3 text-base font-medium rounded-sm hover:bg-[#17122B] text-[#E6E2F2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
