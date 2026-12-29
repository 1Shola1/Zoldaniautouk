import {SITE_CONFIG} from '../config/siteConfig';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function AboutPage() {
  const {navigate} = useRouter();

  return (
    <>
      <SeoHead
        title="About the Studio | Zoldani Auto Salon Dunfermline"
        description="Learn about the Zoldani Auto Salon detailing bay in Dunfermline, controlled lighting philosophy, and transparent verification standards."
        pathname="/about"
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
                About · {SITE_CONFIG.locationSummary}
              </p>
              <h1 className="type-hero mt-3 text-[#F4F2ED]">
                A controlled studio built for careful finishes.
              </h1>
              <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
                Zoldani Auto Salon serves vehicle owners across Dunfermline, Fife, and central Scotland who want honest advice, measured preparation, and unhurried workmanship rather than quick-turnaround car washing.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/#quote')}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010] hover:bg-white"
                >
                  Book a Consultation
                </button>
                <Link
                  to="/our-work"
                  className="text-[14px] font-medium text-[#F4F2ED] underline underline-offset-4 hover:opacity-80"
                >
                  Explore dossiers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded-[12px] bg-[#181818]">
                <SiteImage
                  src={SITE_CONFIG.media.studioBay}
                  alt="Zoldani Auto Salon detailing bay architecture and inspection lighting"
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container space-y-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Measure before polishing',
                text: 'Every correction starts with digital micron readings so factory clearcoat safety dictates the process, never aggressive guesswork.',
              },
              {
                num: '02',
                title: 'Lighting without shortcuts',
                text: 'Multi-temperature inspection lighting exposes wash haze and oils openly before any ceramic coating or film is applied.',
              },
              {
                num: '03',
                title: 'Honest product guidance',
                text: 'We explain clearly where PPF helps, where ceramic coating helps, and where neither solves an existing physical chip.',
              },
            ].map((item) => (
              <div key={item.num} className="space-y-3">
                <p className="font-mono text-[12px] tabular-nums text-[#52524E]">{item.num}</p>
                <h2 className="type-h3 text-[#141413]">{item.title}</h2>
                <p className="text-[15px] leading-[1.6] text-[#52524E]">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="hairline-t-light pt-12">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
              Accreditation &amp; Verification Status
            </p>
            <h2 className="type-h2 mt-2 text-[#141413]">Transparent credential record</h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-[#52524E]">
              Partner tiers and insurance statements are published here only once exact wording is verified and signed off.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {Object.values(SITE_CONFIG.credentials).map((cred) => (
                <div key={cred.label} className="rounded-[10px] bg-[#E9E6DF] p-6">
                  <p className="text-[12px] font-medium text-[#52524E]">
                    {cred.verified ? 'Verified' : 'Awaiting confirmation'}
                  </p>
                  <h3 className="type-h3 mt-2 text-[#141413]">{cred.label}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#52524E]">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
