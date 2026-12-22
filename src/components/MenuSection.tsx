import {useState} from 'react';
import {
  Drumstick,
  Flame,
  ImagePlus,
  Package,
  RefreshCw,
  Utensils,
} from 'lucide-react';
import {
  ADD_ON_ITEMS,
  buildWhatsAppUrl,
  MENU_ITEMS,
  type AddOnItem,
  type MenuCategory,
  type MenuItem,
} from '../data/rfcData';
import {
  useGoogleMapsPhotos,
  type MapsPlacePhoto,
  type PhotoSlotId,
} from './GoogleMapsPhotosProvider';
import {WhatsAppIcon} from './Icons';
import {PhotoAttribution} from './PhotoAttribution';
import {PhotoPickerSheet} from './PhotoPickerSheet';

type FilterValue = 'semua' | MenuCategory;

const FILTER_OPTIONS: {value: FilterValue; label: string}[] = [
  {value: 'semua', label: 'Semua Menu'},
  {value: 'satuan', label: 'Potongan Ayam'},
  {value: 'paket', label: 'Paket Box'},
];

function MenuItemVisualIcon({id}: {id: string}) {
  if (id === 'paket-nasi') {
    return <Package className="h-7 w-7" aria-hidden="true" />;
  }
  return <Drumstick className="h-7 w-7" aria-hidden="true" />;
}

function AddOnVisualIcon({id}: {id: string}) {
  if (id === 'sambel-geprek') {
    return <Flame className="h-6 w-6" aria-hidden="true" />;
  }
  return <Utensils className="h-6 w-6" aria-hidden="true" />;
}

