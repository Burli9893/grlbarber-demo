import { Award, CheckCircle2, Clock, GraduationCap, MapPin, Phone } from 'lucide-react';
import { ACADEMY_INFO, FOUNDER_STORY, SALON_INFO } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface FounderAndAcademyProps {
  onSelectAcademy: () => void;
}

export default function FounderAndAcademy({ onSelectAcademy }: FounderAndAcademyProps) {
  const { ref: fRef, visible: fVisible } = useReveal<HTMLElement>();
  const { ref: aRef, visible: aVisible } = useReveal<HTMLElement>();

  return (
    <>
      {/* Founder Section */}
      <section
        id="fondator"
        ref={fRef}
        className="border-b border-white/10 bg-obsidian py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 reveal-block ${
            fVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-charcoal p-5 pb-0">
              <img
                src="./images/dragos-cutout.png"
                alt="Dragoș Gîrlea — fondatorul GRL Barber și King Barber Academy"
                width={540}
                height={809}
                loading="lazy"
                className="mx-auto h-[380px] w-auto object-contain object-bottom sm:h-[430px]"
              />
              <div className="flex items-center justify-between border-t border-white/10 py-3.5">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {SALON_INFO.founderName}
                  </p>
                  <p className="text-xs text-[#C7C0B5]">Fondator &amp; Master Barber</p>
                </div>
                <img
                  src="./images/semnatura-alb.png"
                  alt="Semnătura Dragoș GRL"
                  width={120}
                  height={43}
                  loading="lazy"
                  className="h-9 w-auto opacity-85"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {FOUNDER_STORY.heading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#DFBC7E]">{FOUNDER_STORY.bioIntro}</p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#D6CFC3] sm:text-base">
              {FOUNDER_STORY.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:max-w-md">
              <div className="rounded-xl border border-white/10 bg-charcoal p-4">
                <p className="tabular-nums-clean font-display text-2xl font-bold text-[#DFBC7E]">
                  2021
                </p>
                <p className="mt-1 text-xs text-[#C7C0B5]">Lansare King Barber Shop în Iași</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-charcoal p-4">
                <p className="tabular-nums-clean font-display text-2xl font-bold text-[#DFBC7E]">
                  2025
                </p>
                <p className="mt-1 text-xs text-[#C7C0B5]">Deschidere King Barber Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* King Barber Academy Section */}
      <section
        id="academie"
        ref={aRef}
        className="border-b border-white/10 bg-charcoal py-16 text-white sm:py-20"
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${aVisible ? 'is-visible' : ''}`}
        >
          <div className="grid items-start gap-8 rounded-2xl border border-brass/30 bg-obsidian p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-charcoal px-3 py-1 text-xs font-medium text-[#DFBC7E]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Curs acreditat de frizerie &amp; barbering</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {ACADEMY_INFO.title}
              </h2>

              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#D6CFC3]">
                Academia este locul unde îi sprijinim pe tinerii la început de drum să devină
                profesioniști dedicați — disciplină, tehnică curată de fade, barbă și lucru real în
                scaun.
              </p>

              <ul className="mt-6 space-y-3">
                {ACADEMY_INFO.modules.map((mod) => (
                  <li key={mod} className="flex items-start gap-3 text-sm text-[#E5DFD5]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-[#C7C0B5]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                  {SALON_INFO.academyAddress}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                  {ACADEMY_INFO.diploma}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-charcoal p-6 lg:col-span-5">
              <p className="text-xs font-medium text-[#C7C0B5]">{ACADEMY_INFO.subtitle}</p>
              <p className="tabular-nums-clean mt-2 font-display text-4xl font-bold text-[#DFBC7E]">
                {ACADEMY_INFO.price}
              </p>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2 text-[#C7C0B5]">
                    <Clock className="h-4 w-4 text-brass" aria-hidden="true" />
                    Durată totală
                  </dt>
                  <dd className="tabular-nums-clean font-semibold text-white">
                    {ACADEMY_INFO.duration}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#C7C0B5]">Ritmul cursului</dt>
                  <dd className="tabular-nums-clean text-right font-semibold text-white">
                    {ACADEMY_INFO.schedule}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 space-y-2.5">
                <a
                  href="#contact"
                  onClick={onSelectAcademy}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-brass px-4 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-hover"
                >
                  Rezervă un loc în grupă (Demo)
                </a>
                <a
                  href={SALON_INFO.phoneHref}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-obsidian"
                >
                  <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
                  Întreabă direct: {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
