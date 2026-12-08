import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { AGENCY_PLANS } from '../data/viewings';
import { AgencyPlan } from '../types/viewproof';

interface ForAgenciesProps {
  onOpenCreateCard: () => void;
}

const CAPABILITIES = [
  {
    num: '01.',
    title: 'Unlimited viewing cards & real slots',
    detail: 'Publish structured Abuja inspection schedules with street landmarks and spot caps.',
  },
  {
    num: '02.',
    title: 'Named hosts & WhatsApp alerts',
    detail: 'Assign field hosts per card; buyers get automatic WhatsApp holds and reminders.',
  },
  {
    num: '03.',
    title: '7-day freshness & mid-flight edits',
    detail: 'Auto-expiry protects buyer trust; price or host edits notify booked visitors instantly.',
  },
  {
    num: '04.',
    title: 'Attendance & mismatch audit trail',
    detail: 'Six-digit buyer check-in codes and structured evidence logs for every dispute.',
  },
];

const BOUNDARIES = [
  'Title or ownership verification',
  'Payments, rent collection, or escrow',
  'A national property search portal',
  'Ratings or scoring of buyers',
];

export function ForAgencies({ onOpenCreateCard }: ForAgenciesProps) {
  const [selectedPlan, setSelectedPlan] = useState<AgencyPlan | null>(null);
  const [agencyEmail, setAgencyEmail] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [submittedPlan, setSubmittedPlan] = useState<string | null>(null);

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !agencyName.trim() || !agencyEmail.trim()) return;
    setSubmittedPlan(selectedPlan.name);
  };

  return (
    <section id="for-agencies" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left narrative + capability grid */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-emerald-900">For agencies</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl text-balance">
            Turn enquiries into attended, recorded viewings
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Your leads already arrive from portals and WhatsApp. ViewProof keeps the appointment itself measurable: a fresh card, a named host, a confirmed slot, and a record of who showed up.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-xl border border-stone-200 bg-white p-5"
              >
                <span className="font-mono text-xs font-semibold text-emerald-900">
                  {cap.num}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-neutral-950">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCreateCard}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              Create your first card
            </button>
            <a
              href="#how-it-works"
              className="text-sm font-semibold text-neutral-700 hover:text-neutral-950"
            >
              See the workflow
            </a>
          </div>
        </div>

        {/* Right: Honest boundary card */}
        <div className="rounded-xl border border-stone-200 bg-stone-100/70 p-6 sm:p-7 lg:col-span-5">
          <h3 className="font-display text-lg font-bold text-neutral-950">
            What ViewProof is not
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            We stay explicit about the boundary so your serious buyers trust the record you send them.
          </p>

          <ul className="mt-5 divide-y divide-stone-200 border-t border-stone-200">
            {BOUNDARIES.map((item) => (
              <li key={item} className="flex items-center gap-3 py-3.5 text-sm font-medium text-neutral-800">
                <Minus className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            Buyers always book free with zero account friction. Agencies pay per workspace, never per enquiry.
          </p>
        </div>
      </div>

      {/* Transparent Abuja Pricing */}
      <div className="mt-14 border-t border-stone-200 pt-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-emerald-900">Agency pricing</p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
              Simple plans for the Abuja release
            </h3>
          </div>
          <p className="text-xs text-neutral-500">
            Prices are indicative for the Abuja-first release · Buyers always book free
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {AGENCY_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-xl border p-6 ${
                plan.featured
                  ? 'border-emerald-900 bg-white ring-1 ring-emerald-900/10'
                  : 'border-stone-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-neutral-950">
                    {plan.name}
                  </h4>
                  {plan.featured && (
                    <span className="text-xs font-semibold text-emerald-900">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-2xl font-bold tracking-tight text-neutral-950 tabular-nums sm:text-3xl">
                    {plan.price}
                  </span>
                  <span className="text-xs text-neutral-500">{plan.cadence}</span>
                </div>

                <p className="mt-2 text-sm text-neutral-600">{plan.summary}</p>

                <ul className="mt-5 space-y-2.5 border-t border-stone-200 pt-4">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-neutral-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedPlan(plan);
                  setSubmittedPlan(null);
                }}
                className={`mt-6 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  plan.featured
                    ? 'bg-emerald-900 text-white hover:bg-emerald-800'
                    : 'border border-stone-300 bg-stone-50 text-neutral-900 hover:bg-stone-100'
                }`}
              >
                {plan.ctaLabel}
              </button>
            </div>
          ))}
        </div>

        {/* Inline Plan Onboarding Form */}
        {selectedPlan && (
          <div className="mt-6 rounded-xl border border-stone-300 bg-white p-6">
            {submittedPlan ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-base font-bold text-emerald-900">
                    Onboarding request received for {submittedPlan}
                  </p>
                  <p className="text-sm text-neutral-600">
                    We sent workspace setup instructions for {agencyName} to {agencyEmail}. Meanwhile, you can test publishing a live card right away.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan(null);
                    onOpenCreateCard();
                  }}
                  className="min-h-[40px] rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 cursor-pointer"
                >
                  Open card builder
                </button>
              </div>
            ) : (
              <form onSubmit={handlePlanSubmit} className="grid gap-4 sm:grid-cols-3 sm:items-end">
                <div>
                  <label htmlFor="plan-agency-name" className="block text-xs font-semibold text-neutral-800">
                    Agency or firm name ({selectedPlan.name} plan)
                  </label>
                  <input
                    id="plan-agency-name"
                    type="text"
                    required
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="e.g. Ashfield Realty Abuja"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="plan-agency-email" className="block text-xs font-semibold text-neutral-800">
                    Work email or WhatsApp
                  </label>
                  <input
                    id="plan-agency-email"
                    type="text"
                    required
                    value={agencyEmail}
                    onChange={(e) => setAgencyEmail(e.target.value)}
                    placeholder="ops@agency.ng or +234..."
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-stone-300 px-3 text-sm text-neutral-900 focus:border-emerald-800 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="min-h-[42px] flex-1 rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors cursor-pointer"
                  >
                    Request setup
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="min-h-[42px] rounded-lg border border-stone-300 px-3 text-sm font-medium text-neutral-700 hover:bg-stone-50 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
