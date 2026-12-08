import { CSSProperties, useEffect, useRef, useState } from 'react';

interface NavbarProps {
  onOpenCreateCard: () => void;
  activePassCount: number;
  onOpenActivePasses: () => void;
}

const NAV_LINKS = [
  { label: 'Explore cards', href: '#explore' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'For agencies', href: '#for-agencies' },
  { label: 'Safety', href: '#safety' },
  { label: 'Help', href: '#help' },
];

const riseDelay = (index: number): CSSProperties =>
  ({ '--i': index } as CSSProperties);

export function Navbar({
  onOpenCreateCard,
  activePassCount,
  onOpenActivePasses,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768 && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-[70] border-b border-stone-200/80 bg-stone-50/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark (renders above mobile panel at z-80) */}
        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="relative z-[80] font-display text-xl font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 vp-rise"
          style={riseDelay(0)}
        >
          ViewProof
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-700"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              style={riseDelay(idx + 1)}
              className="vp-rise relative py-1 whitespace-nowrap shrink-0 opacity-90 transition-opacity duration-150 hover:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-emerald-800 after:transition-all after:duration-150 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          {activePassCount > 0 && (
            <button
              type="button"
              onClick={onOpenActivePasses}
              className="relative py-1 whitespace-nowrap shrink-0 font-semibold text-emerald-900 transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 cursor-pointer"
            >
              My pass ({activePassCount})
            </button>
          )}
        </nav>

        {/* Zone 3: Single primary action + asymmetric morphing mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCreateCard}
            style={riseDelay(6)}
            className="vp-rise vp-btn-lift hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 cursor-pointer"
          >
            Create viewing card
          </button>

          <button
            ref={toggleRef}
            id="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            style={riseDelay(6)}
            className="vp-rise vp-toggle relative z-[80] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <span className="vp-toggle-box" aria-hidden="true">
              <span className="bar bar--top" />
              <span className="bar bar--bot" />
            </span>
          </button>
        </div>
      </div>

      {/* Full-screen opaque mobile menu panel with masked rising links */}
      <nav
        id="site-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`vp-mobile-panel ${menuOpen ? 'is-open' : ''}`}
      >
        <ul className="vp-mobile-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          {activePassCount > 0 && (
            <li>
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenActivePasses();
                }}
              >
                My pass ({activePassCount})
              </button>
            </li>
          )}
        </ul>

        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            setMenuOpen(false);
            onOpenCreateCard();
          }}
          className="vp-mobile-cta vp-btn-lift inline-flex min-h-[48px] items-center justify-center rounded-xl bg-emerald-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-emerald-800 cursor-pointer sm:hidden"
        >
          Create viewing card
        </button>
      </nav>
    </header>
  );
}
