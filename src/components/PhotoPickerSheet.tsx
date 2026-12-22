import {useEffect, useState} from 'react';
import {Check, RefreshCw, RotateCcw, X} from 'lucide-react';
import {
  PHOTO_SLOTS,
  useGoogleMapsPhotos,
  type PhotoSlotId,
} from './GoogleMapsPhotosProvider';

interface PhotoPickerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlotId?: PhotoSlotId;
}

export function PhotoPickerSheet({
  isOpen,
  onClose,
  initialSlotId = 'hero',
}: PhotoPickerSheetProps) {
  const {
    status,
    photos,
    assignments,
    errorMessage,
    getPhotoForSlot,
    assignPhotoToSlot,
    resetAssignments,
    retry,
  } = useGoogleMapsPhotos();

  const [activeSlotId, setActiveSlotId] = useState<PhotoSlotId>(initialSlotId);

  useEffect(() => {
    if (isOpen) {
      setActiveSlotId(initialSlotId);
    }
  }, [isOpen, initialSlotId]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSlot = PHOTO_SLOTS.find((s) => s.id === activeSlotId) ?? PHOTO_SLOTS[0];
  const currentPhoto = getPhotoForSlot(activeSlotId);
  const manualCount = Object.keys(assignments).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2B1810]/70 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Atur foto Google Maps per menu"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#FFF8EE] text-[#2B1810] shadow-2xl sm:max-h-[85vh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-[#2B1810]/20" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#2B1810]/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-[#2B1810] sm:text-2xl">
              Atur Foto Google Maps
            </h2>
            <p className="mt-0.5 text-sm text-[#5A3A2C]">
              Pilih bagian lalu ketuk foto asli RFC yang ingin dipasang.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengatur foto"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#5A3A2C] transition-colors hover:bg-[#F5E9D6] hover:text-[#2B1810]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Slot Selector Strip */}
        <div className="border-b border-[#2B1810]/10 bg-white px-5 py-3 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {PHOTO_SLOTS.map((slot) => {
              const isSelected = slot.id === activeSlotId;
              const isCustom = Boolean(assignments[slot.id]);
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setActiveSlotId(slot.id)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-[#C4161C] text-[#FFF8EE] shadow-sm'
                      : 'bg-[#F5E9D6] text-[#5A3A2C] hover:text-[#2B1810]'
                  }`}
                >
                  <span>{slot.label}</span>
                  {isCustom && (
                    <span
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-[#FFC62E]' : 'text-[#C4161C]'
                      }`}
                    >
                      · Dipilih
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Options Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-[#2B1810]">
              Pilih foto untuk:{' '}
              <span className="font-display text-base text-[#C4161C]">
                {activeSlot.label}
              </span>
            </p>
            {status === 'ready' && (
              <span className="text-xs font-medium text-[#5A3A2C] tabular-nums">
                {photos.length} foto tersedia dari Google Maps
              </span>
            )}
          </div>

          {status === 'loading' && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-[#F5E9D6]"
                />
              ))}
            </div>
          )}

          {status === 'ready' && photos.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo, idx) => {
                const isActive = currentPhoto?.id === photo.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => assignPhotoToSlot(activeSlotId, photo.id)}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 text-left transition-all ${
                      isActive
                        ? 'border-[#C4161C] bg-white shadow-md ring-2 ring-[#FFC62E]'
                        : 'border-[#2B1810]/10 bg-white hover:border-[#C4161C]/50'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5E9D6]">
                      <img
                        src={photo.uri}
                        alt={`Pilihan foto ${idx + 1} dari ${photo.outletName}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      {isActive && (
                        <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#C4161C] text-[#FFF8EE] shadow">
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="px-3 py-2">
                      <p className="truncate text-xs font-bold text-[#2B1810]">
                        {photo.outletName}
                      </p>
                      <p className="truncate text-[11px] text-[#5A3A2C]">
                        Foto #{idx + 1}
                        {photo.attributions[0]?.displayName
                          ? ` · ${photo.attributions[0].displayName}`
                          : ''}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {status === 'empty' && (
            <div className="rounded-2xl border border-[#2B1810]/12 bg-white px-5 py-10 text-center">
              <p className="font-display text-lg font-bold text-[#2B1810]">
                Belum ada foto yang dikembalikan Google Maps
              </p>
              <p className="mt-1.5 text-sm text-[#5A3A2C]">
                Pastikan outlet RFC memiliki foto publik di Google Maps, lalu coba muat ulang.
              </p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C4161C] px-4 py-2 text-sm font-bold text-[#FFF8EE] hover:bg-[#9E1015]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Muat Ulang</span>
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="rounded-2xl border border-[#2B1810]/12 bg-white px-5 py-10 text-center">
              <p className="font-display text-lg font-bold text-[#2B1810]">
                Gagal memuat foto Google Maps
              </p>
              <p className="mt-1.5 text-sm text-[#5A3A2C]">
                {errorMessage ?? 'Silakan coba muat ulang beberapa saat lagi.'}
              </p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C4161C] px-4 py-2 text-sm font-bold text-[#FFF8EE] hover:bg-[#9E1015]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2B1810]/10 bg-white px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={resetAssignments}
            disabled={manualCount === 0}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-bold text-[#5A3A2C] transition-colors hover:bg-[#F5E9D6] hover:text-[#2B1810] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Kembalikan Otomatis</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#C4161C] px-6 py-2 text-sm font-bold text-[#FFF8EE] transition-colors hover:bg-[#9E1015]"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
