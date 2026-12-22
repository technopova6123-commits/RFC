import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {APIProvider, useMapsLibrary} from '@vis.gl/react-google-maps';
import {OUTLETS} from '../data/rfcData';

export interface MapsPhotoAttribution {
  displayName: string;
  uri?: string;
}

export interface MapsPlacePhoto {
  /** Kunci indeks stabil (bukan URL foto / resource name yang kedaluwarsa) */
  id: string;
  uri: string;
  widthPx: number;
  heightPx: number;
  googleMapsURI?: string;
  outletId: string;
  outletName: string;
  placeDisplayName: string;
  placeGoogleMapsURI?: string;
  attributions: MapsPhotoAttribution[];
}

export type PhotoSlotId =
  | 'hero'
  | 'dada'
  | 'paha-atas'
  | 'paha-bawah'
  | 'sayap'
  | 'paket-nasi'
  | 'nasi'
  | 'sambel-geprek'
  | 'outlet-babakan'
  | 'outlet-kademangan';

export interface PhotoSlotMeta {
  id: PhotoSlotId;
  label: string;
  group: 'Utama' | 'Menu' | 'Tambahan' | 'Outlet';
  /** Jika true, default otomatisnya memprioritaskan foto outlet terkait */
  preferredOutletId?: string;
}

export const PHOTO_SLOTS: PhotoSlotMeta[] = [
  {id: 'hero', label: 'Hero Utama', group: 'Utama'},
  {id: 'dada', label: 'Dada (Rp 8.000)', group: 'Menu'},
  {id: 'paha-atas', label: 'Paha Atas (Rp 8.000)', group: 'Menu'},
  {id: 'paha-bawah', label: 'Paha Bawah (Rp 8.000)', group: 'Menu'},
  {id: 'sayap', label: 'Sayap (Rp 8.000)', group: 'Menu'},
  {id: 'paket-nasi', label: 'Paket Nasi + Chicken (Rp 15.000)', group: 'Menu'},
  {id: 'nasi', label: 'Nasi Putih (Rp 4.000)', group: 'Tambahan'},
  {id: 'sambel-geprek', label: 'Sambel Geprek (Rp 3.500)', group: 'Tambahan'},
  {
    id: 'outlet-babakan',
    label: 'RFC Babakan',
    group: 'Outlet',
    preferredOutletId: 'outlet-babakan',
  },
  {
    id: 'outlet-kademangan',
    label: 'RFC Kademangan',
    group: 'Outlet',
    preferredOutletId: 'outlet-kademangan',
  },
];

const STORAGE_KEY = 'rfc_gmaps_slot_assignments_v1';

/**
 * Urutan indeks otomatis untuk membagi foto yang tersedia secara merata ke tiap slot.
 */
const DEFAULT_SLOT_INDEX: Record<PhotoSlotId, number> = {
  hero: 0,
  dada: 1,
  'paha-atas': 2,
  'paha-bawah': 3,
  sayap: 4,
  'paket-nasi': 5,
  nasi: 6,
  'sambel-geprek': 7,
  'outlet-babakan': 0,
  'outlet-kademangan': 0,
};

export type MapsPhotosStatus = 'idle' | 'loading' | 'ready' | 'empty' | 'error';

interface GoogleMapsPhotosContextValue {
  status: MapsPhotosStatus;
  photos: MapsPlacePhoto[];
  photosByOutlet: Record<string, MapsPlacePhoto[]>;
  assignments: Partial<Record<PhotoSlotId, string>>;
  errorMessage: string | null;
  getPhotoForSlot: (slotId: PhotoSlotId) => MapsPlacePhoto | null;
  assignPhotoToSlot: (slotId: PhotoSlotId, photoId: string) => void;
  resetAssignments: () => void;
  retry: () => void;
}

const DEFAULT_CONTEXT: GoogleMapsPhotosContextValue = {
  status: 'idle',
  photos: [],
  photosByOutlet: {},
  assignments: {},
  errorMessage: null,
  getPhotoForSlot: () => null,
  assignPhotoToSlot: () => {},
  resetAssignments: () => {},
  retry: () => {},
};

const GoogleMapsPhotosContext =
  createContext<GoogleMapsPhotosContextValue>(DEFAULT_CONTEXT);

export function useGoogleMapsPhotos(): GoogleMapsPhotosContextValue {
  return useContext(GoogleMapsPhotosContext);
}

