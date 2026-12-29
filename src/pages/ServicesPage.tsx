import {COMPARISON_ROWS, SERVICES} from '../data/content';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function ServicesPage() {
  const {navigate} = useRouter();

  return (
    <>
      <SeoHead
        title="Detailing, Ceramic & PPF Services Dunfermline | Zoldani"
        description="Explore specialist car detailing, machine polishing, ceramic coating, and Paint Protection Film services in Dunfermline and across Fife."
        pathname="/services"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin},
            {'@type': 'ListItem', position: 2, name: 'Services', item: `${window.location.origin}/services`},
          ],
        }}
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
            Services · Dunfermline &amp; Fife
          </p>
          <h1 className="type-hero mt-4 max-w-3xl text-[#F4F2ED]">
            Specialist surface care tailored to your car.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
            Each discipline addresses a distinct problem: restoration, physical stone-chip protection, optical clarity, or hydrophobic maintenance.
          </p>
        </div>
      </section>

      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container space-y-16">
          {SERVICES.map((service, idx) => (
            <article
              key={service.slug}
              className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 ${
                idx > 0 ? 'hairline-t-light pt-16' : ''
              }`}
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link to={`/services/${service.slug}`} className="block overflow-hidden rounded-[12px] bg-[#E9E6DF]">
                  <div className="aspect-[4/3]">
                    <SiteImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full"
                      imgClassName={`${service.imagePosition ?? 'object-center'} transition-transform duration-700 hover:scale-[1.03]`}
                    />
                  </div>
                </Link>
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="font-mono text-[12px] tabular-nums text-[#52524E]">
                  {service.index} · {service.locationKeyword}
                </p>
                <h2 className="type-h2 mt-2 text-[#141413]">{service.name}</h2>
                <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-[#52524E]">
                  {service.whatItIs}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#101010] px-6 text-[13px] font-semibold text-[#F4F2ED] transition-colors hover:bg-[#242424]"
                  >
                    Read Full Specification
                  </Link>
                  <button
                    type="button"
                    onClick={() => navigate('/#quote', {service: service.quoteLabel})}
                    className="cursor-pointer text-[14px] font-medium text-[#141413] underline underline-offset-4 hover:opacity-75"
                  >
                    Configure quote
                  </button>
                </div>
              </div>
            </article>
          ))}

          <div className="hairline-t-light pt-16">
            <h2 className="type-h2 text-[#141413]">Quick comparison</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="hairline-b-light">
                    <th className="w-[31%] py-4 pr-6 text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                      Factor
                    </th>
                    <th className="w-[23%] py-4 pr-6 font-display font-semibold text-[#141413]">PPF</th>
                    <th className="w-[23%] py-4 pr-6 font-display font-semibold text-[#141413]">Ceramic</th>
                    <th className="w-[23%] py-4 font-display font-semibold text-[#141413]">Polishing</th>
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
        </div>
      </section>
    </>
  );
}
