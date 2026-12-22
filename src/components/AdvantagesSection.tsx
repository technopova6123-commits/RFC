import {Flame, MapPin, Wallet} from 'lucide-react';
import {ADVANTAGES, type AdvantageItem} from '../data/rfcData';

function AdvantageIcon({icon}: {icon: AdvantageItem['icon']}) {
  const iconClass = 'h-6 w-6';
  switch (icon) {
    case 'flame':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={iconClass} aria-hidden="true" />;
  }
}

export function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      className="border-y border-[#2B1810]/8 bg-[#F5E9D6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-balance font-display text-[clamp(2rem,4.5vw,2.75rem)] font-bold leading-tight text-[#2B1810]">
              Kenapa Pilih RFC?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A3A2C]">
              Sederhana saja: ayam hangat yang renyah, mudah dijangkau, dan pas untuk kebutuhan makan sehari-hari.
            </p>
          </div>

          <div className="divide-y divide-[#2B1810]/12 lg:col-span-8">
            {ADVANTAGES.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-5 py-6 first:pt-0 last:pb-0 sm:gap-6 sm:py-7"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFC62E] text-[#2B1810] shadow-sm">
                  <AdvantageIcon icon={item.icon} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-sm font-bold tabular-nums text-[#C4161C]">
                      {item.index}.
                    </span>
                    <h3 className="font-display text-2xl font-bold leading-snug text-[#2B1810]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 max-w-xl text-base leading-relaxed text-[#5A3A2C]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
