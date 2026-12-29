import {CARE_RECOMMENDATIONS} from '../data/content';
import {SITE_CONFIG} from '../config/siteConfig';
import {SeoHead} from '../components/SeoHead';
import {useRouter} from '../lib/router';

export function ShopPage() {
  const {navigate} = useRouter();
  const isEcommerce = SITE_CONFIG.shopMode === 'ecommerce';

  return (
    <>
      <SeoHead
        title={`${isEcommerce ? 'Shop' : 'Car-Care Guide'} | Zoldani Auto Salon Dunfermline`}
        description="Safe wash essentials and maintenance guidance for ceramic coatings, PPF, and machine-polished vehicles."
        pathname="/shop"
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
            {isEcommerce ? 'Studio Retail' : 'Aftercare Recommendations'}
          </p>
          <h1 className="type-hero mt-3 max-w-3xl text-[#F4F2ED]">
            {isEcommerce
              ? 'Studio-selected maintenance products.'
              : 'Safe products to maintain your finish at home.'}
          </h1>
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
            {isEcommerce
              ? 'Online retail ordering is active for selected maintenance kits.'
              : 'While online checkout is awaiting client confirmation, use this specification checklist to keep PPF and ceramic coatings performing cleanly between studio visits.'}
          </p>
        </div>
      </section>

      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CARE_RECOMMENDATIONS.map((item) => (
              <article key={item.index} className="rounded-[12px] bg-[#E9E6DF] p-7">
                <p className="font-mono text-[12px] tabular-nums text-[#52524E]">{item.index}</p>
                <h2 className="type-h3 mt-2 text-[#141413]">{item.title}</h2>
                <p className="mt-2 text-[14px] font-medium text-[#141413]">{item.purpose}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#52524E]">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/12 pt-8">
            <p className="text-[14px] text-[#52524E]">
              Ask our Dunfermline bay team for specific product pairings during vehicle handover.
            </p>
            <button
              type="button"
              onClick={() => navigate('/#quote')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#101010] px-6 text-[13px] font-semibold text-[#F4F2ED] hover:bg-[#242424]"
            >
              Ask via Quote Form
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
