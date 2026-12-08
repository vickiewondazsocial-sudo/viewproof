import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CreateCardModal } from './components/CreateCardModal';
import { ExploreViewings } from './components/ExploreViewings';
import { Footer } from './components/Footer';
import { ForAgencies } from './components/ForAgencies';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { SafetyAndHelp } from './components/SafetyAndHelp';
import { ViewingCardModal } from './components/ViewingCardModal';
import { INITIAL_VIEWING_CARDS } from './data/viewings';
import { BookingPass, ViewingCard } from './types/viewproof';

const STORAGE_PASSES_KEY = 'viewproof_passes_v1';
const STORAGE_CARDS_KEY = 'viewproof_custom_cards_v1';

export default function App() {
  const [cards, setCards] = useState<ViewingCard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CARDS_KEY);
      if (saved) {
        const custom = JSON.parse(saved) as ViewingCard[];
        return [...custom, ...INITIAL_VIEWING_CARDS];
      }
    } catch {
      // Ignore storage parsing errors
    }
    return INITIAL_VIEWING_CARDS;
  });

  const [passes, setPasses] = useState<BookingPass[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PASSES_KEY);
      return saved ? (JSON.parse(saved) as BookingPass[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedArea, setSelectedArea] = useState<string>('All Abuja');
  const [activeModalCard, setActiveModalCard] = useState<ViewingCard | null>(null);
  const [preselectSlotId, setPreselectSlotId] = useState<string | undefined>(undefined);
  const [activePassInModal, setActivePassInModal] = useState<BookingPass | null>(null);
  const [createCardOpen, setCreateCardOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PASSES_KEY, JSON.stringify(passes));
    } catch {
      // Ignore storage errors
    }
  }, [passes]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleOpenCard = (card: ViewingCard, slotId?: string) => {
    setActivePassInModal(null);
    setActiveModalCard(card);
    setPreselectSlotId(slotId);
  };

  const handleBookPass = (
    card: ViewingCard,
    slotId: string,
    buyerName: string,
    buyerPhone: string
  ): BookingPass => {
    const slot = card.slots.find((s) => s.id === slotId) ?? card.slots[0];
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const newPass: BookingPass = {
      id: `VP-${Math.floor(1000 + Math.random() * 9000)}`,
      cardId: card.id,
      cardTitle: card.title,
      area: card.area,
      landmark: card.landmark,
      priceFormatted: card.priceFormatted,
      pricePeriod: card.pricePeriod,
      agencyName: card.agencyName,
      hostName: card.hostName,
      hostRole: card.hostRole,
      hostPhoneMasked: card.hostPhoneMasked,
      slotId: slot.id,
      slotLabel: slot.label,
      buyerName,
      buyerPhone,
      code,
      status: 'held',
      createdAt: new Date().toLocaleString(),
    };

    setPasses((prev) => [newPass, ...prev]);

    // Decrement available spot cleanly
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== card.id) return c;
        return {
          ...c,
          slots: c.slots.map((s) =>
            s.id === slot.id && s.spotsLeft > 1 ? { ...s, spotsLeft: s.spotsLeft - 1 } : s
          ),
        };
      })
    );

    showToast(`Slot held for 10 min · Pass ${newPass.id} created`);
    return newPass;
  };

  const handleUpdatePass = (updated: BookingPass) => {
    setPasses((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setActivePassInModal(updated);
    if (updated.status === 'confirmed') {
      showToast(`Viewing pass ${updated.id} confirmed`);
    } else if (updated.status === 'checked_in') {
      showToast(`Check-in recorded for ${updated.id}`);
    } else if (updated.status === 'cancelled') {
      showToast(`Booking ${updated.id} cancelled free`);
    } else if (updated.status === 'reported') {
      showToast(`Report ${updated.report?.reportId} queued for human review`);
    }
  };

  const handlePublishCard = (newCard: ViewingCard) => {
    setCards((prev) => {
      const next = [newCard, ...prev];
      const customOnly = next.filter((c) => c.id.startsWith('vp-custom-'));
      try {
        localStorage.setItem(STORAGE_CARDS_KEY, JSON.stringify(customOnly));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setSelectedArea('All Abuja');
    showToast(`Published "${newCard.title}" in ${newCard.area}`);
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  const activePasses = passes.filter((p) => p.status !== 'cancelled');

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-[100dvh] flex-col bg-stone-50 text-neutral-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-neutral-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar
          onOpenCreateCard={() => setCreateCardOpen(true)}
          activePassCount={activePasses.length}
          onOpenActivePasses={() => {
            if (activePasses[0]) {
              setActiveModalCard(null);
              setActivePassInModal(activePasses[0]);
            }
          }}
        />

        <main id="main-content" className="flex-1">
          <HeroSection
            cards={cards}
            onBookSlot={handleOpenCard}
            onSelectArea={(area) => setSelectedArea(area)}
          />

          <ExploreViewings
            cards={cards}
            selectedArea={selectedArea}
            onSelectArea={setSelectedArea}
            onOpenCard={handleOpenCard}
          />

          <HowItWorks onOpenCreateCard={() => setCreateCardOpen(true)} />

          <ForAgencies onOpenCreateCard={() => setCreateCardOpen(true)} />

          <SafetyAndHelp />
        </main>

        <Footer />

        {/* Interactive Viewing Card / Pass Modal */}
        <ViewingCardModal
          card={activeModalCard}
          preselectSlotId={preselectSlotId}
          existingPass={activePassInModal}
          onClose={() => {
            setActiveModalCard(null);
            setActivePassInModal(null);
          }}
          onBookPass={handleBookPass}
          onUpdatePass={handleUpdatePass}
        />

        {/* Interactive Agency Card Builder */}
        <CreateCardModal
          open={createCardOpen}
          onClose={() => setCreateCardOpen(false)}
          onPublishCard={handlePublishCard}
        />

        {/* Quiet feedback toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-50 rounded-lg border border-stone-700 bg-neutral-950 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
