import { ShieldCheck, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export type LegalTab = 'gdpr' | 'termeni' | null;

interface LegalModalProps {
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export default function LegalModal({ tab, onChangeTab }: LegalModalProps) {
  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tab === 'gdpr' ? 'Politică de Confidențialitate GDPR' : 'Termeni și Condiții'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
      onClick={() => onChangeTab(null)}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone bg-sheet p-5 text-ink-dark shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-stone pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brass-deep" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold">
              {tab === 'gdpr'
                ? 'Politică de Confidențialitate (GDPR)'
                : 'Termeni și Condiții de Utilizare'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onChangeTab(null)}
            aria-label="Închide fereastra legală"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone text-ink-muted hover:text-ink-dark"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex gap-2 border-b border-stone pb-3">
          <button
            type="button"
            onClick={() => onChangeTab('gdpr')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'gdpr' ? 'bg-obsidian text-white' : 'bg-linen text-ink-muted'
            }`}
          >
            Confidențialitate &amp; GDPR
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('termeni')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'termeni' ? 'bg-obsidian text-white' : 'bg-linen text-ink-muted'
            }`}
          >
            Termeni &amp; Condiții
          </button>
        </div>

        {tab === 'gdpr' ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <p className="rounded-xl bg-linen p-3 text-xs text-ink-dark">
              <strong>Notă Demo:</strong> Această pagină reprezintă o previzualizare de design.
              Formularul de programare funcționează exclusiv local în browser și nu transmite datele
              tale către un server terț.
            </p>
            <h3 className="font-display text-base font-semibold text-ink-dark">
              1. Operatorul de date &amp; Scopul prelucrării
            </h3>
            <p>
              Pe site-ul final GRL Barber (Iași), datele furnizate voluntar prin telefon, WhatsApp sau
              formularul de programare (nume, număr de telefon, serviciu și interval dorit) sunt
              prelucrate conform Regulamentului (UE) 2016/679 (GDPR) exclusiv pentru confirmarea și
              gestionarea programărilor în salon sau a înscrierilor la King Barber Academy.
            </p>
            <h3 className="font-display text-base font-semibold text-ink-dark">
              2. Temeiul legal &amp; Durata stocării
            </h3>
            <p>
              Temeiul legal îl reprezintă demersurile precontractuale la cererea clientului (Art. 6
              alin. 1 lit. b GDPR) și consimțământul explicit pentru module opționale (Art. 6 alin. 1
              lit. a GDPR, ex. Google Maps). Datele nu sunt vândute sau transferate către terți în
              scop publicitar.
            </p>
            <h3 className="font-display text-base font-semibold text-ink-dark">
              3. Drepturile tale GDPR
            </h3>
            <p>
              Ai dreptul de acces, rectificare, ștergere („dreptul de a fi uitat”), restricționare și
              opoziție, precum și dreptul de a depune o plângere la ANSPDCP. Contact rapid:{' '}
              <span className="font-semibold text-ink-dark">{SALON_INFO.phoneDisplay}</span>.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            <h3 className="font-display text-base font-semibold text-ink-dark">
              1. Statutul paginii demo
            </h3>
            <p>
              Acest site este un concept vizual redesenat pentru GRL Barber Iași. Prețurile și
              descrierile serviciilor reflectă informațiile publice ale salonului și pot fi
              actualizate oricând de administrator.
            </p>
            <h3 className="font-display text-base font-semibold text-ink-dark">
              2. Programări &amp; Anulări
            </h3>
            <p>
              Programările confirmate telefonic sau prin WhatsApp beneficiază de rezervare dedicată în
              scaun. În cazul întârzierilor mai mari de 10 minute, te rugăm să anunți telefonic la{' '}
              <span className="font-semibold text-ink-dark">{SALON_INFO.phoneDisplay}</span>.
            </p>
            <h3 className="font-display text-base font-semibold text-ink-dark">
              3. Protecția consumatorului (ANPC / SAL / SOL)
            </h3>
            <p>
              Pentru eventuale sesizări comerciale, consumatorii din România au acces la mecanismele
              ANPC privind soluționarea alternativă a litigiilor (SAL) și platforma europeană SOL.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
