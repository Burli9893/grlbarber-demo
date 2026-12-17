import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SALON_INFO, SERVICES } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';
import { LiveScheduleStatus, WEEKLY_SCHEDULE } from '../utils/schedule';

interface ContactSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  mapsAllowed: boolean;
  onAllowMaps: () => void;
  onOpenPrivacy: () => void;
  scheduleStatus: LiveScheduleStatus;
}

export default function ContactSection({
  selectedServiceId,
  onSelectServiceId,
  mapsAllowed,
  onAllowMaps,
  onOpenPrivacy,
  scheduleStatus,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('Mâine');
  const [preferredHour, setPreferredHour] = useState('14:00');
  const [notes, setNotes] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<{
    name: string;
    serviceName: string;
    when: string;
  } | null>(null);

  useEffect(() => {
    setDemoSubmitted(null);
  }, [selectedServiceId]);

  const currentServiceLabel =
    selectedServiceId === 'academy'
      ? 'Înscriere / Info King Barber Academy (6.000 lei)'
      : SERVICES.find((s) => s.id === selectedServiceId)?.name ?? SERVICES[0].name;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Te rugăm să completezi numele tău.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      setError('Te rugăm să introduci un număr de telefon valid.');
      return;
    }
    if (!gdprAccepted) {
      setError('Bifează acordul GDPR pentru prelucrarea datelor de contact.');
      return;
    }

    setDemoSubmitted({
      name: name.trim(),
      serviceName: currentServiceLabel,
      when: `${preferredDay}, ora ${preferredHour}`,
    });
  }

  const whatsappPrefilled = `${SALON_INFO.whatsappHref}?text=${encodeURIComponent(
    `Salut Dragoș! Aș dori o programare la GRL Barber pentru: ${currentServiceLabel} (${preferredDay}, în jur de ${preferredHour}).`
  )}`;

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-linen py-16 text-ink-dark sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-stone pb-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
            Programări, Orar &amp; Locație în Iași
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Rezervările se fac rapid și direct: telefonic, pe WhatsApp sau prin formularul rapid de
            mai jos. Spune-ne serviciul dorit și intervalul preferat, iar noi confirmăm imediat.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Real Hours, Addresses, Direct Contact, GDPR Maps */}
          <div className="space-y-6 lg:col-span-6">
            {/* Live Schedule Card */}
            <div className="rounded-2xl border border-stone bg-sheet p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-brass-deep" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-ink-dark">
                    Program de lucru (Google Maps)
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    scheduleStatus.isOpen
                      ? 'bg-open-green/10 text-open-green'
                      : 'bg-linen text-ink-muted'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      scheduleStatus.isOpen ? 'bg-open-green' : 'bg-ink-muted'
                    }`}
                    aria-hidden="true"
                  />
                  {scheduleStatus.statusLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-stone/60 text-sm">
                {WEEKLY_SCHEDULE.map((day) => {
                  const isToday = day.key === scheduleStatus.todayKey;
                  return (
                    <div
                      key={day.key}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-semibold text-ink-dark' : 'text-ink-muted'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{day.label}</span>
                        {isToday ? (
                          <span className="rounded bg-brass/15 px-2 py-0.5 text-xs font-semibold text-brass-deep">
                            Astăzi
                          </span>
                        ) : null}
                      </dt>
                      <dd className="tabular-nums-clean">{day.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Locations & Direct Phone / WhatsApp */}
            <div className="rounded-2xl border border-stone bg-sheet p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-ink-dark">
                Locații Iași &amp; Contact Direct
              </h3>

              <div className="mt-4 space-y-3 text-sm text-ink-muted">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink-dark">Salon GRL Barber / King Barber Shop</p>
                    <p>{SALON_INFO.salonAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink-dark">King Barber Academy</p>
                    <p>{SALON_INFO.academyAddress}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-obsidian px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
                >
                  <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                  <span className="tabular-nums-clean">Sună · {SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappPrefilled}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-stone bg-linen px-4 py-2.5 text-sm font-semibold text-ink-dark transition-colors hover:border-brass"
                >
                  <MessageCircle className="h-4 w-4 text-open-green" aria-hidden="true" />
                  <span>WhatsApp direct</span>
                </a>
              </div>
            </div>

            {/* GDPR-safe Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-stone bg-sheet">
              {mapsAllowed ? (
                <div className="relative">
                  <iframe
                    title="Hartă GRL Barber Iași"
                    src={SALON_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0"
                  />
                  <div className="flex items-center justify-between border-t border-stone bg-sheet px-4 py-2.5 text-xs text-ink-muted">
                    <span>Bd. Nicolae Iorga nr. 22, Iași</span>
                    <a
                      href={SALON_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brass-deep hover:underline"
                    >
                      Deschide în Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 bg-charcoal p-5 text-white sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <ShieldCheck className="h-4 w-4 text-brass" aria-hidden="true" />
                      Hartă Google Maps (Protecție GDPR)
                    </p>
                    <p className="text-xs leading-relaxed text-[#C7C0B5]">
                      Pentru a proteja confidențialitatea, harta externă Google Maps se încarcă doar cu
                      acordul tău.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onAllowMaps}
                      className="inline-flex min-h-[42px] items-center rounded-xl bg-brass px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-brass-hover"
                    >
                      Încarcă harta
                    </button>
                    <a
                      href={SALON_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white hover:bg-obsidian"
                    >
                      Link Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Quick Booking Form (Demo Mode) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-stone bg-sheet p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-dark">
                    Cerere rapidă de programare
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Formular interactiv de demonstrație — fără trimitere reală către server.
                  </p>
                </div>
                <span className="rounded-full bg-linen px-3 py-1 text-xs font-semibold text-brass-deep">
                  Mod Demo
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="bk-service" className="block text-sm font-semibold text-ink-dark">
                    Serviciul dorit
                  </label>
                  <select
                    id="bk-service"
                    value={selectedServiceId}
                    onChange={(e) => onSelectServiceId(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.price} ({s.duration})
                      </option>
                    ))}
                    <option value="academy">Înscriere / Info King Barber Academy (6.000 lei)</option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-name" className="block text-sm font-semibold text-ink-dark">
                      Numele tău
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      placeholder="Ex. Andrei Popescu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-sm font-semibold text-ink-dark">
                      Telefon / WhatsApp
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      placeholder="07xx xxx xxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="tabular-nums-clean mt-1.5 block min-h-[46px] w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-day" className="block text-sm font-semibold text-ink-dark">
                      Ziua preferată
                    </label>
                    <select
                      id="bk-day"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                    >
                      <option value="Astăzi">Astăzi</option>
                      <option value="Mâine">Mâine</option>
                      <option value="Luni">Luni</option>
                      <option value="Marți">Marți</option>
                      <option value="Miercuri">Miercuri</option>
                      <option value="Joi">Joi</option>
                      <option value="Vineri">Vineri</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bk-hour" className="block text-sm font-semibold text-ink-dark">
                      Interval orar
                    </label>
                    <select
                      id="bk-hour"
                      value={preferredHour}
                      onChange={(e) => setPreferredHour(e.target.value)}
                      className="tabular-nums-clean mt-1.5 block min-h-[46px] w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                    >
                      {['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:00'].map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-sm font-semibold text-ink-dark">
                    Mențiuni (opțional)
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    placeholder="Ex. Skin fade, prefer după ora 16:00…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-stone bg-linen px-3.5 py-2.5 text-sm text-ink-dark focus:border-brass-deep focus:bg-sheet focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-stone/80 bg-linen/70 p-3 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#151412]"
                  />
                  <span>
                    Sunt de acord cu prelucrarea datelor de contact pentru programare, conform{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-brass-deep underline hover:text-ink-dark"
                    >
                      Politicii de Confidențialitate (GDPR)
                    </button>
                    .
                  </span>
                </label>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#9F2D2D]/30 bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-medium text-[#8B1E1E]"
                  >
                    {error}
                  </p>
                ) : null}

                {demoSubmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-open-green/35 bg-[#EAF7F0] p-4 text-xs leading-relaxed text-[#124F30]"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-open-green" aria-hidden="true" />
                      Simulare Demo reușită pentru {demoSubmitted.name}
                    </p>
                    <p className="mt-1.5">
                      Serviciu: <strong>{demoSubmitted.serviceName}</strong> · Interval:{' '}
                      <strong>{demoSubmitted.when}</strong>.
                    </p>
                    <p className="mt-1 text-[#1B5E3A]">
                      Acesta este un concept demo — cererea nu a fost transmisă. Pe versiunea finală
                      a site-ului, mesajul ajunge instant pe WhatsApp sau pe emailul salonului.
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
                >
                  <CalendarCheck className="h-4 w-4 text-brass" aria-hidden="true" />
                  <span>Trimite cererea de programare (Demo)</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
