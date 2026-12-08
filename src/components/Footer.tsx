import { MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a
              href="#"
              className="font-display text-xl font-bold tracking-tight text-neutral-950"
            >
              ViewProof
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
              ViewProof keeps a record of what the agency confirmed for every viewing in Abuja. We do not verify title or ownership.
            </p>
            <p className="mt-3 text-xs font-semibold text-emerald-900">
              Booking is free and WhatsApp-first
            </p>
          </div>

          <nav aria-label="Product links">
            <h2 className="text-xs font-bold tracking-wider text-neutral-500">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-800">
              <li>
                <a href="#explore" className="hover:text-emerald-900 transition-colors">
                  Explore cards
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-emerald-900 transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#for-agencies" className="hover:text-emerald-900 transition-colors">
                  For agencies
                </a>
              </li>
              <li>
                <a href="#safety" className="hover:text-emerald-900 transition-colors">
                  Safety and reports
                </a>
              </li>
              <li>
                <a href="#help" className="hover:text-emerald-900 transition-colors">
                  Help
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold tracking-wider text-neutral-500">
              Trust & support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-800">
              <li>
                <a href="#safety" className="hover:text-emerald-900 transition-colors">
                  What we do not verify
                </a>
              </li>
              <li>
                <a href="#safety" className="hover:text-emerald-900 transition-colors">
                  Report a viewing
                </a>
              </li>
              <li>
                <a href="#help" className="hover:text-emerald-900 transition-colors">
                  Buyer FAQ
                </a>
              </li>
              <li>
                <a href="#for-agencies" className="hover:text-emerald-900 transition-colors">
                  Agency pricing
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 text-xs font-semibold text-neutral-900 hover:bg-stone-100 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-900" aria-hidden="true" />
              <span>WhatsApp support</span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-xs text-neutral-500">
          © 2026 ViewProof. ViewProof shows what the agency confirmed — it is not a title, ownership, or legal-verification service.
        </div>
      </div>
    </footer>
  );
}
