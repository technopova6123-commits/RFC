import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function BrandImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: BrandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5E9D6] via-[#FFF8EE] to-[#F2DEC2] text-[#5A3A2C] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4161C]/10 text-[#C4161C]">
          <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="font-display text-sm font-semibold tracking-tight text-[#2B1810]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5E9D6] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
