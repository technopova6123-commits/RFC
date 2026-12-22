import {ExternalLink} from 'lucide-react';
import type {MapsPlacePhoto} from './GoogleMapsPhotosProvider';

interface PhotoAttributionProps {
  photo: MapsPlacePhoto;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Menampilkan atribusi kontributor wajib untuk setiap foto dari Google Maps Places API.
 */
export function PhotoAttribution({
  photo,
  tone = 'light',
  className = '',
}: PhotoAttributionProps) {
  const textColor = tone === 'dark' ? 'text-[#FFF8EE]/80' : 'text-[#5A3A2C]';
  const linkColor =
    tone === 'dark'
      ? 'text-[#FFC62E] hover:text-[#FFD154]'
      : 'text-[#C4161C] hover:text-[#9E1015]';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs leading-snug ${textColor} ${className}`}
    >
      <span className="min-w-0 truncate">
        Foto Google Maps
        {photo.attributions.length > 0 && (
          <>
            {' · '}
            {photo.attributions.map((attr, idx) => (
              <span key={`${photo.id}-attr-${idx}`}>
                {idx > 0 && ', '}
                {attr.uri ? (
                  <a
                    href={attr.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-2 ${linkColor}`}
                  >
                    {attr.displayName}
                  </a>
                ) : (
                  attr.displayName
                )}
              </span>
            ))}
          </>
        )}
      </span>

      {(photo.googleMapsURI || photo.placeGoogleMapsURI) && (
        <a
          href={photo.googleMapsURI || photo.placeGoogleMapsURI}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex shrink-0 items-center gap-1 font-semibold underline underline-offset-2 ${linkColor}`}
        >
          <span>Maps</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