function loadSavedAssignments(): Partial<Record<PhotoSlotId, string>> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: Partial<Record<PhotoSlotId, string>> = {};
    for (const slot of PHOTO_SLOTS) {
      const value = (parsed as Record<string, unknown>)[slot.id];
      if (typeof value === 'string' && value.length > 0) {
        clean[slot.id] = value;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function persistAssignments(next: Partial<Record<PhotoSlotId, string>>): void {
  try {
    if (Object.keys(next).length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Abaikan jika penyimpanan browser tidak tersedia
  }
}

const REQUEST_KEY = OUTLETS.filter((o) => Boolean(o.googleMapsQuery))
  .map((o) => `${o.id}:${o.googleMapsQuery}`)
  .join('|');

function isQuotaError(err: unknown): boolean {
  const text = String(err ?? '');
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceededError') ||
    text.includes('OverQuotaMapError') ||
    text.includes('429')
  );
}

function PlacesPhotoFetcher({children}: {children: ReactNode}) {
  const placesLib = useMapsLibrary('places');
  const [status, setStatus] = useState<MapsPhotosStatus>('loading');
  const [photos, setPhotos] = useState<MapsPlacePhoto[]>([]);
  const [photosByOutlet, setPhotosByOutlet] = useState<Record<string, MapsPlacePhoto[]>>({});
  const [assignments, setAssignments] = useState<Partial<Record<PhotoSlotId, string>>>(() =>
    loadSavedAssignments()
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  const runFetchKey = `${REQUEST_KEY}#${attempt}`;

  useEffect(() => {
    if (!placesLib) {
      return;
    }

    if (lastFetchedKeyRef.current === runFetchKey) {
      return;
    }

    let cancelled = false;

    const executeFetch = async () => {
      const targetOutlets = OUTLETS.filter((o) => Boolean(o.googleMapsQuery));
      const collected: MapsPlacePhoto[] = [];
      const grouped: Record<string, MapsPlacePhoto[]> = {};

      for (const outlet of targetOutlets) {
        if (!outlet.googleMapsQuery) continue;

        const {places} = await placesLib.Place.searchByText({
          textQuery: outlet.googleMapsQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'googleMapsURI', 'photos'],
          language: 'id',
          region: 'ID',
          maxResultCount: 3,
        });

        type PlaceResult = {
          displayName?: string | null;
          googleMapsURI?: string | null;
          photos?: Array<{
            getURI: (opts: {maxWidth?: number; maxHeight?: number}) => string;
            widthPx: number;
            heightPx: number;
            googleMapsURI?: string | null;
            authorAttributions?: Array<{
              displayName?: string | null;
              uri?: string | null;
            }> | null;
          }> | null;
        };

        const placeList = (places ?? []) as PlaceResult[];
        const matchedPlace =
          placeList.find((p) => {
            const name = (p.displayName ?? '').toLowerCase();
            return (
              name.includes('rizki') ||
              name.includes('rizky') ||
              name.includes('rfc') ||
              name.includes('fried chicken')
            );
          }) ?? null;

        if (!matchedPlace?.photos || matchedPlace.photos.length === 0) {
          grouped[outlet.id] = [];
          continue;
        }

        const outletPhotos: MapsPlacePhoto[] = [];
        // Ambil hingga 10 foto (maksimum yang dikembalikan Places API New per tempat)
        const maxPerOutlet = Math.min(matchedPlace.photos.length, 10);

        for (let idx = 0; idx < maxPerOutlet; idx += 1) {
          const photo = matchedPlace.photos[idx];
          const uri = photo.getURI({maxWidth: 960});
          if (!uri) continue;

          const attributions: MapsPhotoAttribution[] = (photo.authorAttributions ?? [])
            .filter((attr) => Boolean(attr.displayName))
            .map((attr) => ({
              displayName: attr.displayName ?? '',
              uri: attr.uri ?? undefined,
            }));

          const mappedPhoto: MapsPlacePhoto = {
            id: `${outlet.id}:${idx}`,
            uri,
            widthPx: photo.widthPx,
            heightPx: photo.heightPx,
            googleMapsURI: photo.googleMapsURI ?? matchedPlace.googleMapsURI ?? undefined,
            outletId: outlet.id,
            outletName: outlet.name,
            placeDisplayName: matchedPlace.displayName ?? outlet.name,
            placeGoogleMapsURI: matchedPlace.googleMapsURI ?? undefined,
            attributions,
          };

          outletPhotos.push(mappedPhoto);
          collected.push(mappedPhoto);
        }

        grouped[outlet.id] = outletPhotos;
      }

      if (cancelled) return;

      lastFetchedKeyRef.current = runFetchKey;
      setPhotos(collected);
      setPhotosByOutlet(grouped);
      setErrorMessage(null);
      setStatus(collected.length > 0 ? 'ready' : 'empty');
    };

    const startOrReuse = () => {
      if (inFlightRef.current && inFlightRef.current.key === runFetchKey) {
        return inFlightRef.current.promise;
      }

      setStatus('loading');
      setErrorMessage(null);

      const promise = executeFetch()
        .catch((err: unknown) => {
          if (cancelled) return;
          lastFetchedKeyRef.current = runFetchKey;
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            setErrorMessage(
              'Batas kuota permintaan Google Maps tercapai saat ini. Silakan coba lagi nanti.'
            );
          } else {
            setErrorMessage(
              'Foto Google Maps belum dapat dimuat saat ini. Periksa koneksi lalu coba lagi.'
            );
          }
          setStatus('error');
        })
        .finally(() => {
          if (inFlightRef.current?.key === runFetchKey) {
            inFlightRef.current = null;
          }
        });

      inFlightRef.current = {key: runFetchKey, promise};
      return promise;
    };

    void startOrReuse();

    return () => {
      cancelled = true;
    };
  }, [placesLib, runFetchKey]);

  const photoLookup = useMemo(() => {
    const map: Record<string, MapsPlacePhoto> = {};
    for (const p of photos) {
      map[p.id] = p;
    }
    return map;
  }, [photos]);

  const getPhotoForSlot = useCallback(
    (slotId: PhotoSlotId): MapsPlacePhoto | null => {
      if (photos.length === 0) return null;

      // 1. Jika pengguna sudah memilih manual untuk slot ini, gunakan pilihannya
      const assignedId = assignments[slotId];
      if (assignedId && photoLookup[assignedId]) {
        return photoLookup[assignedId];
      }

      // 2. Untuk slot outlet, utamakan foto milik outlet tersebut bila ada
      const meta = PHOTO_SLOTS.find((s) => s.id === slotId);
      if (meta?.preferredOutletId) {
        const ownPhotos = photosByOutlet[meta.preferredOutletId];
        if (ownPhotos && ownPhotos.length > 0) {
          return ownPhotos[0];
        }
      }

      // 3. Otomatis putar ulang (modulo) foto Google Maps yang tersedia agar semua kartu terisi
      const fallbackIdx = DEFAULT_SLOT_INDEX[slotId] ?? 0;
      return photos[fallbackIdx % photos.length] ?? photos[0];
    },
    [assignments, photoLookup, photos, photosByOutlet]
  );

  const assignPhotoToSlot = useCallback((slotId: PhotoSlotId, photoId: string) => {
    setAssignments((prev) => {
      const next = {...prev, [slotId]: photoId};
      persistAssignments(next);
      return next;
    });
  }, []);

  const resetAssignments = useCallback(() => {
    setAssignments({});
    persistAssignments({});
  }, []);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  return (
    <GoogleMapsPhotosContext.Provider
      value={{
        status,
        photos,
        photosByOutlet,
        assignments,
        errorMessage,
        getPhotoForSlot,
        assignPhotoToSlot,
        resetAssignments,
        retry,
      }}
    >
      {children}
    </GoogleMapsPhotosContext.Provider>
  );
}

export function GoogleMapsPhotosProvider({children}: {children: ReactNode}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <GoogleMapsPhotosContext.Provider
        value={{
          status: 'error',
          photos: [],
          photosByOutlet: {},
          assignments: {},
          errorMessage:
            'Kunci akses Google Maps belum tersedia. Foto outlet tetap dapat dibuka langsung melalui tombol Google Maps.',
          getPhotoForSlot: () => null,
          assignPhotoToSlot: () => {},
          resetAssignments: () => {},
          retry: () => {},
        }}
      >
        {children}
      </GoogleMapsPhotosContext.Provider>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="id"
      region="ID"
      libraries={['places']}
    >
      <PlacesPhotoFetcher>{children}</PlacesPhotoFetcher>
    </APIProvider>
  );
}
