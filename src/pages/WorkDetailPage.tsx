import {BUILD_DOSSIERS, type BuildDossier} from '../data/content';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function WorkDetailPage({build}: {build: BuildDossier}) {
  const {navigate} = useRouter();
  const others = BUILD_DOSSIERS.filter((b) => b.slug !== build.slug);

  return (
    <>
      <SeoHead
        title={`${build.vehicle} Dossier | Zoldani Auto Salon Dunfermline`}
        description={`${build.systemApplied} for ${build.vehicle}. View paint-depth context, hours invested, and protection steps.`}
        pathname={`/our-work/${build.slug}`}
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#A7A7A0]">
            <Link to="/" className="hover:text-[#F4F2ED]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/our-work" className="hover:text-[#F4F2ED]">Our Work</Link>
            <span className="mx-2">/</span>
            <span className="text-[#F4F2ED]">{build.vehicle}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#181818] lg:aspect-[3/4]">
                <SiteImage
                  src={build.image}
                  alt={build.imageAlt}
                  priority
                  className="h-full w-full"
                  imgClassName={build.imagePosition ?? 'object-center'}
                />
              </div>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div>
                <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
                  {build.category} · {build.yearNote}
                </p>
                <h1 className="type-hero mt-3 text-[#F4F2ED]">{build.vehicle}</h1>
                <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
                  {build.summary}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-6 border-y border-white/12 py-6 text-[14px]">
                <div>
                  <dt className="text-[12px] text-[#A7A7A0]">Hours invested</dt>
                  <dd className="mt-1 font-mono tabular-nums text-[#F4F2ED]">{build.hoursInvested}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#A7A7A0]">Paint depth before</dt>
                  <dd className="mt-1 font-mono tabular-nums text-[#F4F2ED]">{build.paintDepthBefore}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#A7A7A0]">Paint depth after</dt>
                  <dd className="mt-1 font-mono tabular-nums text-[#F4F2ED]">{build.paintDepthAfter}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#A7A7A0]">System applied</dt>
                  <dd className="mt-1 text-[#F4F2ED]">{build.systemApplied}</dd>
                </div>
              </dl>

              <div>
                <h2 className="type-h3 text-[#F4F2ED]">Scope &amp; steps completed</h2>
                <p className="mt-2 text-[14px] text-[#A7A7A0]">{build.coverageScope}</p>
                <ol className="mt-4 space-y-2.5 text-[14px] text-[#F4F2ED]/88">
                  {build.stepsCompleted.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-mono text-[12px] tabular-nums text-[#A7A7A0]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[10px] bg-[#1C1C1C] p-5 text-[14px] text-[#A7A7A0]">
                <p className="font-medium text-[#F4F2ED]">Aftercare note</p>
                <p className="mt-1.5 leading-[1.6]">{build.aftercareNote}</p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/#quote')}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010] hover:bg-white"
              >
                Request a Similar Package
              </button>
            </div>
          </div>

          <div className="hairline-t-dark mt-20 pt-14">
            <h2 className="type-h2 text-[#F4F2ED]">More studio dossiers</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {others.map((item) => (
                <Link key={item.slug} to={`/our-work/${item.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[#181818]">
                    <SiteImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full"
                      imgClassName={`${item.imagePosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <p className="mt-3 text-[12px] text-[#A7A7A0]">
                    {item.category} · {item.hoursInvested}
                  </p>
                  <h3 className="type-h3 mt-1 text-[#F4F2ED]">{item.vehicle}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
