import { useState } from 'react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-sage-tint text-on-sage-tint flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            photo_library
          </span>
        </div>
        <p className="font-title text-title-md text-light-on-surface">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
