import { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/viewings';
import { AbujaArea, ViewingCard } from '../types/viewproof';

interface CreateCardModalProps {
  open: boolean;
  onClose: () => void;
  onPublishCard: (newCard: ViewingCard) => void;
}

const AREA_IMAGES: Record<AbujaArea, string> = {
  Gwarinpa: PHOTO_ASSETS.gwarinpaDuplex,
  Maitama: PHOTO_ASSETS.maitamaApartment,
  Jabi: PHOTO_ASSETS.jabiWaterfront,
  'Wuse II': PHOTO_ASSETS.wuseShortlet,
  Asokoro: PHOTO_ASSETS.maitamaApartment,
  Katampe: PHOTO_ASSETS.gwarinpaDuplex,
};

export function CreateCardModal({ open, onClose, onPublishCard }: CreateCardModalProps) {
  const [title, setTitle] = useState('');
  const [area, setArea] = useState<AbujaArea>('Maitama');
  const [landmark, setLandmark] = useState('');
  const [priceNaira, setPriceNaira] = useState('5500000');
  const [pricePeriod, setPricePeriod] = useState<'/yr' | '/night'>('/yr');
  const [agencyName, setAgencyName] = useState('');
  const [hostName, setHostName] = useState('');
  const [slotOne, setSlotOne] = useState('Thu, 10 Dec · 11:00');
  const [slotTwo, setSlotTwo] = useState('Sat, 12 Dec · 15:00');
  const [confirmedHonest, setConfirmedHonest] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(priceNaira.replace(/[^0-9]/g, ''));
    if (!title.trim() || !landmark.trim() || !agencyName.trim() || !hostName.trim()) {
      setError('Complete all property, landmark, agency, and host fields.');
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setError('Enter a valid asking price in Naira.');
      return;
    }
    if (!confirmedHonest) {
      setError('Confirm availability and host assignment before publishing.');
      return;
    }

    const formatted = `₦${numericPrice.toLocaleString('en-NG')}`;
    const newCard: ViewingCard = {
      id: `vp-custom-${Date.now()}`,
      title: title.trim(),
      area,
      landmark: landmark.trim(),
      priceNaira: numericPrice,
      priceFormatted: formatted,
      pricePeriod,
      confirmedText: 'Confirmed just now',
      confirmedHoursAgo: 0,
      expiresInDays: 7,
      whatsappConfirmed: true,
      hostName: hostName.trim(),
      hostRole: 'Field host',
      hostPhoneMasked: '+234 805 ··· 2901',
      agencyName: agencyName.trim(),
      imageUrl: AREA_IMAGES[area],
      imageAlt: `${title.trim()} in ${area}, Abuja`,
      highlights: [
        `Published and availability-confirmed by ${agencyName.trim()}`,
        `Named host ${hostName.trim()} assigned for all listed slots`,
        '7-day freshness clock active; auto-expires unless renewed',
      ],
      slots: [
        {
          id: `slot-${Date.now()}-1`,
          label: slotOne.trim() || 'Thu, 10 Dec · 11:00',
          dayLabel: (slotOne.split('·')[0] || 'Thu, 10 Dec').trim(),
          timeLabel: (slotOne.split('·')[1] || '11:00').trim(),
          spotsLeft: 3,
          sortTimestamp: 1,
        },
        {
          id: `slot-${Date.now()}-2`,
          label: slotTwo.trim() || 'Sat, 12 Dec · 15:00',
          dayLabel: (slotTwo.split('·')[0] || 'Sat, 12 Dec').trim(),
          timeLabel: (slotTwo.split('·')[1] || '15:00').trim(),
          spotsLeft: 2,
          sortTimestamp: 2,
        },
      ],
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          timestamp: 'Just now',
          actor: agencyName.trim(),
          summary: `Published 7-day viewing card at ${formatted}${pricePeriod} with ${hostName.trim()} assigned.`,
        },
      ],
    };

    onPublishCard(newCard);
    setTitle('');
    setLandmark('');
    setAgencyName('');
    setHostName('');
    setConfirmedHonest(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Create a viewing card"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-white shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
          <div>
            <p className="text-xs font-medium text-emerald-900">Agency card builder</p>
            <h3 className="font-display text-lg font-bold text-neutral-950">
              Create a 7-day Abuja viewing card
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close card builder"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-neutral-600 hover:bg-stone-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label htmlFor="card-title" className="block text-xs font-bold text-neutral-900">
              Property headline
            </label>
            <input
              id="card-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3 bedroom terrace with solar inverter"
              className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="card-area" className="block text-xs font-bold text-neutral-900">
                Abuja district
              </label>
              <select
                id="card-area"
                value={area}
                onChange={(e) => setArea(e.target.value as AbujaArea)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-neutral-900"
              >
                <option value="Maitama">Maitama</option>
                <option value="Gwarinpa">Gwarinpa</option>
                <option value="Wuse II">Wuse II</option>
                <option value="Jabi">Jabi</option>
                <option value="Asokoro">Asokoro</option>
                <option value="Katampe">Katampe</option>
              </select>
            </div>

            <div>
              <label htmlFor="card-price" className="block text-xs font-bold text-neutral-900">
                Asking price (NGN)
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="card-price"
                  type="text"
                  required
                  value={priceNaira}
                  onChange={(e) => setPriceNaira(e.target.value)}
                  className="min-h-[42px] w-full rounded-lg border border-stone-300 px-3 font-mono text-sm text-neutral-900"
                />
                <select
                  value={pricePeriod}
                  onChange={(e) => setPricePeriod(e.target.value as '/yr' | '/night')}
                  aria-label="Billing period"
                  className="min-h-[42px] rounded-lg border border-stone-300 bg-white px-2.5 text-sm text-neutral-900"
                >
                  <option value="/yr">/yr</option>
                  <option value="/night">/night</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="card-landmark" className="block text-xs font-bold text-neutral-900">
              Street landmark for meeting
            </label>
            <input
              id="card-landmark"
              type="text"
              required
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Off Nile Street, 4 min from Maitama Amusement Park"
              className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="card-agency" className="block text-xs font-bold text-neutral-900">
                Agency name
              </label>
              <input
                id="card-agency"
                type="text"
                required
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                placeholder="e.g. Ashfield Realty"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900"
              />
            </div>
            <div>
              <label htmlFor="card-host" className="block text-xs font-bold text-neutral-900">
                Named field host
              </label>
              <input
                id="card-host"
                type="text"
                required
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                placeholder="e.g. Chinedu Eze"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="slot-1" className="block text-xs font-bold text-neutral-900">
                Slot 1 (Day · Time)
              </label>
              <input
                id="slot-1"
                type="text"
                value={slotOne}
                onChange={(e) => setSlotOne(e.target.value)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 font-mono text-sm text-neutral-900"
              />
            </div>
            <div>
              <label htmlFor="slot-2" className="block text-xs font-bold text-neutral-900">
                Slot 2 (Day · Time)
              </label>
              <input
                id="slot-2"
                type="text"
                value={slotTwo}
                onChange={(e) => setSlotTwo(e.target.value)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 font-mono text-sm text-neutral-900"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs leading-relaxed text-neutral-700 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmedHonest}
              onChange={(e) => setConfirmedHonest(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-emerald-900"
            />
            <span>
              I confirm this property is currently available to inspect at the stated price, and the named host will meet buyers at the listed times for the next 7 days.
            </span>
          </label>

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-stone-300 px-4 text-sm font-semibold text-neutral-700 hover:bg-stone-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              Publish live card
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
