import {useState} from 'react';
import {ArrowRight, MapPin, ShieldCheck} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {
  BUILD_DOSSIERS,
  COMPARISON_ROWS,
  DECISION_MATCHER,
  JOURNAL_ARTICLES,
  SERVICES,
} from '../data/content';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';
import {Reveal} from '../components/Reveal';
import {PartnerLogo} from '../components/BrandMark';
import {SocialIcons} from '../components/SocialIcons';
import {LayersOfProtection} from '../components/LayersOfProtection';
import {BeforeAfterSlider} from '../components/BeforeAfterSlider';
import {QuoteConfigurator} from '../components/QuoteConfigurator';

export function HomePage() {
  const {navigate} = useRouter();
  const [selectedConcernId, setSelectedConcernId] = useState<string>(DECISION_MATCHER[0].id);

  const selectedConcern =
    DECISION_MATCHER.find((item) => item.id === selectedConcernId) ?? DECISION_MATCHER[0];

  const featuredDossier = BUILD_DOSSIERS[0];
  const showcaseCards = BUILD_DOSSIERS.slice(1, 4);

  return (
    <>
      <SeoHead
        title="Zoldani Auto Salon – Detailing, Ceramic & PPF Dunfermline"
        description="Specialist automotive detailing, paint protection and vehicle enhancement in Dunfermline, Scotland."
        pathname="/"
      />

      {/* 1. Full-Bleed Seamless Studio Hero (matching exact user reference layout) */}
      <section
        aria-label="Hero"
        className="relative flex min-h-[min(100svh,760px)] flex-col justify-between overflow-hidden bg-[#050505] pt-24 pb-8 md:min-h-[min(100svh,800px)] md:pt-28 md:pb-10 lg:pt-32"
      >
        {/* Background photography pushed cleanly to the right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={SITE_CONFIG.media.heroAmg}
            alt="Dark obsidian performance coupe inside the Zoldani Auto Salon studio bay"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-[72%_52%] scale-[1.04] md:translate-x-[12%] md:object-[center_52%] lg:translate-x-[16%] lg:scale-[1.06]"
          />

          {/* Seamless left obsidian fade so left copy sits over deep quiet black */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.96) 24%, rgba(5,5,5,0.72) 44%, rgba(5,5,5,0.18) 68%, rgba(5,5,5,0.32) 100%)',
            }}
          />
          {/* Subtle top nav legibility scrim & bottom trust bar anchor gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,5,5,0.78) 0%, rgba(5,5,5,0.14) 24%, rgba(5,5,5,0.08) 66%, rgba(5,5,5,0.94) 100%)',
            }}
          />
          {/* Extra mobile readability overlay */}
          <div className="absolute inset-0 bg-[#050505]/35 md:hidden" />
        </div>

        {/* Main Left-Aligned Hero Copy Stack */}
        <div className="salon-container relative z-10 flex flex-1 flex-col justify-center py-8 md:py-12">
          <div className="max-w-[540px]">
            <h1
              className="font-display font-semibold tracking-[-0.032em] text-[#F7F6F3]"
              style={{
                fontSize: 'clamp(2.85rem, 5.4vw, 4.85rem)',
                lineHeight: 1.03,
              }}
            >
              Precision care.
              <br />
              Exceptional
              <br />
              protection.
            </h1>

            <p className="mt-6 max-w-[44ch] text-[15.5px] leading-[1.58] text-[#D8D6D0]/88 sm:text-[17px]">
              Specialist automotive detailing, paint protection and vehicle enhancement in Dunfermline, Scotland.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#0B0B0B] transition-colors duration-200 hover:bg-white"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
              </Link>
              <button
                type="button"
                onClick={() => navigate('/#quote')}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/28 bg-[#0A0A0A]/40 px-7 text-[14px] font-medium text-[#F4F2ED] backdrop-blur-sm transition-colors duration-200 hover:border-white/70 hover:bg-[#141414]/65"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Monochrome Trust Strip (matching attached reference) */}
        <div className="salon-container relative z-10 pt-6 md:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-[#F4F2ED]/90 sm:gap-x-8">
              {SITE_CONFIG.credentials.gtechniq.verified && (
                <>
                  <PartnerLogo variant="gtechniq" tone="light" />
                  <span aria-hidden="true" className="hidden h-6 w-px bg-white/25 sm:inline-block" />
                </>
              )}

              {SITE_CONFIG.credentials.xpel.verified && (
                <>
                  <PartnerLogo variant="xpel" tone="light" />
                  <span aria-hidden="true" className="hidden h-6 w-px bg-white/25 sm:inline-block" />
                </>
              )}

              {SITE_CONFIG.credentials.insurance.verified && (
                <>
                  <div className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#F4F2ED]/90 sm:text-[14px]">
                    <ShieldCheck className="h-[18px] w-[18px] shrink-0 text-[#F4F2ED]" strokeWidth={1.7} />
                    <span className="whitespace-nowrap">{SITE_CONFIG.credentials.insurance.label}</span>
                  </div>
                  <span aria-hidden="true" className="hidden h-6 w-px bg-white/25 sm:inline-block" />
                </>
              )}

              <div className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#F4F2ED]/90 sm:text-[14px]">
                <MapPin className="h-[18px] w-[18px] shrink-0 text-[#F4F2ED]" strokeWidth={1.7} />
                <span className="whitespace-nowrap">{SITE_CONFIG.locationSummary}</span>
              </div>
            </div>

            <SocialIcons compact className="shrink-0" />
          </div>
        </div>
      </section>

      {/* 2. Editorial Brand Thesis (4 + 8 Asymmetric Split on Ivory) */}
      <section aria-labelledby="thesis-heading" className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Image ordered second on mobile so headline leads immediately */}
            <Reveal className="order-2 lg:order-1 lg:col-span-4">
              <div className="aspect-[16/10] overflow-hidden rounded-[12px] bg-[#E9E6DF] lg:aspect-[4/5] lg:h-full">
                <SiteImage
                  src={SITE_CONFIG.media.studioBay}
                  alt="Controlled detailing bay looking out toward Scottish hills and loch"
                  className="h-full w-full"
                  imgClassName="object-center"
                />
              </div>
            </Reveal>

            <Reveal delayMs={80} className="order-1 flex flex-col justify-between gap-10 lg:order-2 lg:col-span-8">
              <div className="max-w-2xl">
                <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                  The Zoldani Standard
                </p>
                <h2 id="thesis-heading" className="type-h2 mt-3 text-[#141413]">
                  Built around preservation, never rushed car-wash volume.
                </h2>
                <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.65] text-[#52524E]">
                  Roadside washes trade speed for heavy swirls and faded trim. Inside our Dunfermline studio, every vehicle is mapped with calibrated paint-depth readings, lit under neutral inspection bars, and protected step by step using manufacturer-aligned procedures.
                </p>
              </div>

              {/* 4 crisp editorial macro/studio thumbnails */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    src: SITE_CONFIG.media.macroBeading,
                    alt: 'Hydrophobic water beading on dark ceramic paint',
                    caption: 'Hydrophobic seal',
                    pos: 'object-center',
                  },
                  {
                    src: SITE_CONFIG.media.workAudiRs3,
                    alt: 'Swirl-free reflection geometry on metallic grey bonnet',
                    caption: 'Optical clarity',
                    pos: 'object-bottom',
                  },
                  {
                    src: SITE_CONFIG.media.workBmwM2,
                    alt: 'BMW M2 front quarter under studio strip light',
                    caption: 'Edge precision',
                    pos: 'object-center',
                  },
                  {
                    src: SITE_CONFIG.media.workBmw7,
                    alt: 'BMW 7 Series executive saloon inside obsidian studio',
                    caption: 'Controlled bay',
                    pos: 'object-center',
                  },
                ].map((thumb) => (
                  <figure key={thumb.caption} className="space-y-2.5">
                    <div className="aspect-[4/3] overflow-hidden rounded-[8px] bg-[#E9E6DF] lg:aspect-square">
                      <SiteImage
                        src={thumb.src}
                        alt={thumb.alt}
                        className="h-full w-full"
                        imgClassName={`${thumb.pos} transition-transform duration-500 hover:scale-[1.03]`}
                      />
                    </div>
                    <figcaption className="text-[12px] font-medium text-[#52524E]">
                      {thumb.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Interactive Layers of Protection (Obsidian) */}
      <LayersOfProtection />

      {/* 4. Decision Matcher & PPF vs. Ceramic Comparison (Ivory) */}
      <section aria-labelledby="matcher-heading" className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Protection Matcher
              </p>
              <h2 id="matcher-heading" className="type-h2 mt-3 text-[#141413]">
                Which protection does your car actually need?
              </h2>
            </div>
            <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#52524E] lg:col-span-5 lg:justify-self-end">
              Match your main concern first—so you know whether physical film, measured correction, or chemical sealing fits your driving.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Interactive Concern Tabs */}
            <div className="flex flex-col gap-2.5 lg:col-span-6" role="tablist" aria-label="Select your main vehicle concern">
              {DECISION_MATCHER.map((item) => {
                const active = item.id === selectedConcernId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedConcernId(item.id)}
                    className={`flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 rounded-[10px] px-5 py-4 text-left text-[15px] font-medium transition-colors duration-200 ${
                      active
                        ? 'bg-[#101010] text-[#F4F2ED]'
                        : 'bg-[#E9E6DF] text-[#141413] hover:bg-[#DFDCD3]'
                    }`}
                  >
                    <span>{item.concern}</span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        active ? 'translate-x-0.5 text-[#F4F2ED]' : 'text-[#52524E]'
                      }`}
                      strokeWidth={1.7}
                    />
                  </button>
                );
              })}
            </div>

            {/* Matched Recommendation Panel */}
            <div
              role="tabpanel"
              className="flex flex-col justify-between rounded-[12px] bg-[#E9E6DF] p-7 sm:p-9 lg:col-span-6"
            >
              <div>
                <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                  Recommended Starting Point
                </p>
                <h3 className="type-h3 mt-2 text-[#141413]">{selectedConcern.recommendation}</h3>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.6] text-[#52524E]">
                  {selectedConcern.explanation}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/#quote', {
                      service: selectedConcern.recommendation,
                      coverage: selectedConcern.coveragePreset,
                    })
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#101010] px-6 text-[13px] font-semibold text-[#F4F2ED] transition-colors hover:bg-[#242424]"
                >
                  Configure This Package
                </button>
                <Link
                  to={`/services/${selectedConcern.serviceSlug}`}
                  className="text-[14px] font-medium text-[#141413] underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  Read full specification
                </Link>
              </div>
            </div>
          </div>

          {/* Crisp Side-by-Side Comparison Table */}
          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="hairline-b-light">
                  <th scope="col" className="w-[31%] py-4 pr-6 text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                    Comparison Factor
                  </th>
                  <th scope="col" className="w-[23%] py-4 pr-6 font-display text-[15px] font-semibold text-[#141413]">
                    PPF
                  </th>
                  <th scope="col" className="w-[23%] py-4 pr-6 font-display text-[15px] font-semibold text-[#141413]">
                    Ceramic Coating
                  </th>
                  <th scope="col" className="w-[23%] py-4 font-display text-[15px] font-semibold text-[#141413]">
                    Machine Polishing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="py-4 pr-6 font-medium text-[#141413]">
                      {row.criterion}
                    </th>
                    <td className="py-4 pr-6 text-[#52524E]">{row.ppf}</td>
                    <td className="py-4 pr-6 text-[#52524E]">{row.ceramic}</td>
                    <td className="py-4 text-[#52524E]">{row.polishing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Signature Services (Asymmetric 7/5 Header + Responsive Snap Strip on Ivory) */}
      <section aria-labelledby="services-heading" className="salon-section hairline-t-light bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Signature Services
              </p>
              <h2 id="services-heading" className="type-h2 mt-3 text-[#141413]">
                Dedicated landing pages for every stage of finish care.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#52524E]">
                Each service outlines what is included, honest limitations, preparation steps, and ongoing care guidance.
              </p>
              <Link
                to="/services"
                className="text-[14px] font-medium text-[#141413] underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                View all services
              </Link>
            </div>
          </div>

          {/* Mobile scroll-snap strip / Desktop 4-col grid */}
          <div className="snap-track mt-12 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group w-[82vw] shrink-0 snap-start md:w-auto"
              >
                <Link to={`/services/${service.slug}`} className="block">
                  <div className="aspect-[3/4] overflow-hidden rounded-[12px] bg-[#E9E6DF]">
                    <SiteImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full"
                      imgClassName={`${service.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      scrim="subtle"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-[12px] tabular-nums text-[#52524E]">
                      {service.index} · {service.locationKeyword}
                    </p>
                    <h3 className="type-h3 mt-1.5 text-[#141413] transition-opacity group-hover:opacity-75">
                      {service.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[#52524E]">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Real Transformations — Before/After Comparator & 1+3 Bay Dossiers (Obsidian) */}
      <section aria-labelledby="work-heading" className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
                Studio Proof &amp; Dossiers
              </p>
              <h2 id="work-heading" className="type-h2 mt-3 text-[#F4F2ED]">
                Measured preparation across performance and executive vehicles.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Link
                to="/our-work"
                className="text-[14px] font-medium text-[#F4F2ED] underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                Explore all studio dossiers
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <BeforeAfterSlider />
          </div>

          {/* 1 + 3 Featured Builds Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Telemetry Feature Dossier Card */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-[12px] bg-[#1C1C1C]">
              <Link to={`/our-work/${featuredDossier.slug}`} className="block">
                <div className="aspect-[4/3] overflow-hidden bg-[#181818]">
                  <SiteImage
                    src={featuredDossier.image}
                    alt={featuredDossier.imageAlt}
                    className="h-full w-full"
                    imgClassName={`${featuredDossier.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                    scrim="subtle"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
                    Featured Dossier · {featuredDossier.category}
                  </p>
                  <h3 className="type-h3 mt-2 text-[#F4F2ED]">{featuredDossier.vehicle}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.58] text-[#A7A7A0]">
                    {featuredDossier.summary}
                  </p>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-white/12 pt-4 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A7A7A0]">Hours invested</dt>
                    <dd className="font-mono tabular-nums text-[#F4F2ED]">
                      {featuredDossier.hoursInvested}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A7A7A0]">Paint depth before</dt>
                    <dd className="font-mono tabular-nums text-[#F4F2ED]">
                      {featuredDossier.paintDepthBefore}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A7A7A0]">Paint depth after</dt>
                    <dd className="font-mono tabular-nums text-[#F4F2ED]">
                      {featuredDossier.paintDepthAfter}
                    </dd>
                  </div>
                  <div className="pt-1.5">
                    <Link
                      to={`/our-work/${featuredDossier.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#F4F2ED] underline underline-offset-4 hover:opacity-80"
                    >
                      Inspect full dossier
                    </Link>
                  </div>
                </dl>
              </div>
            </article>

            {/* 3 uniform 3:4 vehicle cards */}
            {showcaseCards.map((build) => (
              <article key={build.slug} className="group">
                <Link to={`/our-work/${build.slug}`} className="block">
                  <div className="aspect-[3/4] overflow-hidden rounded-[12px] bg-[#181818]">
                    <SiteImage
                      src={build.image}
                      alt={build.imageAlt}
                      className="h-full w-full"
                      imgClassName={`${build.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      scrim="subtle"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-[12px] text-[#A7A7A0]">
                      {build.category} · {build.hoursInvested}
                    </p>
                    <h3 className="type-h3 mt-1 text-[#F4F2ED] transition-opacity group-hover:opacity-80">
                      {build.vehicle}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-[#A7A7A0]">
                      {build.systemApplied}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-6 text-[12px] text-[#A7A7A0]">
            Representative bay specifications shown while final client archive photography and vehicle logs are verified for publication.
          </p>
        </div>
      </section>

      {/* 7. Verification Standards & Dunfermline Studio Band (Ivory) */}
      <section aria-labelledby="proof-heading" className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Client Reviews (Strictly honest verification gate — zero invented testimonials) */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Client Feedback &amp; Transparency
              </p>
              <h2 id="proof-heading" className="type-h2 mt-3 text-[#141413]">
                Real proof, never placeholder testimonials.
              </h2>

              {SITE_CONFIG.verifiedReviews.length > 0 ? (
                <div className="mt-8 space-y-6">
                  {SITE_CONFIG.verifiedReviews.map((review) => (
                    <blockquote
                      key={review.id}
                      className="rounded-[12px] bg-[#E9E6DF] p-7 text-[16px] leading-[1.6] text-[#141413]"
                    >
                      <p>“{review.quote}”</p>
                      <footer className="mt-4 text-[13px] text-[#52524E]">
                        {review.author} · {review.location} · {review.vehicle} · {review.service}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="mt-8 space-y-6">
                  <p className="max-w-[58ch] text-[15px] leading-[1.65] text-[#52524E]">
                    Verified owner feedback from Dunfermline and Fife clients is added here only after direct attribution confirming vehicle model and service performed—never fabricated stock reviews.
                  </p>
                  <div className="grid grid-cols-1 gap-5 border-t border-black/12 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[12px] text-[#52524E]">01</p>
                      <h3 className="mt-1 font-display text-[17px] font-medium text-[#141413]">
                        Written inspection findings
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#52524E]">
                        Paint-depth measurements and clear honesty on what correction can safely achieve before booking.
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[12px] text-[#52524E]">02</p>
                      <h3 className="mt-1 font-display text-[17px] font-medium text-[#141413]">
                        Manufacturer-spec handovers
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#52524E]">
                        Practical wash and winter maintenance advice matched to your installed finish—never guesswork.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Dunfermline Studio Card */}
            <div className="flex flex-col justify-between rounded-[12px] bg-[#E9E6DF] p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Dunfermline Studio
                </p>
                <h3 className="type-h3 mt-3 text-[#141413]">
                  {SITE_CONFIG.contact.addressVerified
                    ? SITE_CONFIG.contact.addressLine1
                    : SITE_CONFIG.contact.addressLine2}
                </h3>
                <p className="mt-2 text-[14px] text-[#52524E]">
                  Serving {SITE_CONFIG.serviceAreas.slice(0, 4).join(' · ')}
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-black/12 pt-5 text-[13px]">
                  {SITE_CONFIG.contact.openingHours.map((slot) => (
                    <div key={slot.days} className="flex justify-between gap-4">
                      <dt className="font-medium text-[#141413]">{slot.days}</dt>
                      <dd className="text-right text-[#52524E]">{slot.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#101010] px-6 text-[13px] font-semibold text-[#F4F2ED] transition-colors hover:bg-[#242424]"
                >
                  Open Directions
                </a>
                <Link
                  to="/contact"
                  className="text-[14px] font-medium text-[#141413] underline underline-offset-4 hover:opacity-75"
                >
                  Contact page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive 3-Step Protection Configurator (Obsidian) */}
      <QuoteConfigurator id="quote" />

      {/* 9. Educational Journal Band (Ivory) */}
      <section aria-labelledby="journal-heading" className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Journal &amp; Buyer Guides
              </p>
              <h2 id="journal-heading" className="type-h2 mt-3 text-[#141413]">
                Straight answers before you book.
              </h2>
            </div>
            <Link
              to="/journal"
              className="whitespace-nowrap text-[14px] font-medium text-[#141413] underline underline-offset-4 hover:opacity-75"
            >
              Read all guides
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article key={article.slug} className="group flex flex-col">
                <Link to={`/journal/${article.slug}`} className="block">
                  <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[#E9E6DF]">
                    <SiteImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full"
                      imgClassName="object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-[12px] text-[#52524E]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="type-h3 mt-2 text-[#141413] transition-opacity group-hover:opacity-75">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52524E]">
                    {article.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
