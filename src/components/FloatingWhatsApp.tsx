import {BRAND_DATA, buildWhatsAppUrl} from '../data/rfcData';
import {WhatsAppIcon} from './Icons';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(BRAND_DATA.heroDefaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan via WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 min-w-[56px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-sm font-bold text-white shadow-xl shadow-[#2B1810]/25 transition-all duration-150 hover:scale-[1.03] hover:bg-[#166534] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC62E] sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
