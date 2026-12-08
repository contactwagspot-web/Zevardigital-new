import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Globe2, Pencil, RotateCcw } from 'lucide-react';
import {
  COUNTRY_PRICING_PROFILES,
  INTERNATIONAL_REGIONS,
  PRICING_CATEGORIES,
  PricingCategory,
  PricingCountryCode,
} from '../data/zevarData';
import { CINEMATIC_EASE, MagneticAction, ScrollTextReveal } from './MotionPrimitives';

interface PricingSectionProps {
  onContactForDetails: (serviceName: string, note: string) => void;
}

type CategoryFilter = 'all' | PricingCategory['id'];

const FILTER_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Packages' },
  { id: 'custom-websites', label: 'Custom Websites' },
  { id: 'shopify-stores', label: 'Shopify Stores' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
];

const PRICING_STORAGE_KEY = 'zevar_editable_rates_v1';

type EditableRatesMap = Record<string, string>;

function loadSavedRates(): EditableRatesMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PRICING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as EditableRatesMap) : {};
  } catch {
    return {};
  }
}

export function PricingSection({ onContactForDetails }: PricingSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [country, setCountry] = useState<PricingCountryCode>('india');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [editMode, setEditMode] = useState(false);
  const [customRates, setCustomRates] = useState<EditableRatesMap>(() => loadSavedRates());

  const activeCountryProfile =
    COUNTRY_PRICING_PROFILES.find((c) => c.code === country) ?? COUNTRY_PRICING_PROFILES[0];

  const visibleCategories =
    filter === 'all'
      ? PRICING_CATEGORIES
      : PRICING_CATEGORIES.filter((cat) => cat.id === filter);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(customRates));
    } catch {
      // Ignore storage failures
    }
  }, [customRates]);

  const getRateKey = (countryCode: PricingCountryCode, tierId: string) =>
    `${countryCode}:${tierId}`;

  const getDisplayPrice = (tierId: string, defaultInr: string) => {
    const edited = customRates[getRateKey(country, tierId)];
    if (edited !== undefined && edited.trim() !== '') return edited;
    return activeCountryProfile.mode === 'fixed-inr' ? defaultInr : 'Custom Quote';
  };

  const handleRateChange = (tierId: string, value: string) => {
    setCustomRates((prev) => ({
      ...prev,
      [getRateKey(country, tierId)]: value,
    }));
  };

  const handleResetRates = () => {
    setCustomRates({});
    try {
      window.localStorage.removeItem(PRICING_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const hasCustomOverrides = Object.keys(customRates).length > 0;

  return (
    <section
      id="pricing"
      aria-label="ZEVAR Pricing"
      className="bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.16),transparent_58%),linear-gradient(to_bottom,#0D091D,#080612)] text-[#F5F3FA] py-20 md:py-28 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#8B5CF6]/20">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#C4B5FD] mb-3">
              Country-Wise Rates · {activeCountryProfile.currencyLabel}
            </p>
            <ScrollTextReveal
              as="h2"
              text="Clear Packages for Indian Brands & Global Partners."
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]"
            />
          </div>
          <p className="text-sm text-[#B8B3C8] max-w-md leading-relaxed">
            {activeCountryProfile.description}
          </p>
        </div>

        {/* Country Selector + Category Filter + Editable Rates Toggle */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#C4B5FD] shrink-0">
              <Globe2 className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Region</span>
            </span>
            <div
              role="radiogroup"
              aria-label="Select pricing region"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#110D20] border border-[#8B5CF6]/25 rounded-sm"
            >
              {COUNTRY_PRICING_PROFILES.map((region) => {
                const selected = region.code === country;
                return (
                  <button
                    key={region.code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setCountry(region.code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#7C3AED] text-[#FFFFFF] shadow-[0_0_16px_-4px_rgba(124,58,237,0.85)]'
                        : 'text-[#B8B3C8] hover:text-[#FFFFFF] hover:bg-[#1B1533]'
                    }`}
                  >
                    {region.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                editMode
                  ? 'bg-[#7C3AED]/25 border-[#A855F7] text-[#FFFFFF]'
                  : 'bg-[#110D20] border-[#8B5CF6]/25 text-[#C4B5FD] hover:border-[#A855F7]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{editMode ? 'Done Editing Rates' : 'Edit Rates'}</span>
            </button>

            {hasCustomOverrides && (
              <button
                type="button"
                onClick={handleResetRates}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono rounded-sm border border-[#8B5CF6]/25 bg-[#110D20] text-[#9E97B4] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Pricing category filter"
          className="flex flex-wrap items-center gap-2 mt-5"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-medium tracking-wider uppercase rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#F5F3FA] text-[#090714] border-[#F5F3FA] font-semibold'
                    : 'bg-[#110D20] text-[#B8B3C8] border-[#8B5CF6]/24 hover:border-[#A855F7] hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Pricing Categories */}
        <div className="space-y-10 mt-10">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.85, delay: catIdx * 0.06, ease: CINEMATIC_EASE }}
              className="bg-[#100D1E] border border-[#8B5CF6]/25 rounded-sm p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-3 pb-6 border-b border-[#8B5CF6]/18">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#B8B3C8] mt-1">{category.subtitle}</p>
                </div>
                <span className="text-xs font-mono text-[#C4B5FD] whitespace-nowrap shrink-0">
                  {activeCountryProfile.label}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {category.tiers.map((tier, idx) => {
                  const isMiddleHighlight = idx === 1;
                  const displayedPrice = getDisplayPrice(tier.id, tier.priceInr);
                  return (
                    <div
                      key={tier.id}
                      className={`rounded-sm p-6 flex flex-col justify-between gap-6 border transition-all duration-300 hover:-translate-y-1 ${
                        isMiddleHighlight
                          ? 'bg-gradient-to-b from-[#1D153F] to-[#110D24] text-[#FFFFFF] border-[#A855F7]/65 shadow-[0_24px_56px_-22px_rgba(124,58,237,0.45)]'
                          : 'bg-[#151128] text-[#F5F3FA] border-[#8B5CF6]/22 hover:border-[#8B5CF6]/55'
                      }`}
                    >
                      <div className="space-y-3">
                        <span className="text-xs font-mono tracking-wider uppercase text-[#C4B5FD]">
                          {tier.tierName}
                        </span>

                        {editMode ? (
                          <div>
                            <label
                              htmlFor={`edit-rate-${tier.id}`}
                              className="sr-only"
                            >
                              Edit price for {category.title} {tier.tierName}
                            </label>
                            <input
                              id={`edit-rate-${tier.id}`}
                              type="text"
                              value={
                                customRates[getRateKey(country, tier.id)] ??
                                (activeCountryProfile.mode === 'fixed-inr'
                                  ? tier.priceInr
                                  : 'Custom Quote')
                              }
                              onChange={(e) => handleRateChange(tier.id, e.target.value)}
                              className="w-full px-3 py-2 bg-[#090714] border border-[#A855F7] rounded-sm font-display text-xl font-semibold text-[#FFFFFF] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                            />
                          </div>
                        ) : (
                          <div className="font-display text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight text-[#FFFFFF]">
                            {displayedPrice}
                          </div>
                        )}

                        <p className="text-sm text-[#C4BED6] leading-relaxed">{tier.summary}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onContactForDetails(
                            category.title,
                            `Interested in ${category.title} — ${tier.tierName} package (${displayedPrice}, Region: ${activeCountryProfile.label}).`,
                          )
                        }
                        className={`inline-flex items-center justify-between gap-2 w-full px-4 py-3 text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isMiddleHighlight
                            ? 'bg-[#7C3AED] text-[#FFFFFF] hover:bg-[#8B5CF6]'
                            : 'bg-[#F5F3FA] text-[#090714] hover:bg-[#C4B5FD]'
                        }`}
                      >
                        <span>
                          {activeCountryProfile.mode === 'fixed-inr'
                            ? 'Contact for Details'
                            : `Request ${activeCountryProfile.label} Quote`}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs font-mono text-[#9E97B4] mt-6 pt-4 border-t border-[#8B5CF6]/16">
                Note: {category.disclaimer}
              </p>
            </motion.div>
          ))}
        </div>

        {/* International Scope & Honest Disclosures Band */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-gradient-to-r from-[#120E24] via-[#1B133B] to-[#110D24] text-[#F5F3FA] border border-[#8B5CF6]/35 rounded-sm p-7 sm:p-10 items-center shadow-[0_26px_60px_-24px_rgba(0,0,0,0.9)]">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#C4B5FD]">
              <Globe2 className="w-4 h-4 text-[#A855F7]" />
              <span>International Enquiries</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF] [text-wrap:balance]">
              Working from {INTERNATIONAL_REGIONS.join(' · ')}?
            </h3>
            <p className="text-sm sm:text-base text-[#D0CAE2] leading-relaxed max-w-2xl">
              Custom international engagements for clients in the UAE, UK, USA, and Australia are
              scoped individually around project goals and timeline. Request a tailored quotation
              directly with our team.
            </p>
            <p className="text-xs font-mono text-[#9E97B4] pt-1">
              Disclosures: INR pricing applies to Indian accounts · Advertising spend is separate
              from Digital Marketing management fees · Shopify plans, paid themes, and third-party
              apps are not included.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <MagneticAction
              onClick={() =>
                onContactForDetails(
                  'International Project Quote',
                  `Requesting an international project quote (${activeCountryProfile.code === 'india' ? 'UAE / UK / USA / Australia' : activeCountryProfile.label}).`,
                )
              }
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#7C3AED] text-[#FFFFFF] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_26px_-6px_rgba(124,58,237,0.8)]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticAction>
          </div>
        </div>
      </div>
    </section>
  );
}
