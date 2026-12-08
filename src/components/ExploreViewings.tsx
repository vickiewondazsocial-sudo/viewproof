import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { ViewingCard } from '../types/viewproof';
import { ResilientImage } from './ResilientImage';

interface ExploreViewingsProps {
  cards: ViewingCard[];
  selectedArea: string;
  onSelectArea: (area: string) => void;
  onOpenCard: (card: ViewingCard, preselectSlotId?: string) => void;
}

const AREAS = ['All Abuja', 'Maitama', 'Gwarinpa', 'Wuse II', 'Jabi'] as const;

type SortMode = 'recent' | 'next_slot' | 'price_asc';

export function ExploreViewings({
  cards,
  selectedArea,
  onSelectArea,
  onOpenCard,
}: ExploreViewingsProps) {
  const [sortBy, setSortBy] = useState<SortMode>('recent');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = cards.filter((card) => {
      const areaMatch =
        selectedArea === 'All Abuja' || card.area.toLowerCase() === selectedArea.toLowerCase();
      if (!areaMatch) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.area.toLowerCase().includes(q) ||
        card.landmark.toLowerCase().includes(q) ||
        card.hostName.toLowerCase().includes(q) ||
        card.agencyName.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'recent') {
        return a.confirmedHoursAgo - b.confirmedHoursAgo;
      }
      if (sortBy === 'next_slot') {
        const aMin = a.slots[0]?.sortTimestamp ?? 99;
        const bMin = b.slots[0]?.sortTimestamp ?? 99;
        return aMin - bMin;
      }
      return a.priceNaira - b.priceNaira;
    });
  }, [cards, selectedArea, searchQuery, sortBy]);

  return (
    <section id="explore" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-900">Explore cards</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl text-balance">
            Current viewings in Abuja
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Every card here was confirmed by its agency recently. Cards expire 7 days after confirmation unless renewed, so an old listing never wastes your trip.
          </p>
        </div>
        <p className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
          Showing {filteredCards.length} of {cards.length} active cards
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-3 border-b border-stone-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Interactive segmented area filter buttons */}
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1"
          role="group"
          aria-label="Filter viewings by Abuja neighborhood"
        >
          {AREAS.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => onSelectArea(area)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${
                  active
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        {/* Search + Sort controls */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search street, host, or agency..."
              aria-label="Search viewings"
              className="min-h-[40px] w-full rounded-lg border border-stone-300 bg-white pr-3 pl-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-800 focus:outline-none sm:w-64"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Sort viewings"
            className="min-h-[40px] rounded-lg border border-stone-300 bg-white px-3 text-sm font-medium text-neutral-800 focus:border-emerald-800 focus:outline-none cursor-pointer"
          >
            <option value="recent">Sort: Most recently confirmed</option>
            <option value="next_slot">Sort: Next available slot</option>
            <option value="price_asc">Sort: Price (low to high)</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
          <p className="font-display text-lg font-semibold text-neutral-900">
            No active viewing cards match this filter
          </p>
          <p className="mt-1 text-sm text-neutral-600">
            Try clearing your search or switching back to All Abuja.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectArea('All Abuja');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-stone-50 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredCards.map((card, idx) => {
            const nextSlot = card.slots[0];
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-colors duration-150 hover:border-stone-300"
              >
                {/* 4:3 Architectural Photo */}
                <button
                  type="button"
                  onClick={() => onOpenCard(card)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <ResilientImage
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    fallbackTitle={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 text-white">
                    <span className="text-xs font-medium text-stone-100">
                      {card.area} · {card.agencyName}
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums">
                      {card.priceFormatted}
                      <span className="text-xs font-normal text-stone-200">{card.pricePeriod}</span>
                    </span>
                  </div>
                </button>

                {/* Clean Card Body — Zero static pills */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Unboxed status metadata line */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                      <span className={card.isExpiringSoon ? 'text-amber-800 font-semibold' : 'text-emerald-900 font-semibold'}>
                        {card.isExpiringSoon ? `Expiring in ${card.expiresInDays}d` : card.confirmedText}
                      </span>
                      <span className="text-stone-400" aria-hidden="true">·</span>
                      <span className="text-neutral-600">{card.hostRole}</span>
                      {card.whatsappConfirmed && (
                        <>
                          <span className="text-stone-400" aria-hidden="true">·</span>
                          <span className="text-neutral-600">WhatsApp confirmation</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
                      <button
                        type="button"
                        onClick={() => onOpenCard(card)}
                        className="text-left hover:text-emerald-900 transition-colors cursor-pointer"
                      >
                        {card.title}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm text-neutral-600">
                      {card.landmark}
                    </p>
                  </div>

                  {/* Clean hairline footer inside card */}
                  <div className="mt-5 flex flex-col gap-4 border-t border-stone-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-neutral-600">
                      <p>
                        Host: <span className="font-semibold text-neutral-900">{card.hostName}</span>
                      </p>
                      {nextSlot && (
                        <p className="mt-0.5 font-mono tabular-nums text-neutral-700">
                          Next: {nextSlot.label} · {nextSlot.spotsLeft} left
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenCard(card)}
                      className="vp-btn-lift group/btn inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                    >
                      <span>View card & book</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
