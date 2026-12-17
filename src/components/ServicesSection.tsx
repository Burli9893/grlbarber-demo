import { Check, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BarberService, SALON_INFO, SERVICES, ServiceCategory } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (service: BarberService) => void;
}

const CATEGORY_TABS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'toate', label: `Toate (${SERVICES.length})` },
  { id: 'tunsori', label: 'Tunsori & Fade' },
  { id: 'barba', label: 'Barbă & Pachete' },
  { id: 'tratamente', label: 'Tratamente & Vopsit' },
];

export default function ServicesSection({
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('toate');
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    activeCategory === 'toate'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="servicii"
      ref={ref}
      className="border-b border-stone bg-linen py-16 text-ink-dark sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-stone pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
              Look modern &amp; îngrijit
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{SALON_INFO.servicesIntro}</p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează lista de servicii"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-obsidian text-white'
                      : 'border border-stone bg-sheet text-ink-muted hover:border-ink-muted hover:text-ink-dark'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Ledger Price Menu (two columns on desktop) */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-x-8 md:gap-y-5">
          {filtered.map((srv) => {
            const isSelected = selectedServiceId === srv.id;
            return (
              <article
                key={srv.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  srv.featuredTag
                    ? 'border-brass/70 bg-sheet shadow-sm'
                    : isSelected
                      ? 'border-obsidian bg-sheet'
                      : 'border-stone bg-sheet/80 hover:border-ink-muted/50 hover:bg-sheet'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink-dark">
                        {srv.name}
                      </h3>
                      {srv.featuredTag ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brass/15 px-2.5 py-0.5 text-xs font-semibold text-brass-deep">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {srv.featuredTag}
                        </span>
                      ) : null}
                    </div>
                    <div className="hidden h-px flex-1 border-b border-dotted border-stone sm:block" aria-hidden="true" />
                    <span className="tabular-nums-clean shrink-0 font-display text-xl font-bold text-ink-dark">
                      {srv.price}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{srv.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone/70 pt-3">
                  <span className="tabular-nums-clean text-xs font-medium text-ink-muted">
                    Durată estimată: {srv.duration}
                  </span>

                  <a
                    href="#contact"
                    onClick={() => onSelectService(srv)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-obsidian text-white'
                        : 'border border-stone bg-linen text-ink-dark hover:border-brass hover:bg-brass/15'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Selectat în formular
                      </>
                    ) : (
                      <span>Rezervă acest serviciu</span>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
