const LOGO_ASSET_PATH = '/assets/aistudio/cropped-Zoldani-Site-Logo-1_8eb61c2c.webp';

const CROP_SPECS = {
  // Source image dimensions: 738 x 210 transparent WebP
  // Exact trimmed bounds with 2px safety margin:
  zoldani: {
    aspectRatio: '650 / 108',
    width: '113.538%',
    height: '194.444%',
    left: '-6.154%',
    top: '-26.852%',
    alt: 'Zoldani Auto Salon',
  },
  xpel: {
    aspectRatio: '180 / 50',
    width: '410%',
    height: '420%',
    left: '-60%',
    top: '-292%',
    alt: 'XPEL',
  },
  gtechniq: {
    aspectRatio: '228 / 52',
    width: '323.684%',
    height: '403.846%',
    left: '-175.439%',
    top: '-286.538%',
    alt: 'Gtechniq Smart Surface Science',
  },
} as const;

interface CroppedLogoProps {
  variant: keyof typeof CROP_SPECS;
  tone?: 'light' | 'dark';
  className?: string;
}

function CroppedLogo({variant, tone = 'light', className = ''}: CroppedLogoProps) {
  const spec = CROP_SPECS[variant];
  // Pure Apple/Nike-grade monochrome: turns white + cyan strokes into crisp solid Ivory/white on dark, or obsidian on light.
  const filterClass =
    tone === 'light'
      ? 'brightness-0 invert opacity-95'
      : 'brightness-0 opacity-95';

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden select-none ${className}`}
      style={{aspectRatio: spec.aspectRatio}}
    >
      <img
        src={LOGO_ASSET_PATH}
        alt={spec.alt}
        draggable={false}
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute max-w-none transition-opacity duration-200 ${filterClass}`}
        style={{
          width: spec.width,
          height: spec.height,
          left: spec.left,
          top: spec.top,
        }}
      />
    </span>
  );
}

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  stacked?: boolean;
}

/**
 * Primary Zoldani Auto Salon site logo rendered in restrained monochrome
 * from the uploaded transparent brand asset.
 */
export function BrandMark({tone = 'light', compact = false}: BrandMarkProps) {
  return (
    <CroppedLogo
      variant="zoldani"
      tone={tone}
      className={compact ? 'h-[22px]' : 'h-[22px] sm:h-[26px] lg:h-[28px] xl:h-[30px]'}
    />
  );
}

interface PartnerLogoProps {
  variant: 'xpel' | 'gtechniq';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Authentic XPEL and Gtechniq partner marks rendered in matching monochrome
 * directly from the uploaded transparent brand lockup.
 */
export function PartnerLogo({variant, tone = 'light', className = ''}: PartnerLogoProps) {
  const defaultHeight = variant === 'gtechniq' ? 'h-[24px] sm:h-[27px]' : 'h-[23px] sm:h-[26px]';
  return <CroppedLogo variant={variant} tone={tone} className={className || defaultHeight} />;
}
