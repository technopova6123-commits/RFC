import {useEffect, useState} from 'react';
import {BRAND_DATA, buildWhatsAppUrl} from '../data/rfcData';
import {RfcLogoMark} from './Icons';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-[#2B1810]/10 bg-[#FFF8EE]/95 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-[#FFF8EE]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#beranda"
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
          aria-label="Beranda Rizki Fried Chicken"
        >
          <RfcLogoMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#2B1810] sm:text-xl">
            {BRAND_DATA.shortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="flex items-center gap-4 text-sm font-semibold text-[#5A3A2C] sm:gap-7"
          aria-label="Navigasi utama"
        >
          <a
            href="#menu"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 border-transparent px-1 transition-colors duration-150 hover:border-[#C4161C] hover:text-[#C4161C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
          >
            Menu
          </a>
          <a
            href="#outlet"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 border-transparent px-1 transition-colors duration-150 hover:border-[#C4161C] hover:text-[#C4161C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
          >
            Outlet
          </a>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="shrink-0">
          <a
            href={buildWhatsAppUrl(BRAND_DATA.heroDefaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#C4161C] px-4 py-2 text-sm font-bold text-[#FFF8EE] shadow-sm transition-all duration-150 hover:bg-[#9E1015] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1810] sm:px-5"
          >
            Pesan
          </a>
        </div>
      </div>
    </header>
  );
}
