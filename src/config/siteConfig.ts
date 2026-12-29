/**
 * Verification Gate Configuration for Zoldani Auto Salon.
 *
 * Update verified contact information, accreditation labels, insurance statements,
 * customer reviews, and shop mode here once formally confirmed by the client.
 * Unverified accreditation badges and sample reviews will never render as live claims.
 */

export interface VerifiedCredential {
  verified: boolean;
  label: string;
  detail: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  location: string;
  vehicle: string;
  service: string;
  quote: string;
  verifiedSource: string;
}

export const SITE_CONFIG = {
  brandName: 'Zoldani Auto Salon',
  shortMark: 'ZOLDANI',
  tagline: 'Precision care. Exceptional protection.',
  locationSummary: 'Dunfermline, Scotland',
  serviceAreas: ['Dunfermline', 'Fife', 'Edinburgh & West Lothian', 'Perthshire', 'Central Scotland'],

  // Contact fields remain clearly gated until final studio confirmation.
  contact: {
    phoneVerified: false,
    phoneDisplay: '[VERIFIED_PHONE]',
    phoneHref: '',
    emailVerified: false,
    emailDisplay: '[VERIFIED_EMAIL]',
    addressVerified: false,
    addressLine1: '[VERIFIED_ADDRESS]',
    addressLine2: 'Dunfermline, Fife, Scotland',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Dunfermline+Fife+Scotland',
    openingHoursVerified: false,
    openingHours: [
      {days: 'Monday – Friday', hours: 'By appointment — hours pending confirmation'},
      {days: 'Saturday', hours: 'By appointment — hours pending confirmation'},
      {days: 'Sunday', hours: 'Closed'},
    ],
  },

  // Update with exact studio social profile URLs once confirmed.
  socials: {
    facebookUrl: 'https://www.facebook.com/',
    instagramUrl: 'https://www.instagram.com/',
  },

  // Partner & insurance credentials shown in the monochrome hero trust strip (editable here).
  credentials: {
    xpel: {
      verified: true,
      label: 'XPEL',
      detail: 'Update exact XPEL installer tier wording here once confirmed.',
    } satisfies VerifiedCredential,
    gtechniq: {
      verified: true,
      label: 'GTECHNIQ',
      detail: 'Update exact Gtechniq accreditation wording here once confirmed.',
    } satisfies VerifiedCredential,
    insurance: {
      verified: true,
      label: 'Fully Insured',
      detail: 'Update specific policy wording here once confirmed.',
    } satisfies VerifiedCredential,
  },

  // Toggle between 'recommendations' (editorial guide) and 'ecommerce' once online retail is confirmed.
  shopMode: 'recommendations' as 'recommendations' | 'ecommerce',

  // Populate exclusively with verified, attributable client reviews (name, vehicle, service, quote).
  verifiedReviews: [] as VerifiedReview[],

  // Strict local image asset manifest — generated studio assets inside /src/assets/images/
  media: {
    heroAmg: '/src/assets/images/hero_amg_bay_1798202178112.jpg',
    studioBay: '/src/assets/images/studio_bay_vertical_1798202178541.jpg',
    macroBeading: '/src/assets/images/macro_water_beading_1798202176203.jpg',
    workBmwM2: '/src/assets/images/work_bmw_m2_1798202178633.jpg',
    workBmw7: '/src/assets/images/work_bmw_7series_1798202176674.jpg',
    workAudiRs3: '/src/assets/images/work_audi_rs3_1798202177576.jpg',
    journalPolishing: '/src/assets/images/journal_machine_polishing_1798408487412.jpg',
  },
} as const;
