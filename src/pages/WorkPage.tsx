import {useState} from 'react';
import {BUILD_DOSSIERS} from '../data/content';
import {Link} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';
import {BeforeAfterSlider} from '../components/BeforeAfterSlider';

const FILTERS = ['All', 'PPF', 'Ceramic', 'Correction'] as const;

export function WorkPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const filtered =
    filter === 'All'
      ? BUILD_DOSSIERS
      : BUILD_DOSSIERS.filter((item) => item.category === filter);

  return (
    <>
      <SeoHead
        title="Our Work & Build Dossiers | Zoldani Auto Salon Dunfermline"
        description="Inspect detailing, paint correction, ceramic coating, and PPF build dossiers with preparation notes and paint-depth context."
        pathname="/our-work"
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
            Our Work
          </p>
          <h1 className="type-hero mt-3 max-w-3xl text-[#F4F2ED]">
            Studio dossiers built on measured preparation.
          </h1>

          {/* Interactive segmented filter tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by service">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-[#F4F2ED] text-[#101010]'
                      : 'bg-[#1C1C1C] text-[#A7A7A0] hover:text-[#F4F2ED]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((build) => (
              <article key={build.slug} className="group">
                <Link to={`/our-work/${build.slug}`} className="block">
                  <div className="aspect-[3/4] overflow-hidden rounded-[12px] bg-[#181818]">
                    <SiteImage
                      src={build.image}
                      alt={build.imageAlt}
                      className="h-full w-full"
                      imgClassName={`${build.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-[12px] text-[#A7A7A0]">
                      {build.category} · {build.hoursInvested}
                    </p>
                    <h2 className="type-h3 mt-1 text-[#F4F2ED] group-hover:opacity-80">
                      {build.vehicle}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A7A7A0]">
                      {build.systemApplied}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-8 text-[12px] text-[#A7A7A0]">
            Representative bay specifications shown while final client archive photography and vehicle logs are verified for publication.
          </p>

          <div className="hairline-t-dark mt-16 pt-16">
            <h2 className="type-h2 mb-6 text-[#F4F2ED]">Paint clarity inspection</h2>
            <BeforeAfterSlider />
          </div>
        </div>
      </section>
    </>
  );
}
