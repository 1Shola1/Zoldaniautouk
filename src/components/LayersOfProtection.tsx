import {useState} from 'react';
import {SITE_CONFIG} from '../config/siteConfig';
import {Link} from '../lib/router';
import {SiteImage} from './SiteImage';

interface ProtectionLayer {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  serviceSlug: string;
  layerVisual: 'correction' | 'ppf' | 'ceramic';
}

const LAYERS: ProtectionLayer[] = [
  {
    id: 'correction',
    step: 'Stage 01',
    title: 'Measured Paint Correction',
    subtitle: 'Optical clarity foundation',
    description:
      'Every surface journey begins with ultrasonic paint-depth checks and targeted machine polishing. Removing wash swirls and haze first ensures protection locks in true clarity rather than sealing over dullness.',
    metricLabel: 'Typical prep window',
    metricValue: '12–24 hrs',
    image: SITE_CONFIG.media.workAudiRs3,
    imageAlt: 'Audi RS3 metallic bonnet reflecting calibrated studio light bars after machine correction',
    imagePosition: 'object-bottom',
    serviceSlug: 'machine-polishing',
    layerVisual: 'correction',
  },
  {
    id: 'ppf',
    step: 'Stage 02',
    title: 'Paint Protection Film',
    subtitle: 'Physical impact shield',
    description:
      'Optically clear polyurethane film wraps high-impact zones—bumper, bonnet, front wings, and sills—absorbing stone chips and gravel rash typical on Fife A-roads before they chip factory clearcoat.',
    metricLabel: 'Primary coverage',
    metricValue: 'Front / Track / Full',
    image: SITE_CONFIG.media.workBmwM2,
    imageAlt: 'BMW M2 coupe showcasing crisp reflections on front-end protected bodywork',
    imagePosition: 'object-center',
    serviceSlug: 'paint-protection-film',
    layerVisual: 'ppf',
  },
  {
    id: 'ceramic',
    step: 'Stage 03',
    title: 'Hydrophobic Ceramic Seal',
    subtitle: 'Chemical & easy-clean barrier',
    description:
      'A bonded ceramic top layer completes painted or filmed panels with tight water beading and resistance to Scottish road salt, brake dust, and stubborn organic grime for simpler routine washing.',
    metricLabel: 'Water contact behaviour',
    metricValue: 'Tight hydrophobic bead',
    image: SITE_CONFIG.media.macroBeading,
    imageAlt: 'Macro photograph of tight water droplets beading on ceramic-coated black clearcoat',
    imagePosition: 'object-center',
    serviceSlug: 'ceramic-coatings',
    layerVisual: 'ceramic',
  },
];

export function LayersOfProtection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = LAYERS[activeIndex];

  return (
    <section
      id="layers"
      aria-labelledby="layers-heading"
      className="salon-section bg-[#101010] text-[#F4F2ED]"
    >
      <div className="salon-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
              Layers of Protection
            </p>
            <h2 id="layers-heading" className="type-h2 mt-3 text-[#F4F2ED]">
              Three distinct disciplines, sequenced for lasting depth.
            </h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#A7A7A0] lg:col-span-5 lg:justify-self-end">
            Correction restores clarity, film stops stone chips, and ceramic sealing simplifies maintenance. Select a layer to inspect its role.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left: Interactive Stage Selector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="divide-y divide-white/12 border-y border-white/12" role="tablist" aria-label="Protection layers">
              {LAYERS.map((layer, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`layer-panel-${layer.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full cursor-pointer py-6 text-left transition-colors duration-200 ${
                      selected ? 'text-[#F4F2ED]' : 'text-[#A7A7A0] hover:text-[#F4F2ED]/85'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[12px] tabular-nums tracking-[0.03em] text-[#A7A7A0]">
                        {layer.step}
                      </span>
                      <span className="text-[12px] text-[#A7A7A0]">{layer.subtitle}</span>
                    </div>
                    <h3 className="type-h3 mt-2">{layer.title}</h3>
                    {selected && (
                      <div className="mt-3 space-y-4">
                        <p className="text-[15px] leading-[1.6] text-[#A7A7A0]">
                          {layer.description}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-[13px]">
                          <span className="text-[#A7A7A0]">
                            {layer.metricLabel}:{' '}
                            <span className="font-mono tabular-nums text-[#F4F2ED]">
                              {layer.metricValue}
                            </span>
                          </span>
                          <Link
                            to={`/services/${layer.serviceSlug}`}
                            className="font-medium text-[#F4F2ED] underline underline-offset-4 transition-opacity hover:opacity-80"
                          >
                            Explore service
                          </Link>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Minimal horizontal layer stack schematic */}
            <div className="mt-8 pt-2">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
                Surface Cross-Section Order
              </p>
              <div className="mt-4 space-y-2">
                {[
                  {label: 'Hydrophobic Ceramic Top Layer', active: activeIndex >= 2, opacity: 'bg-[#F4F2ED]'},
                  {label: 'Clear Polyurethane PPF Shield', active: activeIndex >= 1, opacity: 'bg-[#A7A7A0]'},
                  {label: 'Corrected Factory Clearcoat', active: true, opacity: 'bg-[#3D3D3A]'},
                  {label: 'Basecoat & Metallic Primer', active: true, opacity: 'bg-[#242424]'},
                ].map((band) => (
                  <div key={band.label} className="flex items-center gap-4">
                    <span
                      className={`h-2 w-24 shrink-0 rounded-[2px] transition-all duration-300 ${
                        band.active ? band.opacity : 'bg-white/10'
                      }`}
                    />
                    <span
                      className={`text-[12px] transition-colors duration-300 ${
                        band.active ? 'text-[#F4F2ED]' : 'text-[#A7A7A0]/55'
                      }`}
                    >
                      {band.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Synchronized Studio Photography Frame */}
          <div
            id={`layer-panel-${current.id}`}
            role="tabpanel"
            className="relative min-h-[380px] overflow-hidden rounded-[12px] bg-[#181818] lg:col-span-7 lg:min-h-[540px]"
          >
            <SiteImage
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              className="h-full w-full"
              imgClassName={`${current.imagePosition} transition-transform duration-700`}
              scrim="card"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="font-mono text-[12px] tabular-nums text-[#F4F2ED]/80">
                  {current.step} · {current.subtitle}
                </p>
                <p className="font-display mt-1 text-xl font-medium text-[#F4F2ED] sm:text-2xl">
                  {current.title}
                </p>
              </div>
              <p className="font-mono text-[12px] tabular-nums text-[#F4F2ED]/85">
                {activeIndex + 1} / {LAYERS.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
