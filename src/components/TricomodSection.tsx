import { Check, ChevronDown, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { TRICOMOD_BENEFITS, TRICOMOD_PRODUCTS } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

export default function TricomodSection() {
  const [openId, setOpenId] = useState<string>(TRICOMOD_PRODUCTS[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="tricomod"
      ref={ref}
      className="border-b border-white/10 bg-obsidian py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 reveal-block ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal px-3 py-1 text-xs font-medium text-[#DFBC7E]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Îngrijire profesională în salon &amp; acasă</span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Produsele TRICOMOD for Man
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#D6CFC3]">
            TRICOMOD for Man este gama profesională folosită și recomandată la GRL Barber – creată
            pentru rutina completă de îngrijire a părului și bărbii, cu texturi plăcute și finisaj
            natural, fără aspect „lipit”.
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
            {TRICOMOD_BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-[#E5DFD5]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Product Index Accordion */}
        <div className="rounded-2xl border border-white/15 bg-charcoal p-4 sm:p-6 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              Ce găsești în gama TRICOMOD (7 produse)
            </h3>
            <span className="text-xs text-[#C7C0B5]">Testate în salon</span>
          </div>

          <div className="divide-y divide-white/10">
            {TRICOMOD_PRODUCTS.map((prod) => {
              const isOpen = openId === prod.id;
              return (
                <div key={prod.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : prod.id)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-3 py-2 text-left transition-colors hover:text-[#DFBC7E]"
                  >
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-base font-semibold text-white">
                        {prod.name}
                      </span>
                      <span className="text-xs font-medium text-[#DFBC7E]">{prod.role}</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#C7C0B5] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#DFBC7E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-3 pr-6 text-sm leading-relaxed text-[#D6CFC3]">
                      {prod.description}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
