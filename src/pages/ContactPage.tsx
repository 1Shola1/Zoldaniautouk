import {MapPin, Phone, Mail, Clock} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {SeoHead} from '../components/SeoHead';
import {QuoteConfigurator} from '../components/QuoteConfigurator';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact & Studio Location | Zoldani Auto Salon Dunfermline"
        description="Contact Zoldani Auto Salon in Dunfermline for detailing, machine polishing, ceramic coating, and Paint Protection Film enquiries across Fife."
        pathname="/contact"
      />

      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
            Contact · {SITE_CONFIG.locationSummary}
          </p>
          <h1 className="type-hero mt-3 max-w-3xl text-[#141413]">
            Arrange a studio inspection or written quote.
          </h1>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[12px] bg-[#E9E6DF] p-6">
              <MapPin className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
              <p className="mt-4 text-[12px] font-medium text-[#52524E]">Location</p>
              <p className="mt-1.5 text-[15px] font-medium text-[#141413]">
                {SITE_CONFIG.contact.addressVerified
                  ? SITE_CONFIG.contact.addressLine1
                  : SITE_CONFIG.contact.addressLine2}
              </p>
              <a
                href={SITE_CONFIG.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[13px] font-medium text-[#141413] underline underline-offset-4"
              >
                Open directions
              </a>
            </div>

            <div className="rounded-[12px] bg-[#E9E6DF] p-6">
              <Phone className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
              <p className="mt-4 text-[12px] font-medium text-[#52524E]">Telephone</p>
              {SITE_CONFIG.contact.phoneVerified ? (
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="mt-1.5 block text-[15px] font-medium text-[#141413] underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              ) : (
                <p className="mt-1.5 text-[14px] text-[#52524E]">
                  Verified number pending confirmation
                </p>
              )}
            </div>

            <div className="rounded-[12px] bg-[#E9E6DF] p-6">
              <Mail className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
              <p className="mt-4 text-[12px] font-medium text-[#52524E]">Email</p>
              {SITE_CONFIG.contact.emailVerified ? (
                <a
                  href={`mailto:${SITE_CONFIG.contact.emailDisplay}`}
                  className="mt-1.5 block text-[15px] font-medium text-[#141413] underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              ) : (
                <p className="mt-1.5 text-[14px] text-[#52524E]">
                  Use the quote configurator below for direct enquiries
                </p>
              )}
            </div>

            <div className="rounded-[12px] bg-[#E9E6DF] p-6">
              <Clock className="h-4 w-4 text-[#141413]" strokeWidth={1.7} />
              <p className="mt-4 text-[12px] font-medium text-[#52524E]">Opening Hours</p>
              <dl className="mt-1.5 space-y-1 text-[13px] text-[#52524E]">
                {SITE_CONFIG.contact.openingHours.map((slot) => (
                  <div key={slot.days}>
                    <dt className="font-medium text-[#141413]">{slot.days}</dt>
                    <dd>{slot.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="mt-8 text-[13px] text-[#52524E]">
            Areas served: {SITE_CONFIG.serviceAreas.join(' · ')}
          </p>
        </div>
      </section>

      <QuoteConfigurator id="contact-quote" />
    </>
  );
}
