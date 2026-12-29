import {MapPin} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

interface SocialIconsProps {
  className?: string;
  compact?: boolean;
}

/**
 * Monochrome Facebook, Instagram, and Map icon links matching the studio aesthetic.
 */
export function SocialIcons({className = '', compact = false}: SocialIconsProps) {
  const linkClass = compact
    ? 'inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 text-[#F4F2ED]/85 transition-colors duration-200 hover:border-white/60 hover:text-white'
    : 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 text-[#F4F2ED]/85 transition-colors duration-200 hover:border-white/60 hover:text-white';

  const iconSize = compact ? 'h-[16px] w-[16px]' : 'h-[17px] w-[17px]';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Social and location links">
      <a
        href={SITE_CONFIG.socials.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Zoldani Auto Salon on Facebook"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>

      <a
        href={SITE_CONFIG.socials.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Zoldani Auto Salon on Instagram"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>

      <a
        href={SITE_CONFIG.contact.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find Zoldani Auto Salon on the map"
        className={linkClass}
      >
        <MapPin className={iconSize} strokeWidth={1.7} aria-hidden="true" />
      </a>
    </div>
  );
}
