import {ArrowDown, ExternalLink, MapPin} from 'lucide-react';
import {BRAND_DATA, buildWhatsAppUrl} from '../data/rfcData';
import {useGoogleMapsPhotos} from './GoogleMapsPhotosProvider';
import {WhatsAppIcon} from './Icons';
import {PhotoAttribution} from './PhotoAttribution';

function HeroPriceBoard() {
  const highlights = [
    {label: 'Semua Potongan Ayam', price: 'Rp 8.000', note: 'Dada · Paha Atas · Paha Bawah · Sayap'},
    {label: 'Paket Nasi + Chicken', price: 'Rp 15.000', note: 'Kemasan box praktis'},
    {label: 'Nasi Putih', price: 'Rp 4.000', note: 'Porsi tambahan hangat'},
    {label: 'Sambel Geprek', price: 'Rp 3.500', note: 'Terpisah dalam cup'},
  ];

  return (
    <div className="relative rounded-3xl bg-[#FFF8EE] p-6 text-[#2B1810] shadow-2xl shadow-[#2B1810]/30 ring-4 ring-[#FFF8EE]/20 sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#2B1810]/12 pb-4">
        <h2 className="font-display text-2xl font-bold text-[#C4161C]">
          Daftar Harga RFC
        </h2>
        <span className="text-xs font-semibold text-[#5A3A2C]">
          Setu, Tangsel
        </span>
      </div>

      <ul className="divide-y divide-[#2B1810]/10">
        {highlights.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between gap-4 py-3.5 last:pb-1"
          >
            <div className="min-w-0">
              <p className="font-display text-lg font-bold leading-snug text-[#2B1810]">
                {row.label}
              </p>
              <p className="text-xs text-[#5A3A2C]">{row.note}</p>
            </div>
            <span className="shrink-0 font-display text-xl font-bold tabular-nums text-[#C4161C]">
              {row.price}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-[#2B1810]/10 pt-4">
        <a
          href={BRAND_DATA.sharedMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5E9D6] px-4 py-2 text-sm font-bold text-[#2B1810] transition-colors hover:bg-[#EADBC2]"
        >
          <MapPin className="h-4 w-4 shrink-0 text-[#C4161C]" aria-hidden="true" />
          <span>Buka Google Maps RFC</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function HeroSection() {
  const {status, getPhotoForSlot} = useGoogleMapsPhotos();
  const heroPhoto = status === 'ready' ? getPhotoForSlot('hero') : null;

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#C4161C] text-[#FFF8EE]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="flex flex-col items-start lg:col-span-6">
            <p className="animate-rfc-rise text-sm font-semibold tracking-wide text-[#FFC62E]">
              {BRAND_DATA.name} · {BRAND_DATA.outletCountLabel}
            </p>

            <h1 className="animate-rfc-rise rfc-delay-1 mt-3 text-balance font-display text-[clamp(2.35rem,7vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[#FFF8EE]">
              {BRAND_DATA.heroHeadline}
            </h1>

            <p className="animate-rfc-rise rfc-delay-2 mt-4 max-w-xl text-base leading-relaxed text-[#FFF8EE]/90 sm:text-lg">
              {BRAND_DATA.heroDescription}
            </p>

            <div className="animate-rfc-rise rfc-delay-3 mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
              <a
                href={buildWhatsAppUrl(BRAND_DATA.heroDefaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#FFC62E] px-7 py-3.5 text-base font-bold text-[#2B1810] shadow-lg shadow-[#2B1810]/20 transition-all duration-150 hover:bg-[#FFD154] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8EE] sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#menu"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold text-[#FFF8EE] underline decoration-[#FFC62E]/70 decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#FFC62E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC62E] sm:justify-start"
              >
                <span>Lihat Menu</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Real Google Maps Photo OR Clean Price Board (Zero AI imagery) */}
          <div className="animate-rfc-pop rfc-delay-2 lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                className="absolute -inset-2 -rotate-2 rounded-[28px] bg-[#FFC62E] sm:-inset-3 sm:rounded-[34px]"
                aria-hidden="true"
              />
              {heroPhoto ? (
                <div className="relative overflow-hidden rounded-3xl bg-[#2B1810] shadow-2xl shadow-[#2B1810]/35 ring-4 ring-[#FFF8EE]/20">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#3B2117]">
                    <img
                      src={heroPhoto.uri}
                      alt={`Foto asli ${heroPhoto.placeDisplayName} dari Google Maps`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-[#FFF8EE]/10 bg-[#2B1810] px-4 py-2.5">
                    <PhotoAttribution photo={heroPhoto} tone="dark" />
                  </div>
                </div>
              ) : status === 'loading' ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#9E1015] shadow-2xl shadow-[#2B1810]/35 ring-4 ring-[#FFF8EE]/20">
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-[#FFF8EE]/85">
                    <MapPin className="h-8 w-8 text-[#FFC62E]" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">
                      Memuat foto asli RFC dari Google Maps…
                    </p>
                  </div>
                </div>
              ) : (
                <HeroPriceBoard />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth curved wave transition to cream background */}
      <div className="relative -mb-px w-full leading-none text-[#FFF8EE]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-full sm:h-12 lg:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C240 74 480 74 720 40C960 6 1200 6 1440 44V72H0V32Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
