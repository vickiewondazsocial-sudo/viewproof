import { CSSProperties, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ViewingCard } from '../types/viewproof';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  cards: ViewingCard[];
  onBookSlot: (card: ViewingCard, slotId?: string) => void;
  onSelectArea: (area: string) => void;
}

const riseDelay = (index: number): CSSProperties =>
  ({ '--i': index } as CSSProperties);

export function HeroSection({ cards, onBookSlot, onSelectArea }: HeroSectionProps) {
  const featuredCards = cards.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCard = featuredCards[activeIndex] ?? featuredCards[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredCards.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredCards.length) % featuredCards.length);
  };

  return (
    <section className="relative overflow-hidden border-b border-stone-200/80 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Staggered expo-out rise sequence */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p
                style={riseDelay(8)}
                className="vp-rise text-xs font-medium tracking-wide text-emerald-900"
              >
                ViewProof · Abuja first · Free WhatsApp booking
              </p>

              <h1
                style={riseDelay(10)}
                className="vp-rise mt-4 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.04] tracking-tight text-neutral-950 text-balance"
              >
                Book a place. Know who will meet you. Keep the record.
              </h1>

              <p
                style={riseDelay(12)}
                className="vp-rise mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg"
              >
                Fresh 7-day viewing cards, named field hosts, and free WhatsApp booking across Abuja. ViewProof does not verify title or ownership — we record exactly what the agency confirmed.
              </p>

              <div
                style={riseDelay(14)}
                className="vp-rise mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#explore"
                  className="vp-btn-lift group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                >
                  <span>Explore current viewings</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#for-agencies"
                  className="vp-btn-lift inline-flex min-h-[46px] items-center rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 whitespace-nowrap shrink-0 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                >
                  I run an agency
                </a>
              </div>
            </div>

            {/* Interactive District Quick-Jump & Concrete Trust Summary */}
            <div
              style={riseDelay(16)}
              className="vp-rise mt-10 border-t border-stone-200 pt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-neutral-500">
                  Active districts in Abuja:
                </span>
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="Jump to Abuja district"
                >
                  {(['Gwarinpa', 'Maitama', 'Jabi', 'Wuse II'] as const).map((area) => (
                    <a
                      key={area}
                      href="#explore"
                      onClick={() => onSelectArea(area)}
                      className="vp-btn-lift rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 whitespace-nowrap shrink-0 hover:border-emerald-800 hover:text-emerald-900"
                    >
                      {area}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <CalendarCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">7-day expiry</p>
                    <p className="text-xs text-neutral-600">Stale cards auto-expire</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UserCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">Named host</p>
                    <p className="text-xs text-neutral-600">Confirmed field contact</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">6-digit pass</p>
                    <p className="text-xs text-neutral-600">Timestamped check-in</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Photo Showcase with expo-out fade + frosted glass card bar */}
          <div
            style={riseDelay(14)}
            className="vp-rise flex flex-col lg:col-span-6"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_18px_44px_-26px_rgba(0,0,0,0.22)]">
              {/* Animated Property Photo Frame (no blur on the background photo) */}
              <div className="vp-hero-bg relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={activeCard.imageUrl}
                      alt={activeCard.imageAlt}
                      fallbackTitle={activeCard.title}
                      priority
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Measured contrast scrim for text legibility */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/88 via-neutral-950/30 to-transparent"
                  aria-hidden="true"
                />

                {/* Top frosted controls */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <p className="rounded-lg border border-white/15 bg-white/88 px-3 py-1.5 text-xs font-semibold text-neutral-900 backdrop-blur-md">
                    {activeCard.confirmedText} · {activeCard.area}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous featured viewing"
                      className="vp-btn-lift inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/92 text-neutral-900 backdrop-blur-md hover:bg-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next featured viewing"
                      className="vp-btn-lift inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/92 text-neutral-900 backdrop-blur-md hover:bg-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom overlaid property summary */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 text-white">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-stone-200">
                      Host: {activeCard.hostName} · {activeCard.hostRole} · {activeCard.agencyName}
                    </p>
                    <h2 className="mt-1 truncate font-display text-lg font-bold tracking-tight sm:text-xl">
                      {activeCard.title}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-stone-300">
                      {activeCard.landmark}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono text-base font-semibold tabular-nums sm:text-lg">
                      {activeCard.priceFormatted}
                    </p>
                    <p className="text-xs text-stone-300">{activeCard.pricePeriod}</p>
                  </div>
                </div>
              </div>

              {/* Frosted glass interactive switcher + slot bar */}
              <div className="flex flex-1 flex-col justify-between gap-4 bg-white/70 p-4 backdrop-blur-[18px] saturate-[1.15] sm:p-5">
                {/* Photo switcher row */}
                <div
                  className="grid grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Featured Abuja properties"
                >
                  {featuredCards.map((card, index) => {
                    const isSelected = index === activeIndex;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveIndex(index)}
                        className={`vp-btn-lift group relative overflow-hidden rounded-lg border text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${
                          isSelected
                            ? 'border-emerald-800 ring-1 ring-emerald-800'
                            : 'border-stone-200 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[16/9] w-full overflow-hidden bg-stone-100">
                          <ResilientImage
                            src={card.imageUrl}
                            alt={card.area}
                            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          />
                        </div>
                        <div className="bg-white px-2 py-1.5">
                          <p className="truncate text-[11px] font-semibold text-neutral-900">
                            {card.area}
                          </p>
                          <p className="truncate font-mono text-[10px] text-neutral-500 tabular-nums">
                            {card.priceFormatted}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Slots for the selected hero card */}
                <div className="border-t border-stone-200 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-neutral-800">
                      Next available slots · {activeCard.area}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Free WhatsApp confirmation
                    </p>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeCard.slots.map((slot, slotIdx) => (
                      <button
                        key={slot.id}
                        type="button"
                        style={riseDelay(16 + slotIdx)}
                        onClick={() => onBookSlot(activeCard, slot.id)}
                        className="vp-rise vp-btn-lift inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-neutral-900 whitespace-nowrap shrink-0 hover:border-emerald-900 hover:bg-emerald-900 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                      >
                        <span className="font-mono tabular-nums">{slot.label}</span>
                        <span className="opacity-70">· {slot.spotsLeft} left</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
