import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function MobileActionBar() {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-obsidian/95 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 gap-2 pb-2">
        <a
          href={SALON_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-charcoal px-2 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
          <span>Sună</span>
        </a>
        <a
          href={SALON_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-charcoal px-2 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#5BD68D]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brass px-2 text-xs font-semibold text-obsidian"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Rezervă</span>
        </a>
      </div>
    </div>
  );
}
