import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SALON_INFO } from '../data/salonData';
import { LiveScheduleStatus } from '../utils/schedule';

interface HeaderProps {
  scheduleStatus: LiveScheduleStatus;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#servicii', label: 'Servicii & Tarife' },
  { href: '#fondator', label: 'Fondator' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#academie', label: 'Academie' },
  { href: '#tricomod', label: 'TRICOMOD' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ scheduleStatus, scrollProgress }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 backdrop-blur-md">
      {/* Slim transparent Demo strip */}
      <div className="border-b border-white/10 bg-charcoal px-4 py-1.5 text-center text-xs text-[#D6CFC3]">
        Concept demo redesenat pentru <span className="font-semibold text-white">grlbarber.ro</span> ·
        Previzualizare interactivă (formularele sunt simulate)
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#acasa"
          className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
        >
          <img
            src="./images/logo.png"
            alt="Sigla GRL Barber"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full border border-white/15 bg-charcoal object-cover"
          />
          <div>
            <span className="block font-display text-lg font-semibold leading-none tracking-tight text-white">
              {SALON_INFO.brand}
            </span>
            <span className="mt-1 block text-xs text-[#BFB8AC]">Iași · Nicolina</span>
          </div>
        </a>

        <nav aria-label="Meniu principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D6CFC3] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-charcoal px-3 py-1.5 text-xs text-[#E5DFD5] xl:inline-flex">
            <span
              className={`h-2 w-2 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-[#C48C3F]'
              }`}
              aria-hidden="true"
            />
            <span>{scheduleStatus.statusLabel}</span>
          </div>

          <a
            href={SALON_INFO.phoneHref}
            className="hidden min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:border-brass/60 hover:bg-charcoal sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
            <span className="tabular-nums-clean">{SALON_INFO.phoneDisplay}</span>
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-brass px-4 py-2 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            Rezervă
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-charcoal lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
        <div
          className="h-full bg-brass transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Meniu mobil"
          className="border-t border-white/10 bg-obsidian px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#E5DFD5] transition-colors hover:text-white"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-charcoal px-3.5 py-2.5 text-xs text-[#D6CFC3]">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-[#C48C3F]'
              }`}
              aria-hidden="true"
            />
            <span>
              {scheduleStatus.statusLabel} · {scheduleStatus.detailLabel}
            </span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
