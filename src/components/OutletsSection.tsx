import {useState} from 'react';
import {Clock, ExternalLink, MapPin} from 'lucide-react';
import {OUTLETS} from '../data/rfcData';
import {
  useGoogleMapsPhotos,
  type PhotoSlotId,
} from './GoogleMapsPhotosProvider';
import {PhotoAttribution} from './PhotoAttribution';

export function OutletsSection() {
  const [noticeOutletId, setNoticeOutletId] = useState<string | null>(null);
  const {getPhotoForSlot} = useGoogleMapsPhotos();

  return (
    <section
      id="outlet"
      className="bg-[#FFF8EE] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance font-display text-[clamp(2rem,4.5vw,2.75rem)] font-bold leading-tight text-[#2B1810]">
            3 Outlet Kami
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#5A3A2C]">
            Kunjungi outlet Rizki Fried Chicken terdekat di Tangerang Selatan. Cek jam buka dan petunjuk arah melalui Google Maps.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {OUTLETS.map((outlet) => {
            const hasValidMaps = Boolean(outlet.mapsUrl);
            const showNotice = noticeOutletId === outlet.id;
            const outletPhoto = outlet.isPlaceholder
              ? null
              : getPhotoForSlot(outlet.id as PhotoSlotId);

            return (
              <article
                key={outlet.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#2B1810]/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2B1810]/8"
              >
                {outletPhoto && (
                  <div className="border-b border-[#2B1810]/10 bg-[#F5E9D6]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={outletPhoto.uri}
                        alt={`Foto asli ${outlet.name} dari Google Maps`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="bg-[#FAF3E8] px-4 py-2">
                      <PhotoAttribution photo={outletPhoto} tone="light" />
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold tracking-wide text-[#C4161C]">
                    {outlet.numberLabel} · {outlet.area}
                  </p>

                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#2B1810]">
                    {outlet.name}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm text-[#5A3A2C]">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#C4161C]"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed text-[#2B1810]">{outlet.address}</p>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#C4161C]"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        {outlet.hours.map((line) => (
                          <p key={`${outlet.id}-${line.days}`} className="leading-snug">
                            <span className="font-semibold text-[#2B1810]">
                              {line.days}:
                            </span>{' '}
                            <span className="tabular-nums">{line.time}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    {hasValidMaps ? (
                      <a
                        href={outlet.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#FFC62E] px-5 py-3 text-sm font-bold text-[#2B1810] transition-all duration-150 hover:bg-[#FFD154] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
                      >
                        <span>Buka Maps</span>
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setNoticeOutletId(showNotice ? null : outlet.id)
                          }
                          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[#2B1810]/15 bg-[#F5E9D6] px-5 py-3 text-sm font-bold text-[#2B1810] transition-colors duration-150 hover:bg-[#EADBC2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
                        >
                          <span>Buka Maps</span>
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                        {showNotice && (
                          <p className="mt-2.5 text-center text-xs leading-relaxed text-[#5A3A2C]">
                            Link Maps outlet ini belum diisi. Perbarui data outlet ketiga di file konfigurasi data.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
