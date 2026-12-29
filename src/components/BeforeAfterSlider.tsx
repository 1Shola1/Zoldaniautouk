import {useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

/**
 * Accessible, zero-dependency Before/After inspection comparator.
 * Driven by a native HTML range input for identical precision with mouse, keyboard, and touch.
 * Both halves share the identical studio asset so panel geometry aligns pixel-for-pixel.
 */
export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#161616] select-none sm:aspect-[16/9]">
        {/* AFTER layer: Crisp corrected mirror gloss */}
        <img
          src={SITE_CONFIG.media.workAudiRs3}
          alt="Corrected mirror-gloss Audi RS3 metallic bonnet after measured machine polishing"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-bottom"
        />

        {/* BEFORE layer: Clipped left side illustrating dull haze & fine wash swirls */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
        >
          <img
            src={SITE_CONFIG.media.workAudiRs3}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-bottom brightness-[0.86] contrast-[0.78] saturate-[0.55] blur-[0.35px]"
          />
          {/* Subtle micro-swirl inspection pattern simulation */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at 42% 58%, rgba(244,242,237,0.14) 0px, rgba(244,242,237,0.14) 1px, transparent 1px, transparent 11px), repeating-radial-gradient(circle at 58% 48%, rgba(244,242,237,0.1) 0px, rgba(244,242,237,0.1) 1px, transparent 1px, transparent 15px)',
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[#101010]/18" />
        </div>

        {/* Contrast scrim along bottom for labels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(to top, rgba(16,16,16,0.86) 0%, transparent 100%)',
          }}
        />

        {/* Vertical divider line & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-[#F4F2ED]/85"
          style={{left: `${position}%`}}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#101010]/85 text-[#F4F2ED] backdrop-blur-sm">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.7} />
          </div>
        </div>

        {/* Unboxed corner captions */}
        <span className="pointer-events-none absolute bottom-4 left-4 text-[12px] font-medium tracking-[0.04em] text-[#F4F2ED]/90 sm:bottom-5 sm:left-6">
          Pre-Correction Haze (Illustrative)
        </span>
        <span className="pointer-events-none absolute right-4 bottom-4 text-[12px] font-medium tracking-[0.04em] text-[#F4F2ED] sm:right-6 sm:bottom-5">
          Refined Gloss Finish
        </span>

        {/* Accessible native range input overlay */}
        <label htmlFor="paint-inspection-slider" className="sr-only">
          Compare pre-correction haze against refined gloss finish
        </label>
        <input
          id="paint-inspection-slider"
          type="range"
          min={4}
          max={96}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="ba-range absolute inset-0 z-10 h-full w-full opacity-0"
        />
      </div>

      <p className="text-[12px] leading-[1.55] text-[#A7A7A0]">
        Drag or use arrow keys to inspect clarity change. Visual comparison illustrates swirl haze versus refined clearcoat pending upload of paired bay photography.
      </p>
    </div>
  );
}