function MenuCard({
  item,
  wide = false,
  photo,
  isLoading,
}: {
  item: MenuItem;
  wide?: boolean;
  photo: MapsPlacePhoto | null;
  isLoading: boolean;
}) {
  const isBox = item.category === 'paket';
  const imageSrc = item.customImageUrl ?? photo?.uri ?? null;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border border-[#2B1810]/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2B1810]/8 ${
        wide ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Photo area: custom user photo -> live Google Maps photo -> loading skeleton -> clean brand fallback */}
      {imageSrc ? (
        <div
          className={`flex shrink-0 flex-col bg-[#F5E9D6] ${
            wide ? 'lg:w-[50%]' : 'w-full'
          }`}
        >
          <div
            className={`relative aspect-[4/3] w-full overflow-hidden ${
              wide ? 'lg:aspect-auto lg:flex-1 lg:min-h-[260px]' : ''
            }`}
          >
            <img
              src={imageSrc}
              alt={
                item.customImageUrl
                  ? item.name
                  : `Foto ${photo?.placeDisplayName ?? 'RFC'} dari Google Maps untuk menu ${item.name}`
              }
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          {!item.customImageUrl && photo && (
            <div className="border-t border-[#2B1810]/8 bg-[#FAF3E8] px-4 py-2">
              <PhotoAttribution photo={photo} tone="light" />
            </div>
          )}
        </div>
      ) : isLoading ? (
        <div
          className={`aspect-[4/3] w-full shrink-0 animate-pulse bg-[#F5E9D6] ${
            wide ? 'lg:aspect-auto lg:min-h-[260px] lg:w-[50%]' : ''
          }`}
          aria-hidden="true"
        />
      ) : (
        <div
          className={`flex items-center justify-between gap-4 px-5 py-5 sm:px-6 ${
            isBox
              ? 'bg-[#C4161C] text-[#FFF8EE]'
              : 'bg-[#FFC62E] text-[#2B1810]'
          } ${wide ? 'lg:w-[42%] lg:flex-col lg:items-start lg:justify-between lg:p-6' : ''}`}
        >
          <div className="flex items-center gap-3.5 lg:flex-col lg:items-start">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                isBox
                  ? 'bg-[#FFC62E] text-[#2B1810]'
                  : 'bg-[#FFF8EE]/85 text-[#C4161C]'
              }`}
            >
              <MenuItemVisualIcon id={item.id} />
            </div>
            <div>
              <p
                className={`text-xs font-bold tracking-wide ${
                  isBox ? 'text-[#FFC62E]' : 'text-[#5A3A2C]'
                }`}
              >
                {item.categoryLabel}
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                {item.name}
              </h3>
            </div>
          </div>

          <span className="shrink-0 font-display text-2xl font-bold tabular-nums">
            {item.price}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {(imageSrc || isLoading) && (
          <>
            <p className="text-xs font-semibold tracking-wide text-[#C4161C]">
              {item.categoryLabel}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold leading-snug text-[#2B1810]">
              {item.name}
            </h3>
          </>
        )}

        <p
          className={`text-sm leading-relaxed text-[#5A3A2C] sm:text-[15px] ${
            imageSrc || isLoading ? 'mt-2' : ''
          }`}
        >
          {item.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-4 border-t border-[#2B1810]/10 pt-4">
            <div>
              <span className="block text-xs font-medium text-[#5A3A2C]">Harga</span>
              <span className="font-display text-xl font-bold tabular-nums text-[#2B1810]">
                {item.price}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(item.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C4161C] px-4 py-2.5 text-sm font-bold text-[#FFF8EE] transition-all duration-150 hover:bg-[#9E1015] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1810]"
              aria-label={`Pesan ${item.name} via WhatsApp`}
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Pesan</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function AddOnCard({
  addon,
  photo,
  isLoading,
}: {
  addon: AddOnItem;
  photo: MapsPlacePhoto | null;
  isLoading: boolean;
}) {
  const imageSrc = addon.customImageUrl ?? photo?.uri ?? null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#2B1810]/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2B1810]/8 sm:flex-row">
      {imageSrc ? (
        <div className="flex w-full shrink-0 flex-col bg-[#F5E9D6] sm:w-48 md:w-52">
          <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:flex-1 sm:min-h-[160px]">
            <img
              src={imageSrc}
              alt={
                addon.customImageUrl
                  ? addon.name
                  : `Foto ${photo?.placeDisplayName ?? 'RFC'} dari Google Maps untuk menu ${addon.name}`
              }
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          {!addon.customImageUrl && photo && (
            <div className="border-t border-[#2B1810]/8 bg-[#FAF3E8] px-3 py-1.5">
              <PhotoAttribution photo={photo} tone="light" />
            </div>
          )}
        </div>
      ) : isLoading ? (
        <div
          className="aspect-[4/3] w-full shrink-0 animate-pulse bg-[#F5E9D6] sm:aspect-auto sm:min-h-[160px] sm:w-48 md:w-52"
          aria-hidden="true"
        />
      ) : (
        <div
          className={`flex items-center justify-center gap-3 px-5 py-5 sm:w-36 sm:flex-col ${
            addon.id === 'sambel-geprek'
              ? 'bg-[#C4161C] text-[#FFC62E]'
              : 'bg-[#F5E9D6] text-[#C4161C]'
          }`}
        >
          <AddOnVisualIcon id={addon.id} />
          <span className="font-display text-lg font-bold tabular-nums sm:text-center">
            {addon.price}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wide text-[#C4161C]">
          Tambahan
        </p>
        <h4 className="mt-1 font-display text-xl font-bold leading-snug text-[#2B1810]">
          {addon.name}
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5A3A2C]">
          {addon.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[#2B1810]/10 pt-3.5">
            <span className="font-display text-xl font-bold tabular-nums text-[#2B1810]">
              {addon.price}
            </span>
            <a
              href={buildWhatsAppUrl(addon.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFC62E] px-4 py-2 text-sm font-bold text-[#2B1810] transition-all duration-150 hover:bg-[#FFD154] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
              aria-label={`Pesan ${addon.name} via WhatsApp`}
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Pesan</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('semua');
  const [pickerOpen, setPickerOpen] = useState(false);

  const {status, errorMessage, getPhotoForSlot, retry} = useGoogleMapsPhotos();
  const isLoading = status === 'loading';

  const visibleItems =
    activeFilter === 'semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="menu"
      className="bg-[#FFF8EE] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-balance font-display text-[clamp(2rem,4.5vw,2.75rem)] font-bold leading-tight text-[#2B1810]">
              Menu Favorit
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#5A3A2C]">
              Semua potongan ayam Rp 8.000, Paket Nasi + Chicken (box) Rp 15.000. Sambel geprek tersedia terpisah Rp 3.500.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div
              className="inline-flex w-full items-center gap-1 rounded-2xl bg-[#F5E9D6] p-1 sm:w-auto"
              role="tablist"
              aria-label="Filter kategori menu"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.value)}
                    className={`min-h-[44px] flex-1 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C] sm:flex-initial sm:px-4 ${
                      isActive
                        ? 'bg-[#C4161C] text-[#FFF8EE] shadow-sm'
                        : 'text-[#5A3A2C] hover:text-[#2B1810]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[#2B1810]/15 bg-white px-4 py-2 text-sm font-bold text-[#2B1810] transition-colors hover:bg-[#F5E9D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]"
            >
              <ImagePlus className="h-4 w-4 shrink-0 text-[#C4161C]" aria-hidden="true" />
              <span>Atur Foto</span>
            </button>
          </div>
        </div>

        {(status === 'error' || status === 'empty') && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2B1810]/12 bg-white px-4 py-3 text-sm text-[#5A3A2C]">
            <p className="min-w-0 flex-1">
              {status === 'empty'
                ? 'Google Maps belum mengembalikan foto publik untuk outlet RFC di Setu. Menampilkan kartu menu tanpa foto.'
                : errorMessage ?? 'Foto Google Maps belum dapat dimuat saat ini.'}
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#F5E9D6] px-3.5 py-1.5 text-xs font-bold text-[#2B1810] transition-colors hover:bg-[#EADBC2]"
            >
              <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              wide={activeFilter === 'semua' && Boolean(item.featured)}
              photo={getPhotoForSlot(item.id as PhotoSlotId)}
              isLoading={isLoading}
            />
          ))}
        </div>

        {/* Menu Tambahan / Pelengkap */}
        <div className="mt-12">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-bold text-[#2B1810] sm:text-3xl">
              Tambahan &amp; Pelengkap
            </h3>
            <p className="text-sm text-[#5A3A2C]">
              Cocok dipadukan dengan semua potongan ayam dan paket box RFC
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {ADD_ON_ITEMS.map((addon) => (
              <AddOnCard
                key={addon.id}
                addon={addon}
                photo={getPhotoForSlot(addon.id as PhotoSlotId)}
                isLoading={isLoading}
              />
            ))}
          </div>
        </div>
      </div>

      <PhotoPickerSheet
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
      />
    </section>
  );
}
