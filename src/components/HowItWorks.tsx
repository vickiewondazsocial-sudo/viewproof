import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Lock, Smartphone, WifiOff } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/viewings';
import { ResilientImage } from './ResilientImage';

interface HowItWorksProps {
  onOpenCreateCard: () => void;
}

const BUYER_STEPS = [
  {
    num: '01.',
    title: 'Pick a fresh viewing card',
    body: 'Open any shared viewing card. See the exact timestamp the agency last confirmed it, who will meet you, and the slots still open.',
  },
  {
    num: '02.',
    title: 'Book free on WhatsApp',
    body: 'Choose a time, share your name and WhatsApp number, and receive a viewing pass link plus a six-digit code. No account, no viewing fee.',
  },
  {
    num: '03.',
    title: 'Meet the named host',
    body: 'A WhatsApp reminder arrives before your slot. The field host meets you at the landmark and matches your check-in state.',
  },
  {
    num: '04.',
    title: 'Keep the timestamped record',
    body: 'Check in with your six-digit code and keep a permanent receipt of what happened — or report a mismatch directly from your pass.',
  },
];

const AGENCY_STEPS = [
  {
    num: '01.',
    title: 'Publish a structured card',
    body: 'Add the Abuja landmark, confirmed rent, named host, and real future slots. Drafts cannot publish without an active window.',
  },
  {
    num: '02.',
    title: 'Keep freshness alive',
    body: 'Cards stay active for 7 days from your last confirmation. At 24 hours left they flip to Expiring; one tap renews bookings immediately.',
  },
  {
    num: '03.',
    title: 'Assign hosts cleanly',
    body: 'Field hosts see only their own assigned viewings, buyer first name, and a masked phone number. Buyer six-digit codes never leak early.',
  },
  {
    num: '04.',
    title: 'Build measurable trust',
    body: 'Any mid-flight price or host edit alerts booked buyers automatically. Mismatch reports include evidence and a clear response timeline.',
  },
];

export function HowItWorks({ onOpenCreateCard }: HowItWorksProps) {
  const [role, setRole] = useState<'buyers' | 'agencies'>('buyers');
  const [simulatedSignalOnline, setSimulatedSignalOnline] = useState(true);
  const [codeInput, setCodeInput] = useState('482910');
  const [checkInState, setCheckInState] = useState<'idle' | 'verified' | 'queued' | 'mismatch'>('idle');

  const steps = role === 'buyers' ? BUYER_STEPS : AGENCY_STEPS;

  const handleTestCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeInput.trim() === '482910') {
      setCheckInState(simulatedSignalOnline ? 'verified' : 'queued');
    } else {
      setCheckInState('mismatch');
    }
  };

  return (
    <section
      id="how-it-works"
      className="border-y border-stone-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-900">How it works</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl text-balance">
              An appointment you can actually rely on
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Portals still bring the lead; WhatsApp stays how people talk. ViewProof governs everything after the enquiry.
            </p>
          </div>

          {/* Segmented Role Switcher */}
          <div
            className="inline-flex rounded-lg bg-stone-100 p-1 self-start"
            role="group"
            aria-label="Choose workflow perspective"
          >
            <button
              type="button"
              onClick={() => setRole('buyers')}
              className={`min-h-[40px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                role === 'buyers'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              For buyers
            </button>
            <button
              type="button"
              onClick={() => setRole('agencies')}
              className={`min-h-[40px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                role === 'agencies'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              For agencies & hosts
            </button>
          </div>
        </div>

        {/* Main 2-column Editorial Split */}
        <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photography Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={
                      role === 'buyers'
                        ? PHOTO_ASSETS.viewingHandover
                        : PHOTO_ASSETS.hostInspection
                    }
                    alt={
                      role === 'buyers'
                        ? 'Nigerian property host confirming a viewing pass with a buyer in an Abuja apartment foyer'
                        : 'Abuja field host holding a digital viewing schedule outside a gated residential estate'
                    }
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="bg-stone-50 px-4 py-3 text-xs text-neutral-600">
                  {role === 'buyers'
                    ? 'Buyer & host check-in · 6-digit pass code verified in person'
                    : 'Field host view · Masked buyer contact until check-in'}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Check-In & Offline Queue Demo */}
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-neutral-900">
                  Try the 6-digit check-in record
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSimulatedSignalOnline((prev) => !prev);
                    setCheckInState('idle');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:bg-stone-100 cursor-pointer"
                >
                  {simulatedSignalOnline ? (
                    <>
                      <Smartphone className="h-3 w-3 text-emerald-800" aria-hidden="true" />
                      <span>Signal: Online</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="h-3 w-3 text-amber-800" aria-hidden="true" />
                      <span>Signal: Offline</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Sample buyer pass code: <span className="font-mono font-semibold text-neutral-900">482910</span>. Toggle offline mode to see how check-ins queue cleanly inside estates with weak signal.
              </p>

              <form onSubmit={handleTestCheckIn} className="mt-3 flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    setCheckInState('idle');
                  }}
                  aria-label="Enter six-digit pass code"
                  className="min-h-[40px] w-full rounded-lg border border-stone-300 bg-white px-3 font-mono text-sm tracking-widest text-neutral-900 focus:border-emerald-800 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[40px] rounded-lg bg-neutral-950 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  Verify code
                </button>
              </form>

              {checkInState !== 'idle' && (
                <div className="mt-3 text-xs">
                  {checkInState === 'verified' && (
                    <p className="flex items-center gap-1.5 font-medium text-emerald-900">
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Checked in · Signed receipt saved at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} WAT</span>
                    </p>
                  )}
                  {checkInState === 'queued' && (
                    <p className="flex items-center gap-1.5 font-medium text-amber-800">
                      <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Queued locally with signed timestamp — auto-syncs when signal returns</span>
                    </p>
                  )}
                  {checkInState === 'mismatch' && (
                    <p className="font-medium text-red-700">
                      Code does not match 482910 — flagged for manual review rather than silently accepted.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Steps List Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-stone-200 border-t border-stone-200"
              >
                {steps.map((step) => (
                  <div key={step.num} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-emerald-900 tabular-nums">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-neutral-950">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-6">
              {role === 'buyers' ? (
                <a
                  href="#explore"
                  className="inline-flex min-h-[42px] items-center rounded-lg bg-emerald-900 px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 transition-colors"
                >
                  Explore current viewings
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenCreateCard}
                  className="inline-flex min-h-[42px] items-center rounded-lg bg-emerald-900 px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  Create your first viewing card
                </button>
              )}
              <a
                href="#safety"
                className="text-sm font-semibold text-neutral-700 underline decoration-stone-300 underline-offset-4 hover:text-neutral-950 hover:decoration-neutral-950"
              >
                Read what we verify — and what we do not
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
