import { ChevronLeft, ChevronRight, HeartHandshake, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHARITY_PHOTOS, GALLERY_ITEMS, GalleryItem } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

type GalleryFilter = 'toate' | GalleryItem['category'];

const GALLERY_TABS: Array<{ id: GalleryFilter; label: string }> = [
  { id: 'toate', label: 'Toate lucrările' },
  { id: 'tunsori', label: 'Tunsori' },
  { id: 'barba', label: 'Barber & Contur' },
  { id: 'tratamente', label: 'Tratamente' },
];

export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('toate');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const items =
    filter === 'toate'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  const activePhoto = activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <section
      id="galerie"
      ref={ref}
      className="border-b border-stone bg-linen py-16 text-ink-dark sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-stone pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
              Ce poate face un barber bun
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Nu e vorba doar despre tunsori corecte sau linii drepte, ci despre încrederea pe care
              o capeți când te uiți în oglindă. Mai jos vezi rezultate reale din scaunul GRL
              Barber, nu imagini de catalog.
            </p>
          </div>

          <div role="tablist" aria-label="Filtrează galeria" className="flex flex-wrap gap-2">
            {GALLERY_TABS.map((t) => {
              const selected = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(t.id);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? 'bg-obsidian text-white'
                      : 'border border-stone bg-sheet text-ink-muted hover:border-ink-muted hover:text-ink-dark'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry-feel responsive gallery grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-stone bg-charcoal text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-obsidian/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="absolute inset-x-3 bottom-3 block text-xs font-semibold text-white">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Activitate Caritabila Strip */}
        <div className="mt-14 rounded-2xl border border-stone bg-sheet p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-linen px-3 py-1 text-xs font-semibold text-brass-deep">
                <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Comunitate &amp; Implicare</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ink-dark">
                Activitate caritabilă în Iași
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Frizeria înseamnă și grijă față de oameni. Dincolo de programările zilnice din
                salon, Dragoș și echipa se implică periodic în acțiuni caritabile și tunsori
                gratuite pentru cei care au nevoie de sprijin.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {CHARITY_PHOTOS.map((cp) => (
                <div
                  key={cp.id}
                  className="aspect-[3/4] overflow-hidden rounded-xl border border-stone bg-linen"
                >
                  <img
                    src={cp.src}
                    alt={cp.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Photo Lightbox */}
      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-charcoal p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-semibold text-white">{activePhoto.label}</p>
                <p className="text-xs text-[#BFB8AC]">{activePhoto.alt}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Închide fotografia"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-obsidian"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden rounded-xl bg-obsidian">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))
                }
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white hover:bg-obsidian"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Înapoi
              </button>
              <span className="tabular-nums-clean text-xs text-[#C7C0B5]">
                {(activeIndex ?? 0) + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length))}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white hover:bg-obsidian"
              >
                Următoarea
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
