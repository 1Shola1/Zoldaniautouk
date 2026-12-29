import {SERVICES, type ServiceItem} from '../data/content';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function ServiceDetailPage({service}: {service: ServiceItem}) {
  const {navigate} = useRouter();
  const related = SERVICES.filter((s) => s.slug !== service.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.seoDescription,
      serviceType: service.name,
      areaServed: {
        '@type': 'Place',
        name: 'Dunfermline, Fife, Scotland',
      },
      provider: {
        '@type': 'AutomotiveBusiness',
        name: 'Zoldani Auto Salon',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin},
        {'@type': 'ListItem', position: 2, name: 'Services', item: `${window.location.origin}/services`},
        {
          '@type': 'ListItem',
          position: 3,
          name: service.name,
          item: `${window.location.origin}/services/${service.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        pathname={`/services/${service.slug}`}
        jsonLd={jsonLd}
      />

      {/* Hero split */}
      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#A7A7A0]">
            <Link to="/" className="hover:text-[#F4F2ED]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-[#F4F2ED]">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-[#F4F2ED]">{service.name}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] tabular-nums text-[#A7A7A0]">
                {service.index} · {service.locationKeyword}
              </p>
              <h1 className="type-hero mt-3 text-[#F4F2ED]">{service.name}</h1>
              <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
                {service.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/#quote', {service: service.quoteLabel})}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010] hover:bg-white"
                >
                  Request a Quote for {service.name.split(' ')[0]}
                </button>
                <Link
                  to="/our-work"
                  className="text-[14px] font-medium text-[#F4F2ED] underline underline-offset-4 hover:opacity-80"
                >
                  View related work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#181818] lg:aspect-[3/4]">
                <SiteImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  className="h-full w-full"
                  imgClassName={service.imagePosition ?? 'object-center'}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Q&A: What it is / What it does NOT do / Process */}
      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container space-y-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">Overview</p>
              <h2 className="type-h2 mt-2 text-[#141413]">What this service delivers</h2>
              <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[#52524E]">
                {service.whatItIs}
              </p>
            </div>
            <div className="rounded-[12px] bg-[#E9E6DF] p-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Honest Expectations
              </p>
              <h3 className="type-h3 mt-2 text-[#141413]">What it does not do</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E]">
                {service.whatItDoesNotDo}
              </p>
            </div>
          </div>

          {/* Ideal For */}
          <div className="hairline-t-light pt-12">
            <h2 className="type-h2 text-[#141413]">Best suited for</h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 text-[15px] text-[#52524E] md:grid-cols-2">
              {service.idealFor.map((item) => (
                <li key={item} className="hairline-b-light py-3 text-[#141413]">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 4-Stage Bay Process */}
          <div className="hairline-t-light pt-12">
            <h2 className="type-h2 text-[#141413]">Studio preparation process</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((item) => (
                <div key={item.step} className="space-y-2.5">
                  <p className="font-mono text-[12px] tabular-nums text-[#52524E]">
                    Step 0{item.step}
                  </p>
                  <h3 className="type-h3 text-[#141413]">{item.title}</h3>
                  <p className="text-[14px] leading-[1.6] text-[#52524E]">{item.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-[68ch] text-[13px] leading-[1.6] text-[#52524E]">
              {service.durabilityNote}
            </p>
          </div>

          {/* FAQs */}
          <div className="hairline-t-light pt-12">
            <h2 className="type-h2 text-[#141413]">Frequently asked questions</h2>
            <div className="mt-6 max-w-3xl divide-y divide-black/12 border-y border-black/12">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="cursor-pointer list-none font-display text-[17px] font-medium text-[#141413]">
                    {faq.question}
                  </summary>
                  <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.65] text-[#52524E]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Related Services */}
          <div className="hairline-t-light pt-12">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
              Related Disciplines
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="block rounded-[10px] bg-[#E9E6DF] p-6 transition-colors hover:bg-[#DFDCD3]"
                >
                  <p className="font-mono text-[12px] tabular-nums text-[#52524E]">{item.index}</p>
                  <h3 className="type-h3 mt-2 text-[#141413]">{item.name}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#52524E]">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
