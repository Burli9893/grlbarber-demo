import { useEffect, useState } from 'react';
import ContactSection from './components/ContactSection';
import CookieBanner, { CookiePreferences } from './components/CookieBanner';
import FounderAndAcademy from './components/FounderAndAcademy';
import GallerySection from './components/GallerySection';
import Header from './components/Header';
import Hero from './components/Hero';
import LegalModal, { LegalTab } from './components/LegalModal';
import MobileActionBar from './components/MobileActionBar';
import ServicesSection from './components/ServicesSection';
import TricomodSection from './components/TricomodSection';
import { BarberService, SALON_INFO, SERVICES } from './data/salonData';
import { useScrollProgress } from './hooks/useReveal';
import { getLiveScheduleStatus } from './utils/schedule';

const COOKIE_STORAGE_KEY = 'grlbarber_cookie_consent_v1';

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  maps: false,
  analytics: false,
  savedAt: '',
};

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(DEFAULT_PREFS);
  const [showBanner, setShowBanner] = useState(false);
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState(() => getLiveScheduleStatus());
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        setCookiePrefs({
          necessary: true,
          maps: Boolean(parsed.maps),
          analytics: Boolean(parsed.analytics),
          savedAt: parsed.savedAt || new Date().toISOString(),
        });
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    const timer = window.setInterval(() => {
      setScheduleStatus(getLiveScheduleStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  function savePreferences(next: CookiePreferences) {
    setCookiePrefs(next);
    setShowBanner(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  function handleAllowMaps() {
    savePreferences({
      ...cookiePrefs,
      necessary: true,
      maps: true,
      savedAt: new Date().toISOString(),
    });
  }

  function handleSelectService(srv: BarberService) {
    setSelectedServiceId(srv.id);
  }

  return (
    <div className="min-h-screen bg-obsidian pb-16 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brass focus:px-4 focus:py-2 focus:font-semibold focus:text-obsidian"
      >
        Sari la conținutul principal
      </a>

      <Header scheduleStatus={scheduleStatus} scrollProgress={scrollProgress} />

      <main id="main-content">
        <Hero scheduleStatus={scheduleStatus} />
        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />
        <FounderAndAcademy onSelectAcademy={() => setSelectedServiceId('academy')} />
        <GallerySection />
        <TricomodSection />
        <ContactSection
          selectedServiceId={selectedServiceId}
          onSelectServiceId={setSelectedServiceId}
          mapsAllowed={cookiePrefs.maps}
          onAllowMaps={handleAllowMaps}
          onOpenPrivacy={() => setLegalTab('gdpr')}
          scheduleStatus={scheduleStatus}
        />
      </main>

      <footer className="border-t border-white/10 bg-obsidian py-10 text-xs text-[#C7C0B5]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img
              src="./images/logo.png"
              alt="Sigla GRL Barber"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-white/15 bg-charcoal object-cover"
            />
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {SALON_INFO.brand} · Iași
              </p>
              <p>Bd. Nicolae Iorga nr. 22 · Telefon {SALON_INFO.phoneDisplay}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalTab('gdpr')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('termeni')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Termeni &amp; Condiții
            </button>
            <button
              type="button"
              onClick={() => setShowCookieSettings(true)}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Setări cookie-uri
            </button>
            <a
              href="https://anpc.ro/"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              ANPC / SAL
            </a>
          </div>
        </div>
      </footer>

      <MobileActionBar />

      <CookieBanner
        openBanner={showBanner}
        openSettings={showCookieSettings}
        preferences={cookiePrefs}
        onSavePreferences={savePreferences}
        onCloseSettings={() => setShowCookieSettings(false)}
        onOpenSettings={() => setShowCookieSettings(true)}
        onOpenPrivacy={() => setLegalTab('gdpr')}
      />

      <LegalModal tab={legalTab} onChangeTab={setLegalTab} />
    </div>
  );
}
