import { useState } from 'react';
import { ChevronDown, ShieldAlert, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS, REPORT_CATEGORIES } from '../data/viewings';

const WE_DO_NOT_VERIFY = [
  {
    title: 'Title and ownership',
    detail: 'We do not inspect deeds, AGIS land registry records, or confirm who legally owns any building.',
  },
  {
    title: 'Agent or host licensing',
    detail: 'We do not license real estate agents or confirm a host’s formal employment status.',
  },
  {
    title: 'Building safety or permits',
    detail: 'We do not inspect structural integrity, FCDA building plan approvals, or utility connections.',
  },
  {
    title: 'Accuracy of every card field',
    detail: 'Cards record what the agency confirmed. If reality differs on site, the report flow exists for that.',
  },
];

const WE_RECORD = [
  'Timestamp of the agency’s last confirmation — stale cards auto-expire after 7 days.',
  'Named host assigned to meet you, plus the masked WhatsApp contact they message from.',
  '10-minute slot holds confirmed over WhatsApp so viewing windows cannot be double-sold.',
  'Six-digit check-in codes held only by you and the verification check — never sent early.',
  'Human-reviewed mismatch reports tied directly to the confirmed card snapshot.',
  'Permanent audit trail of every status, price, host, and reviewer decision.',
];

export function SafetyAndHelp() {
  const [faqGroup, setFaqGroup] = useState<'buyers' | 'agencies'>('buyers');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-b-1');

  const visibleFaqs = FAQ_ITEMS.filter((item) => item.group === faqGroup);

  return (
    <>
      {/* Safety & Honest Limits */}
      <section id="safety" className="border-t border-stone-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-900">Safety and reports</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl text-balance">
              What ViewProof verifies — and what it does not
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Trust comes from being explicit about limits. Check documents independently before paying any money, and never pay a viewing fee.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Column 1: What we do NOT verify */}
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 sm:p-7">
              <div className="flex items-center gap-2 text-amber-800">
                <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-neutral-950">
                  We do not verify
                </h3>
              </div>

              <dl className="mt-5 divide-y divide-stone-200 border-t border-stone-200">
                {WE_DO_NOT_VERIFY.map((item) => (
                  <div key={item.title} className="py-4">
                    <dt className="text-sm font-bold text-neutral-900">{item.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Column 2: What we DO record */}
            <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 text-emerald-900">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-neutral-950">
                  What ViewProof records
                </h3>
              </div>

              <ul className="mt-5 divide-y divide-stone-200 border-t border-stone-200">
                {WE_RECORD.map((line) => (
                  <li key={line} className="py-3.5 text-sm leading-relaxed text-neutral-700">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reporting & Safety Protocol */}
          <div className="mt-8 grid gap-6 rounded-xl border border-stone-200 bg-stone-50 p-6 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-bold text-neutral-950">
                How mismatch & safety reports work
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Every booking generates a viewing pass. Reports are filed directly from that pass so human reviewers can compare what you saw against the exact card details confirmed at the time.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                Report categories: {REPORT_CATEGORIES.join(' · ')}.
              </p>
            </div>

            <div className="border-t border-stone-200 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
              <h4 className="text-sm font-bold text-neutral-950">If you feel unsafe</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Leave the property first, then report. Call local emergency services if anyone is in danger, and share your live location with someone you trust. Safety reports are reviewed first — target response within 24 hours.
              </p>
              <p className="mt-2 text-xs text-neutral-500">
                Your phone number is never shown on a public card; it is shared only for the viewing you booked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Help & FAQ Accordion */}
      <section id="help" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-emerald-900">Help</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              Questions, answered
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              WhatsApp support answers within working hours, and every viewing report gets a human response.
            </p>
          </div>

          <div
            className="inline-flex rounded-lg bg-stone-200/70 p-1 self-start"
            role="group"
            aria-label="Filter FAQ by audience"
          >
            <button
              type="button"
              onClick={() => {
                setFaqGroup('buyers');
                setOpenFaqId('faq-b-1');
              }}
              className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                faqGroup === 'buyers'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              For buyers
            </button>
            <button
              type="button"
              onClick={() => {
                setFaqGroup('agencies');
                setOpenFaqId('faq-a-1');
              }}
              className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                faqGroup === 'agencies'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              For agencies & hosts
            </button>
          </div>
        </div>

        <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200 bg-white px-5 sm:px-7 rounded-xl border">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-bold text-neutral-950 hover:text-emerald-900 sm:text-base cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
