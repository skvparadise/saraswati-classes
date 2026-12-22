import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  fallbackLabel = 'Saraswati Classes Campus Preview',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E8EEF6] ${aspectClassName} ${containerClassName}`}
    >
      {!loaded && !failed && (
        <div className="media-skeleton absolute inset-0" aria-hidden="true" />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#173B72] via-[#1E4B8E] to-[#2459A6] p-6 text-center text-white">
          <Building2 className="h-9 w-9 text-[#F4A62A]" strokeWidth={1.6} aria-hidden="true" />
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            {fallbackLabel}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
