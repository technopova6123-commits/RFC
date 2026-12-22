import {BRAND_DATA, buildWhatsAppUrl} from '../data/rfcData';
import {RfcLogoMark, WhatsAppIcon} from './Icons';

export function Footer() {
  return (
    <footer className="bg-[#2B1810] text-[#FFF8EE]">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8">
        {/* Call to action strip */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#FFF8EE]/12 pb-10 sm:flex-row sm:items-center">
          <div className="max-w-lg">
            <h2 className="text-balance font-display text-3xl font-bold leading-tight text-[#FFF8EE] sm:text-4xl">
              Siap pesan ayam hangat hari ini?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FFF8EE]/80 sm:text-base">
              Langsung chat WhatsApp kami untuk pilih potongan ayam, tambah nasi, atau sambel geprek favorit Anda.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(BRAND_DATA.heroDefaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#FFC62E] px-7 py-3.5 text-base font-bold text-[#2B1810] shadow-lg transition-all duration-150 hover:bg-[#FFD154] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8EE] sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Pesan via WhatsApp</span>
          </a>
        </div>

        {/* Footer metadata */}
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <RfcLogoMark className="h-10 w-10 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold leading-tight text-[#FFF8EE]">
                {BRAND_DATA.name} ({BRAND_DATA.shortName})
              </p>
              <p className="text-sm text-[#FFF8EE]/75">
                {BRAND_DATA.outletCountLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#FFF8EE]/85">
            <a
              href="#menu"
              className="whitespace-nowrap transition-colors hover:text-[#FFC62E]"
            >
              Menu
            </a>
            <a
              href="#keunggulan"
              className="whitespace-nowrap transition-colors hover:text-[#FFC62E]"
            >
              Keunggulan
            </a>
            <a
              href="#outlet"
              className="whitespace-nowrap transition-colors hover:text-[#FFC62E]"
            >
              Outlet
            </a>
            <a
              href={BRAND_DATA.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap tabular-nums text-[#FFC62E] transition-colors hover:text-[#FFD154]"
            >
              WA: {BRAND_DATA.whatsappDisplay}
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-[#FFF8EE]/60">
          © {new Date().getFullYear()} {BRAND_DATA.name}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
