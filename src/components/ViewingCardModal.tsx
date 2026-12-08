import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Check,
  Clock,
  Copy,
  History,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { REPORT_CATEGORIES } from '../data/viewings';
import { BookingPass, ReportCategory, ViewingCard } from '../types/viewproof';
import { ResilientImage } from './ResilientImage';

interface ViewingCardModalProps {
  card: ViewingCard | null;
  preselectSlotId?: string;
  existingPass?: BookingPass | null;
  onClose: () => void;
  onBookPass: (
    card: ViewingCard,
    slotId: string,
    buyerName: string,
    buyerPhone: string
  ) => BookingPass;
  onUpdatePass: (pass: BookingPass) => void;
}

export function ViewingCardModal({
  card,
  preselectSlotId,
  existingPass,
  onClose,
  onBookPass,
  onUpdatePass,
}: ViewingCardModalProps) {
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [activeTab, setActiveTab] = useState<'book' | 'audit'>('book');
  const [activePass, setActivePass] = useState<BookingPass | null>(existingPass ?? null);
  const [hostCodeInput, setHostCodeInput] = useState('');
  const [hostVerifyError, setHostVerifyError] = useState('');
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportCategory, setReportCategory] = useState<ReportCategory>('Place unavailable');
  const [reportNotes, setReportNotes] = useState('');
  const [copiedPass, setCopiedPass] = useState(false);

  useEffect(() => {
    if (existingPass) {
      setActivePass(existingPass);
    } else if (card) {
      setActivePass(null);
      setSelectedSlotId(preselectSlotId || card.slots[0]?.id || '');
      setActiveTab('book');
      setShowReportForm(false);
      setFormError('');
      setHostVerifyError('');
      setHostCodeInput('');
    }
  }, [card, preselectSlotId, existingPass]);

  if (!card && !activePass) return null;

  const displayTitle = activePass?.cardTitle ?? card!.title;
  const displayArea = activePass?.area ?? card!.area;
  const displayLandmark = activePass?.landmark ?? card!.landmark;
  const displayPrice = activePass?.priceFormatted ?? card!.priceFormatted;
  const displayPeriod = activePass?.pricePeriod ?? card!.pricePeriod;
  const displayHost = activePass?.hostName ?? card!.hostName;
  const displayAgency = activePass?.agencyName ?? card!.agencyName;

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!card) return;
    if (!selectedSlotId) {
      setFormError('Choose an available viewing time.');
      return;
    }
    if (buyerName.trim().length < 2) {
      setFormError('Enter your name so the host knows who to greet.');
      return;
    }
    const cleanPhone = buyerPhone.replace(/\s+/g, '');
    if (cleanPhone.length < 10) {
      setFormError('Enter a valid Nigerian WhatsApp number (e.g. 0803 123 4567).');
      return;
    }
    setFormError('');
    const newPass = onBookPass(card, selectedSlotId, buyerName.trim(), buyerPhone.trim());
    setActivePass(newPass);
  };

  const handleConfirmWhatsapp = () => {
    if (!activePass) return;
    const updated: BookingPass = { ...activePass, status: 'confirmed' };
    setActivePass(updated);
    onUpdatePass(updated);
  };

  const handleVerifyHostCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePass) return;
    if (hostCodeInput.trim() !== activePass.code) {
      setHostVerifyError(`Code does not match pass ${activePass.code}.`);
      return;
    }
    setHostVerifyError('');
    const updated: BookingPass = {
      ...activePass,
      status: 'checked_in',
      checkedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' WAT',
    };
    setActivePass(updated);
    onUpdatePass(updated);
  };

  const handleCancelBooking = () => {
    if (!activePass) return;
    const updated: BookingPass = { ...activePass, status: 'cancelled' };
    setActivePass(updated);
    onUpdatePass(updated);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePass) return;
    const updated: BookingPass = {
      ...activePass,
      status: 'reported',
      report: {
        reportId: `REP-${Math.floor(100000 + Math.random() * 900000)}`,
        category: reportCategory,
        notes: reportNotes.trim() || 'Reported directly from viewing pass.',
        submittedAt: new Date().toLocaleString(),
      },
    };
    setActivePass(updated);
    onUpdatePass(updated);
    setShowReportForm(false);
  };

  const handleCopyPass = () => {
    if (!activePass) return;
    navigator.clipboard?.writeText(
      `ViewProof Pass ${activePass.id} · Code ${activePass.code} · ${activePass.cardTitle} (${activePass.slotLabel})`
    );
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={displayTitle}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-white shadow-xl"
        >
          {/* Sticky modal header */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-stone-200 bg-white/95 px-5 py-4 backdrop-blur-xs sm:px-6">
            <div className="min-w-0">
              <p className="text-xs font-medium text-emerald-900">
                {activePass ? `Viewing pass · ${activePass.id}` : `${displayArea} · ${displayAgency}`}
              </p>
              <h3 className="truncate font-display text-base font-bold text-neutral-950 sm:text-lg">
                {displayTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewing card"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200 text-neutral-600 hover:bg-stone-100 hover:text-neutral-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Modal content */}
          <div className="p-5 sm:p-6">
            {/* Property Hero Image when card is present */}
            {card && !activePass && (
              <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-stone-100">
                <ResilientImage
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between text-white">
                  <div className="text-xs text-stone-200">
                    {card.confirmedText} · Expires in {card.expiresInDays}d
                  </div>
                  <div className="font-mono text-lg font-semibold tabular-nums">
                    {displayPrice}
                    <span className="text-xs font-normal text-stone-300">{displayPeriod}</span>
                  </div>
                </div>
              </div>
            )}

            {/* If user has generated a Viewing Pass */}
            {activePass ? (
              <div className="space-y-6">
                {/* Pass Status Banner */}
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-neutral-500">
                        Pass status
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-neutral-950">
                        {activePass.status === 'held' && 'Slot held for 10 minutes — confirm on WhatsApp'}
                        {activePass.status === 'confirmed' && 'Confirmed viewing pass'}
                        {activePass.status === 'checked_in' && `Checked in at ${activePass.checkedInAt}`}
                        {activePass.status === 'cancelled' && 'Cancelled free — slot reopened'}
                        {activePass.status === 'reported' && `Report ${activePass.report?.reportId} submitted`}
                      </p>
                      <p className="mt-1 text-sm text-neutral-600">
                        {activePass.slotLabel} · {displayLandmark}
                      </p>
                    </div>

                    {activePass.status !== 'cancelled' && (
                      <div className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-center">
                        <p className="text-[11px] font-medium text-neutral-500">
                          6-digit check-in code
                        </p>
                        <p className="mt-0.5 font-mono text-2xl font-bold tracking-widest text-emerald-900 tabular-nums">
                          {activePass.code}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action based on status */}
                  {activePass.status === 'held' && (
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-4">
                      <button
                        type="button"
                        onClick={handleConfirmWhatsapp}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Confirm WhatsApp message received</span>
                      </button>
                      <span className="text-xs text-neutral-500">
                        Sent to {activePass.buyerPhone}
                      </span>
                    </div>
                  )}

                  {activePass.status === 'confirmed' && (
                    <form
                      onSubmit={handleVerifyHostCheckIn}
                      className="mt-5 border-t border-stone-200 pt-4"
                    >
                      <p className="text-xs font-semibold text-neutral-800">
                        At the property? Enter your 6-digit code to record check-in with {displayHost}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <input
                          type="text"
                          maxLength={6}
                          value={hostCodeInput}
                          onChange={(e) => setHostCodeInput(e.target.value)}
                          placeholder={activePass.code}
                          aria-label="Enter 6-digit code to check in"
                          className="min-h-[40px] w-40 rounded-lg border border-stone-300 bg-white px-3 font-mono text-sm tracking-widest text-neutral-900 focus:border-emerald-800 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="min-h-[40px] rounded-lg bg-neutral-950 px-4 text-xs font-semibold text-white hover:bg-emerald-900 transition-colors cursor-pointer"
                        >
                          Record check-in
                        </button>
                      </div>
                      {hostVerifyError && (
                        <p className="mt-2 text-xs font-medium text-red-700">{hostVerifyError}</p>
                      )}
                    </form>
                  )}

                  {activePass.status === 'checked_in' && (
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-900">
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Attendance recorded with {displayHost} ({displayAgency}). This receipt stays on your pass.
                      </span>
                    </div>
                  )}

                  {activePass.status === 'reported' && activePass.report && (
                    <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                      <p className="font-bold">
                        {activePass.report.reportId} · {activePass.report.category}
                      </p>
                      <p className="mt-1">{activePass.report.notes}</p>
                      <p className="mt-1.5 text-amber-800">
                        A human reviewer checks your report against the confirmed card snapshot. Target response within 24 hours for safety reports.
                      </p>
                    </div>
                  )}
                </div>

                {/* Host & Agency Details */}
                <div className="grid gap-4 rounded-xl border border-stone-200 p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-neutral-500">Named host</p>
                    <p className="mt-0.5 text-sm font-bold text-neutral-950">{displayHost}</p>
                    <p className="text-xs text-neutral-600">
                      {activePass.hostRole} · {activePass.hostPhoneMasked}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500">Booked visitor</p>
                    <p className="mt-0.5 text-sm font-bold text-neutral-950">{activePass.buyerName}</p>
                    <p className="text-xs text-neutral-600">{activePass.buyerPhone}</p>
                  </div>
                </div>

                {/* Pass Utilities: Copy, Cancel, Report */}
                {activePass.status !== 'cancelled' && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopyPass}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 text-xs font-semibold text-neutral-800 hover:bg-stone-50 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copiedPass ? 'Copied pass' : 'Copy pass link'}</span>
                      </button>

                      {activePass.status !== 'reported' && (
                        <button
                          type="button"
                          onClick={() => setShowReportForm((prev) => !prev)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 text-xs font-semibold text-neutral-800 hover:bg-stone-50 cursor-pointer"
                        >
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          <span>Report mismatch</span>
                        </button>
                      )}
                    </div>

                    {activePass.status !== 'checked_in' && activePass.status !== 'reported' && (
                      <button
                        type="button"
                        onClick={handleCancelBooking}
                        className="min-h-[40px] rounded-lg px-3 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        Cancel viewing free
                      </button>
                    )}
                  </div>
                )}

                {/* Report Form */}
                {showReportForm && (
                  <form
                    onSubmit={handleReportSubmit}
                    className="space-y-4 rounded-xl border border-stone-300 bg-stone-50 p-4"
                  >
                    <div>
                      <label htmlFor="report-cat" className="block text-xs font-bold text-neutral-900">
                        What happened at the viewing?
                      </label>
                      <select
                        id="report-cat"
                        value={reportCategory}
                        onChange={(e) => setReportCategory(e.target.value as ReportCategory)}
                        className="mt-1.5 min-h-[40px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-neutral-900"
                      >
                        {REPORT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="report-notes" className="block text-xs font-bold text-neutral-900">
                        Details for the human reviewer (private, never published)
                      </label>
                      <textarea
                        id="report-notes"
                        rows={3}
                        value={reportNotes}
                        onChange={(e) => setReportNotes(e.target.value)}
                        placeholder="Describe how reality differed from the confirmed card..."
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white p-3 text-sm text-neutral-900"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowReportForm(false)}
                        className="min-h-[38px] rounded-lg border border-stone-300 bg-white px-3 text-xs font-semibold text-neutral-700 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="min-h-[38px] rounded-lg bg-neutral-950 px-4 text-xs font-semibold text-white hover:bg-emerald-900 cursor-pointer"
                      >
                        Submit private report
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              card && (
                <div>
                  {/* Tabs: Book vs Audit Trail */}
                  <div className="mb-5 flex items-center gap-1 rounded-lg bg-stone-100 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('book')}
                      className={`min-h-[38px] flex-1 rounded-md px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        activeTab === 'book'
                          ? 'bg-white text-neutral-950 shadow-xs'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Book free viewing
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('audit')}
                      className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        activeTab === 'audit'
                          ? 'bg-white text-neutral-950 shadow-xs'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      <History className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Audit trail ({card.auditTrail.length})</span>
                    </button>
                  </div>

                  {activeTab === 'book' ? (
                    <div className="space-y-6">
                      {/* Landmark + Named Host + Highlights */}
                      <div className="grid gap-4 rounded-xl border border-stone-200 bg-stone-50 p-4 sm:grid-cols-2">
                        <div className="flex items-start gap-2.5">
                          <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                          <div>
                            <p className="text-xs text-neutral-500">Assigned host</p>
                            <p className="text-sm font-bold text-neutral-950">{card.hostName}</p>
                            <p className="text-xs text-neutral-600">
                              {card.hostRole} · {card.hostPhoneMasked}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                          <div>
                            <p className="text-xs text-neutral-500">Landmark</p>
                            <p className="text-sm font-medium text-neutral-900">{card.landmark}</p>
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-sm text-neutral-700">
                        {card.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-800" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Booking Form */}
                      <form onSubmit={handleCreateBooking} className="space-y-4 border-t border-stone-200 pt-5">
                        <div>
                          <p className="text-xs font-bold text-neutral-900">
                            1. Select a viewing slot
                          </p>
                          <div className="mt-2 grid gap-2 sm:grid-cols-3">
                            {card.slots.map((slot) => {
                              const selected = slot.id === selectedSlotId;
                              return (
                                <button
                                  key={slot.id}
                                  type="button"
                                  onClick={() => setSelectedSlotId(slot.id)}
                                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                                    selected
                                      ? 'border-emerald-900 bg-emerald-900 text-white'
                                      : 'border-stone-300 bg-white text-neutral-900 hover:border-emerald-800'
                                  }`}
                                >
                                  <p className="font-mono text-xs font-semibold tabular-nums">
                                    {slot.dayLabel}
                                  </p>
                                  <p className="mt-0.5 font-mono text-xs opacity-85 tabular-nums">
                                    {slot.timeLabel} · {slot.spotsLeft} left
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="buyer-name" className="block text-xs font-bold text-neutral-900">
                              2. Your name
                            </label>
                            <input
                              id="buyer-name"
                              type="text"
                              required
                              value={buyerName}
                              onChange={(e) => setBuyerName(e.target.value)}
                              placeholder="e.g. Chidi Okonkwo"
                              className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="buyer-wa" className="block text-xs font-bold text-neutral-900">
                              3. WhatsApp number
                            </label>
                            <input
                              id="buyer-wa"
                              type="tel"
                              required
                              value={buyerPhone}
                              onChange={(e) => setBuyerPhone(e.target.value)}
                              placeholder="e.g. +234 803 123 4567"
                              className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
                            />
                          </div>
                        </div>

                        {formError && (
                          <p className="text-xs font-medium text-red-700">{formError}</p>
                        )}

                        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                          <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                            <span>Free booking · Number stays private from public cards</span>
                          </p>
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 transition-colors cursor-pointer"
                          >
                            Hold slot & get pass
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-xs leading-relaxed text-neutral-600">
                        Every confirmation, host assignment, and spot adjustment on this card is recorded below. ViewProof does not verify title or ownership.
                      </p>
                      <ol className="divide-y divide-stone-200 border-y border-stone-200">
                        {card.auditTrail.map((evt) => (
                          <li key={evt.id} className="py-3.5">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-neutral-900">{evt.actor}</span>
                              <span className="font-mono text-neutral-500 tabular-nums">
                                {evt.timestamp}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-neutral-700">{evt.summary}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
