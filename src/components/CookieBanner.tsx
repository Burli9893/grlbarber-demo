import { Cookie, Settings2, X } from 'lucide-react';
import { useState } from 'react';

export interface CookiePreferences {
  necessary: true;
  maps: boolean;
  analytics: boolean;
  savedAt: string;
}

interface CookieBannerProps {
  openBanner: boolean;
  openSettings: boolean;
  preferences: CookiePreferences;
  onSavePreferences: (prefs: CookiePreferences) => void;
  onCloseSettings: () => void;
  onOpenSettings: () => void;
  onOpenPrivacy: () => void;
}

export default function CookieBanner({
  openBanner,
  openSettings,
  preferences,
  onSavePreferences,
  onCloseSettings,
  onOpenSettings,
  onOpenPrivacy,
}: CookieBannerProps) {
  const [mapsEnabled, setMapsEnabled] = useState(preferences.maps);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(preferences.analytics);

  function acceptAll() {
    onSavePreferences({
      necessary: true,
      maps: true,
      analytics: true,
      savedAt: new Date().toISOString(),
    });
  }

  function essentialOnly() {
    onSavePreferences({
      necessary: true,
      maps: false,
      analytics: false,
      savedAt: new Date().toISOString(),
    });
  }

  function saveCustom() {
    onSavePreferences({
      necessary: true,
      maps: mapsEnabled,
      analytics: analyticsEnabled,
      savedAt: new Date().toISOString(),
    });
    onCloseSettings();
  }

  return (
    <>
      {openBanner && !openSettings ? (
        <aside
          aria-label="Preferințe cookie-uri"
          className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-4xl rounded-2xl border border-white/15 bg-obsidian/95 p-4 text-white shadow-2xl backdrop-blur-md sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-brass" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#D6CFC3] sm:text-sm">
                <p className="font-semibold text-white">Confidențialitate &amp; Cookie-uri</p>
                <p className="mt-1">
                  Folosim stocare locală strict necesară pentru funcționarea paginii și, doar cu
                  acordul tău, Google Maps pentru hartă. Vezi{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-semibold text-[#DFBC7E] underline hover:text-white"
                  >
                    Politica GDPR
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:shrink-0">
              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-[#E5DFD5] hover:bg-charcoal"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Setări
              </button>
              <button
                type="button"
                onClick={essentialOnly}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-charcoal"
              >
                Doar esențiale
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex min-h-[42px] items-center rounded-xl bg-brass px-4 py-2 text-xs font-semibold text-obsidian hover:bg-brass-hover"
              >
                Acceptă toate
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {openSettings ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Panou preferințe cookie-uri"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
          onClick={onCloseSettings}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone bg-sheet p-5 text-ink-dark shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone pb-3">
              <div className="flex items-center gap-2">
                <Cookie className="h-5 w-5 text-brass-deep" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">Preferințe Cookie-uri</h2>
              </div>
              <button
                type="button"
                onClick={onCloseSettings}
                aria-label="Închide setările cookie"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone text-ink-muted hover:text-ink-dark"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-stone bg-linen p-3.5">
                <div>
                  <p className="font-semibold text-ink-dark">Strict necesare</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Memorează alegerea ta de consimțământ și serviciul selectat. Mereu active.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-open-green/10 px-2.5 py-0.5 text-xs font-semibold text-open-green">
                  Activ
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-stone bg-sheet p-3.5">
                <div>
                  <p className="font-semibold text-ink-dark">Hărți externe (Google Maps)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Permite afișarea hărții interactive cu locația salonului din Iași.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={mapsEnabled}
                  onChange={(e) => setMapsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#151412]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-stone bg-sheet p-3.5">
                <div>
                  <p className="font-semibold text-ink-dark">Statistici anonime (Demo)</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Măsurare agregată a traficului, activabilă pe site-ul final de producție.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#151412]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-stone pt-4">
              <button
                type="button"
                onClick={essentialOnly}
                className="min-h-[44px] rounded-xl border border-stone px-4 py-2 text-xs font-semibold text-ink-dark hover:bg-linen"
              >
                Refuză opționalele
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="min-h-[44px] rounded-xl bg-obsidian px-5 py-2 text-xs font-semibold text-white hover:bg-charcoal"
              >
                Salvează preferințele
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
