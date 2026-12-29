import {BrandMark} from './BrandMark';
import {SocialIcons} from './SocialIcons';
import {Link, useRouter} from '../lib/router';
import {SITE_CONFIG} from '../config/siteConfig';
import {SERVICES} from '../data/content';

export function Footer() {
  const {navigate} = useRouter();

  return (
    <footer className="bg-[#101010] pb-16 text-[#F4F2ED] lg:pb-0">
      {/* Full-width rounded CTA shell */}
      <div className="salon-container pt-12 md:pt-16">
        <div className="flex flex-col justify-between gap-8 rounded-[16px] bg-[#1C1C1C] px-7 py-12 md:flex-row md:items-end md:rounded-[24px] md:px-14 md:py-16">
          <div className="max-w-xl">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
              Dunfermline Studio Enquiries
            </p>
            <h2 className="type-h2 mt-4 text-[#F4F2ED]">
              Protect your paintwork before road wear settles in.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.6] text-[#A7A7A0]">
              Share your vehicle details and driving habits for a straightforward written recommendation covering correction, ceramic coating, or PPF.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/#quote')}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010] transition-colors duration-200 hover:bg-white"
            >
              Configure a Quote
            </button>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full border border-white/20 px-6 text-[14px] font-medium text-[#F4F2ED] transition-colors duration-200 hover:border-white/50"
            >
              Studio Details
            </Link>
          </div>
        </div>
      </div>

      {/* 5-column directory */}
      <div className="salon-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-3">
            <BrandMark tone="light" />
            <p className="mt-4 max-w-[28ch] text-[14px] leading-[1.6] text-[#A7A7A0]">
              Specialist automotive detailing, paint correction, ceramic coatings, and Paint Protection Film in Dunfermline, Scotland.
            </p>
            <SocialIcons className="mt-6" />
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link to="/" className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link to="/journal" className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]">
                  {SITE_CONFIG.shopMode === 'ecommerce' ? 'Shop' : 'Car-Care Guide'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">Services</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#F4F2ED]/85 transition-colors hover:text-[#F4F2ED]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
              Dunfermline Studio
            </p>
            <div className="mt-4 space-y-2 text-[14px] leading-[1.55] text-[#F4F2ED]/85">
              <p>
                {SITE_CONFIG.contact.addressVerified
                  ? SITE_CONFIG.contact.addressLine1
                  : SITE_CONFIG.contact.addressLine2}
              </p>
              <p className="text-[#A7A7A0]">
                {SITE_CONFIG.contact.phoneVerified
                  ? SITE_CONFIG.contact.phoneDisplay
                  : 'Phone pending confirmation'}
              </p>
              <a
                href={SITE_CONFIG.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[13px] text-[#F4F2ED] underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">Information</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A7A7A0]">
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F4F2ED]">
                  Contact &amp; Hours
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#F4F2ED]">
                  Compare Protections
                </Link>
              </li>
              <li>
                <span>Privacy &amp; Terms (on request)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-t-dark mt-14 flex flex-col justify-between gap-3 pt-6 text-[12px] text-[#A7A7A0] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Dunfermline, Scotland.</p>
          <p>Serving Dunfermline · Fife · Central Scotland</p>
        </div>
      </div>

      {/* Crisp clipped architectural footer display wordmark */}
      <div className="overflow-hidden border-t border-white/8 pt-4 select-none" aria-hidden="true">
        <div className="salon-container">
          <p
            className="font-display font-semibold leading-[0.82] tracking-[-0.045em] text-[#F4F2ED] whitespace-nowrap"
            style={{fontSize: 'clamp(3.6rem, 15.5vw, 13.5rem)'}}
          >
            ZOLDANI
          </p>
        </div>
      </div>
    </footer>
  );
}
