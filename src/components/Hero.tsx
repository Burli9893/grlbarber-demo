import { ArrowDownRight, Calendar, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { PARTNER_BRANDS, SALON_INFO } from '../data/salonData';
import { LiveScheduleStatus } from '../utils/schedule';
import AmbientCanvas from './AmbientCanvas';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
}

export default function Hero({ scheduleStatus }: HeroProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: ny * 8 });
  }

  return (
    <section
      id="acasa"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden border-b border-white/10 bg-obsidian"
    >
      <AmbientCanvas />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-charcoal/90 px-3.5 py-1.5 text-xs text-[#E5DFD5]">
            <span
              className={`h-2 w-2 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-[#C48C3F]'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold text-white">{scheduleStatus.statusLabel}</span>
            <span className="text-[#B8B0A4]">· {scheduleStatus.detailLabel}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {SALON_INFO.heroHeadline}
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#D6CFC3] sm:text-lg">
            {SALON_INFO.heroStory}
          </p>

          <p className="mt-4 font-display text-lg italic text-[#DFBC7E]">
            {SALON_INFO.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Rezervă telefonic · {SALON_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-charcoal px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-brass/70 hover:bg-[#2A2723] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#DFBC7E]" aria-hidden="true" />
              <span>Scrie pe WhatsApp</span>
            </a>

            <a
              href="#servicii"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-[#E5DFD5] transition-colors hover:text-white sm:w-auto"
            >
              <span>Vezi tarifele</span>
              <ArrowDownRight className="h-4 w-4 text-brass" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="space-y-1 text-xs text-[#C7C0B5]">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-white">
                <MapPin className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>Bd. Nicolae Iorga nr. 22, Iași (vis-à-vis Kaufland Nicolina)</span>
              </p>
              <p className="inline-flex items-center gap-2 pl-6">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-brass" aria-hidden="true" />
                <span>Fondat în Iași · King Barber Shop (2021) &amp; Academy (2025)</span>
              </p>
            </div>

            <img
              src="./images/semnatura-alb.png"
              alt="Semnătura Dragoș Gîrlea"
              width={160}
              height={57}
              className="h-12 w-auto opacity-90"
            />
          </div>
        </div>

        {/* Right Editorial Portrait Composition */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md rounded-2xl border border-white/15 bg-charcoal p-4 pb-0 shadow-2xl">
            <div
              className="relative flex items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#26231F] to-[#151412] pt-6"
              style={{
                transform: `translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.4}px, 0)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src="./images/ink-hands.png"
                alt=""
                aria-hidden="true"
                width={555}
                height={254}
                className="pointer-events-none absolute bottom-4 left-1/2 w-[108%] max-w-none -translate-x-1/2 opacity-15 invert"
              />
              <img
                src="./images/dragos-cutout.png"
                alt="Dragoș Gîrlea — Fondator GRL Barber Iași"
                width={540}
                height={809}
                className="relative z-10 h-[380px] w-auto object-contain object-bottom sm:h-[440px]"
                style={{
                  transform: `translate3d(${-tilt.x * 0.6}px, ${-tilt.y * 0.4}px, 0)`,
                  transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 py-3.5 text-xs text-[#D6CFC3]">
              <span>
                Barber: <strong className="font-semibold text-white">{SALON_INFO.founderName}</strong>
              </span>
              <span className="tabular-nums-clean text-[#DFBC7E]">L–V · 09:00 – 19:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Brands Smooth Marquee */}
      <div
        aria-label="Branduri profesionale folosite în salon"
        className="marquee-wrap relative border-t border-white/10 bg-charcoal/80 py-4"
      >
        <div className="marquee-track items-center gap-12 px-6">
          {[...PARTNER_BRANDS, ...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
            <div key={`${brand.name}-${idx}`} className="flex shrink-0 items-center gap-3 opacity-80 transition-opacity hover:opacity-100">
              <img
                src={brand.src}
                alt={brand.name}
                width={64}
                height={64}
                loading="lazy"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
