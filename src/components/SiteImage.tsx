import {useState} from 'react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  scrim?: 'none' | 'hero' | 'card' | 'subtle';
  labelFallback?: string;
}

export function SiteImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  scrim = 'none',
  labelFallback = 'Zoldani Auto Salon',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#181818] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#242424] via-[#171717] to-[#101010] p-6 text-center"
        >
          <span className="font-display text-sm tracking-[0.14em] text-[#A7A7A0]">
            {labelFallback}
          </span>
        </div>
      )}

      {scrim === 'hero' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.48) 46%, rgba(16,16,16,0.22) 100%)',
          }}
        />
      )}
      {scrim === 'card' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(16,16,16,0.9) 0%, rgba(16,16,16,0.4) 55%, transparent 100%)',
          }}
        />
      )}
      {scrim === 'subtle' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(16,16,16,0.58) 0%, transparent 55%)',
          }}
        />
      )}
    </div>
  );
}
