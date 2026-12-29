import {SITE_CONFIG} from '../config/siteConfig';

export interface ServiceItem {
  slug: string;
  index: string;
  name: string;
  quoteLabel: string;
  seoTitle: string;
  seoDescription: string;
  locationKeyword: string;
  summary: string;
  whatItIs: string;
  whatItDoesNotDo: string;
  idealFor: string[];
  process: {step: string; title: string; detail: string}[];
  durabilityNote: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  faqs: {question: string; answer: string}[];
}

export interface BuildDossier {
  slug: string;
  vehicle: string;
  category: 'PPF' | 'Ceramic' | 'Correction' | 'Detailing';
  yearNote: string;
  paintCondition: string;
  systemApplied: string;
  hoursInvested: string;
  paintDepthBefore: string;
  paintDepthAfter: string;
  coverageScope: string;
  aftercareNote: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  stepsCompleted: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  reviewerLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {heading: string; paragraphs: string[]}[];
  faqs: {question: string; answer: string}[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'paint-protection-film',
    index: '01',
    name: 'Paint Protection Film (PPF)',
    quoteLabel: 'Paint Protection Film (PPF)',
    seoTitle: 'Paint Protection Film Dunfermline & Fife | Zoldani Auto Salon',
    seoDescription:
      'Self-healing Paint Protection Film in Dunfermline for front-end, track pack, and full-body stone-chip defence across Fife and central Scotland.',
    locationKeyword: 'Paint protection film Dunfermline',
    summary:
      'Optically clear polyurethane impact film designed to absorb stone chips, motorway gravel rash, and light abrasions before they reach factory clearcoat.',
    whatItIs:
      'Paint Protection Film (PPF) is a thick, transparent urethane barrier precision-cut to your vehicle’s panels. It shields high-impact zones—such as the front bumper, bonnet, wings, mirror caps, and sills—from physical debris typical on Scottish A-roads and motorways.',
    whatItDoesNotDo:
      'PPF does not repair existing deep stone chips or heavy clearcoat oxidation underneath the film, and it does not replace careful maintenance washing. Pre-installation correction or paint rectification is assessed first.',
    idealFor: [
      'New and newly delivered performance vehicles',
      'Owners commuting regularly on the M90, A90, or rural Fife roads',
      'Satin or matte factory finishes that cannot be machine polished',
      'Collectors seeking long-term original paint preservation',
    ],
    process: [
      {
        step: '1',
        title: 'Multi-Stage Decontamination',
        detail: 'Iron fallout removal, tar extraction, clay bar treatment, and panel degreasing in a controlled bay.',
      },
      {
        step: '2',
        title: 'Surface Prep & Inspection',
        detail: 'Digital paint-depth readings and targeted machine refinement to remove wash marring prior to sealing panels under film.',
      },
      {
        step: '3',
        title: 'Precision Pattern Installation',
        detail: 'Custom-aligned film installation with clean tucked edges wherever panel geometry allows to keep seams visually discreet.',
      },
      {
        step: '4',
        title: 'Post-Heat Cure & Inspection',
        detail: 'Edges are post-heated and checked under calibrated inspection lamps before handover and aftercare briefing.',
      },
    ],
    durabilityNote:
      'Manufacturer warranty terms and lifespan depend on the exact film tier installed, mileage, storage, and ongoing wash care. Exact product specifications are confirmed in your written quote.',
    image: SITE_CONFIG.media.workBmwM2,
    imageAlt: 'Dark BMW M2 coupe inside the Zoldani detailing studio prepared for front-end protection',
    imagePosition: 'object-center',
    faqs: [
      {
        question: 'Can I still spot the edges of Paint Protection Film?',
        answer:
          'Where panel geometry allows, film edges are wrapped cleanly around panel returns. On complex recesses or tight trim gaps, relief seams are positioned discreetly so they remain minimal from normal viewing distance.',
      },
      {
        question: 'Should I choose PPF or Ceramic Coating for stone chips?',
        answer:
          'PPF provides physical impact resistance against stone chips and grit. Ceramic coating is a thinner chemical barrier that improves gloss, chemical resistance, and washing ease—it does not stop motorway stone chips.',
      },
      {
        question: 'Can a ceramic coating be applied on top of PPF?',
        answer:
          'Yes. Pairing front-end or full-body PPF with a compatible hydrophobic coating simplifies insect and winter road salt removal across both filmed and painted surfaces.',
      },
    ],
  },
  {
    slug: 'ceramic-coatings',
    index: '02',
    name: 'Ceramic Coatings',
    quoteLabel: 'Ceramic Coatings',
    seoTitle: 'Ceramic Coating Dunfermline | Zoldani Auto Salon',
    seoDescription:
      'Professional ceramic coating application in Dunfermline delivering deep gloss, hydrophobic water beading, and chemical resistance for Scottish driving.',
    locationKeyword: 'Ceramic coating Dunfermline',
    summary:
      'A bonded liquid polymer seal that resists winter road salt, UV oxidation, and bonded grime while making routine maintenance washes straightforward.',
    whatItIs:
      'Ceramic coatings chemically bond to prepared clearcoat, PPF, alloy wheels, and trim. Once cured indoors, the surface develops tight water beading (hydrophobicity), stronger resistance to harsh road films, and crisp optical depth.',
    whatItDoesNotDo:
      'A ceramic coating is not liquid armour against stone chips, deep key scratches, or automatic brush car washes. It also does not make a car “maintenance free”—periodic pH-neutral washing remains essential.',
    idealFor: [
      'Daily drivers exposed to Scottish rain, salt, and winter grime',
      'Freshly machine-polished paintwork requiring durable gloss retention',
      'Owners looking to reduce wash effort and stubborn brake-dust bonding',
      'Top-layer hydrophobic protection over newly installed PPF',
    ],
    process: [
      {
        step: '1',
        title: 'Safe Wash & Chemical Decon',
        detail: 'Citrus pre-wash, pH-neutral contact wash, iron and tar decontamination to clear embedded road film.',
      },
      {
        step: '2',
        title: 'Clearcoat Refinement',
        detail: 'Because coatings lock in the condition beneath them, panels are machine polished to remove hazing and light swirls first.',
      },
      {
        step: '3',
        title: 'Controlled Bay Application',
        detail: 'Surface wipe-down followed by methodical cross-hatch coating application under strict humidity and lighting control.',
      },
      {
        step: '4',
        title: 'Indoor Curing Window',
        detail: 'Dedicated curing time inside the studio away from Fife weather before final optical inspection and wash guide handover.',
      },
    ],
    durabilityNote:
      'Actual coating longevity follows the selected manufacturer specification and depends on annual mileage, garaging, and use of safe wash chemistry rather than aggressive roadside TFRs.',
    image: SITE_CONFIG.media.macroBeading,
    imageAlt: 'Tight hydrophobic water droplets beading on dark ceramic-coated paint under studio lighting',
    imagePosition: 'object-center',
    faqs: [
      {
        question: 'How long does a ceramic coating last in Scotland?',
        answer:
          'Durability varies by the specific coating tier chosen, mileage, and wash habits. Regular winter road salt requires periodic decontamination washes to keep water beading performing at its peak.',
      },
      {
        question: 'Does ceramic coating prevent swirl marks?',
        answer:
          'It adds modest resistance against very light marring, but grit trapped in a dirty sponge or automated brush wash will still mark coated paint. Two-bucket hand washing is recommended.',
      },
      {
        question: 'Why must polishing happen before coating?',
        answer:
          'Ceramic coatings are optically transparent and amplify whatever sits underneath. Polishing removes dullness and swirl haze so maximum clarity is locked in.',
      },
    ],
  },
  {
    slug: 'machine-polishing',
    index: '03',
    name: 'Machine Polishing',
    quoteLabel: 'Machine Polishing',
    seoTitle: 'Machine Polishing & Paint Correction Fife | Zoldani Auto Salon',
    seoDescription:
      'Measured machine polishing and paint correction in Dunfermline and Fife. Remove swirl marks, oxidation, and wash haze safely with paint-depth checks.',
    locationKeyword: 'Machine polishing Fife',
    summary:
      'Measured clearcoat refinement that levels wash swirls, holograms, and dull oxidation while preserving safe factory paint thickness.',
    whatItIs:
      'Using calibrated rotary and dual-action machines paired with ultrasonic paint-depth gauges and multi-temperature inspection lights, machine polishing carefully levels microscopic clearcoat valleys that scatter light and mute gloss.',
    whatItDoesNotDo:
      'Polishing removes only a measured fraction of clearcoat; it cannot safely erase deep scratches that catch a fingernail or repair stone chips missing basecoat. Those areas require touch-up or bodyshop attention.',
    idealFor: [
      'Pre-owned cars displaying dealership wash swirls and rotary holograms',
      'Dark metallic and solid black paints that show reflections harshly',
      'Vehicles preparing for ceramic coating, PPF, or private sale',
      'Weathered clearcoat lacking depth and flake sharpness',
    ],
    process: [
      {
        step: '1',
        title: 'Paint Depth Mapping',
        detail: 'Every metal panel is measured in microns (µm) to identify thin factory edges or prior repainted areas before touching the paint.',
      },
      {
        step: '2',
        title: 'Test Spot Calibration',
        detail: 'The least aggressive pad and compound combination that achieves crisp clarity is selected specifically for your paint hardness.',
      },
      {
        step: '3',
        title: 'Single or Multi-Stage Refinement',
        detail: 'Systematic cutting and jewelling passes remove swirl haze and restore crisp reflection geometry across body creases.',
      },
      {
        step: '4',
        title: 'Panel Wipe & Light Audit',
        detail: 'Polishing oils are stripped completely so true defect removal is verified honestly under inspection lighting—never masked.',
      },
    ],
    durabilityNote:
      'Correction permanently removes the levelled defects. Keeping the paint swirl-free afterwards relies on safe hand-washing methods or applying a protective ceramic/PPF layer.',
    image: SITE_CONFIG.media.workAudiRs3,
    imageAlt: 'Metallic grey Audi RS3 bonnet under precision inspection lighting revealing swirl-free gloss',
    imagePosition: 'object-bottom',
    faqs: [
      {
        question: 'Is machine polishing safe for factory clearcoat?',
        answer:
          'When preceded by micron-level thickness measurements and conservative pad selection, yes. We remove only what is necessary to restore clarity without chasing reckless deep marks.',
      },
      {
        question: 'What is the difference between single-stage and multi-stage polishing?',
        answer:
          'Single-stage enhancement typically removes light wash haze and boosts gloss in one refined pass. Multi-stage correction introduces a heavier compounding step followed by finishing jewelling for deeper defect removal.',
      },
    ],
  },
  {
    slug: 'vehicle-detailing',
    index: '04',
    name: 'Vehicle Detailing',
    quoteLabel: 'Vehicle Detailing',
    seoTitle: 'Car Detailing Dunfermline | Zoldani Auto Salon',
    seoDescription:
      'Methodical interior and exterior car detailing in Dunfermline. Safe decontamination washes, cabin restoration, leather care, and engine bay dressing.',
    locationKeyword: 'Car detailing Dunfermline',
    summary:
      'Unhurried interior and exterior restoration built around safe chemistry, soft brushes, and proper tools—never rushed automated wash lines.',
    whatItIs:
      'Specialist detailing systematically cleans, decontaminates, and dresses every exterior crevice, alloy barrel, caliper, shut line, glass surface, and interior material using pH-balanced, OEM-matte finishes.',
    whatItDoesNotDo:
      'Detailing restores cleanliness and protects surfaces from everyday grime, but it does not physically flatten paint swirls like machine polishing or stop stone chips like PPF.',
    idealFor: [
      'New-car preparation bypassing hurried main-dealer valeting',
      'Thorough seasonal reset after Scottish winter road salt',
      'Cabin refresh preserving natural matte leather rather than glossy residue',
      'Maintaining vehicles already protected with PPF or ceramic coatings',
    ],
    process: [
      {
        step: '1',
        title: 'Wheels, Arches & Shut Lines',
        detail: 'Dedicated wheel-safe iron cleaners, soft lug brushes, and arch flushing before touching exterior bodywork.',
      },
      {
        step: '2',
        title: 'Two-Stage Safe Exterior Wash',
        detail: 'Citrus pre-soak, thick snow foam, plush mitt contact wash, and warm filtered air drying to prevent towel marring.',
      },
      {
        step: '3',
        title: 'Interior Steam & Leather Care',
        detail: 'Fine vacuuming, gentle brushing of switchgear, steam sanitisation where appropriate, and satin leather conditioning.',
      },
      {
        step: '4',
        title: 'Final Inspection & Seal',
        detail: 'Streak-free glass, satin tyre dressing, and protective sealant tailored to your car’s finish.',
      },
    ],
    durabilityNote:
      'Routine maintenance plans keep protected and unprotected finishes looking crisp year-round across Dunfermline and Fife.',
    image: SITE_CONFIG.media.workBmw7,
    imageAlt: 'Gunmetal grey BMW 7 Series executive saloon freshly detailed inside the studio bay',
    imagePosition: 'object-center',
    faqs: [
      {
        question: 'How is specialist detailing different from a local car wash?',
        answer:
          'Roadside washes rely on recycled dirty mitts and harsh caustic traffic film removers that cause swirls and fade trim. Specialist detailing uses safe pH-neutral chemistry, fresh microfibres, and proper drying.',
      },
      {
        question: 'How long does a full interior and exterior detail take?',
        answer:
          'Depending on vehicle size and initial condition, thorough detailing typically requires a full working day inside our Dunfermline studio.',
      },
    ],
  },
];

export const DECISION_MATCHER = [
  {
    id: 'stone-chips',
    concern: 'Prevent stone chips & motorway road rash',
    recommendation: 'Paint Protection Film (PPF)',
    serviceSlug: 'paint-protection-film',
    coveragePreset: 'Front-End Protection',
    explanation:
      'Choose physical polyurethane film for front bumpers, bonnets, wings, and sills exposed to grit on Fife and motorway roads.',
  },
  {
    id: 'swirls',
    concern: 'Remove swirl marks, haze & dull reflections',
    recommendation: 'Machine Polishing',
    serviceSlug: 'machine-polishing',
    coveragePreset: 'Multi-Stage Paint Correction',
    explanation:
      'Measured clearcoat correction safely levels wash marks and restores sharp mirror reflections before sealing the finish.',
  },
  {
    id: 'easy-wash',
    concern: 'Achieve deep gloss & effortless washing',
    recommendation: 'Ceramic Coatings',
    serviceSlug: 'ceramic-coatings',
    coveragePreset: 'Full Vehicle',
    explanation:
      'A hydrophobic ceramic layer resists Scottish road salt, enhances depth, and reduces stubborn grime bonding during maintenance washes.',
  },
  {
    id: 'reset',
    concern: 'Restore cabin & exterior without rushing',
    recommendation: 'Vehicle Detailing',
    serviceSlug: 'vehicle-detailing',
    coveragePreset: 'Decontamination & Single-Stage',
    explanation:
      'Full safe decontamination, shut-line detailing, and natural matte leather care designed for enthusiasts and new deliveries.',
  },
] as const;

export const COMPARISON_ROWS = [
  {
    criterion: 'Stone-chip & road debris impact',
    ppf: 'High physical protection',
    ceramic: 'Not designed for impacts',
    polishing: 'None (preparation only)',
  },
  {
    criterion: 'Removes existing swirls & dullness',
    ppf: 'Masks minor haze only',
    ceramic: 'No — requires prep first',
    polishing: 'Yes — permanently levels clearcoat',
  },
  {
    criterion: 'Hydrophobic water & dirt beading',
    ppf: 'Moderate (high if top-coated)',
    ceramic: 'Very high chemical barrier',
    polishing: 'Minimal until sealed',
  },
  {
    criterion: 'Winter road salt & chemical defence',
    ppf: 'Strong barrier layer',
    ceramic: 'Strong chemical resistance',
    polishing: 'Requires sealant after',
  },
  {
    criterion: 'Primary role in protection',
    ppf: 'Physical impact shield',
    ceramic: 'Gloss & easy-clean seal',
    polishing: 'Optical clarity restoration',
  },
] as const;

export const BUILD_DOSSIERS: BuildDossier[] = [
  {
    slug: 'mercedes-amg-coupe',
    vehicle: 'Mercedes-AMG Coupe',
    category: 'PPF',
    yearNote: 'Studio showcase specification',
    paintCondition: 'Light dealership wash marring on bonnet & rear quarters',
    systemApplied: 'Front-End PPF + Hydrophobic Ceramic Top Layer',
    hoursInvested: '36–40 hrs',
    paintDepthBefore: '116–124 µm avg',
    paintDepthAfter: '112–120 µm avg',
    coverageScope: 'Bumper, full bonnet, front wings, mirror caps, sills & ceramic over-seal',
    aftercareNote: 'Two-bucket pH-neutral wash advised; avoid high-pressure nozzles aimed directly at film edges.',
    summary:
      'Prepared in our controlled lighting bay to restore sharp reflection lines across sculpted obsidian bodywork before locking high-impact front panels beneath clear protection film.',
    image: SITE_CONFIG.media.heroAmg,
    imageAlt: 'Dark obsidian Mercedes-AMG coupe parked symmetrically in the detailing studio bay',
    imagePosition: 'object-center',
    stepsCompleted: [
      'Full citrus pre-wash, iron fallout extraction, and tar decontamination',
      'Ultrasonic paint-depth mapping across all steel and aluminium panels',
      'Targeted refinement polish to eliminate light dealership marring',
      'Precision front-end PPF alignment with wrapped edges where geometry permits',
      'Indoor ceramic coating application and post-cure inspection under strip lighting',
    ],
  },
  {
    slug: 'bmw-m2-coupe',
    vehicle: 'BMW M2 Coupe',
    category: 'PPF',
    yearNote: 'Studio showcase specification',
    paintCondition: 'Fresh delivery paint with transit residue and light contact marks',
    systemApplied: 'Track Pack PPF + Alloy & Glass Seal',
    hoursInvested: '32–38 hrs',
    paintDepthBefore: '108–118 µm avg',
    paintDepthAfter: '105–115 µm avg',
    coverageScope: 'Full front, flared rear wheel arch impact zones, rocker panels, A-pillars',
    aftercareNote: 'Initial inspection check advised after settling period to confirm edge bonding.',
    summary:
      'Built to protect the M2’s wide rear haunches and low front intake geometry from aggressive grit kick-up on Scottish back roads.',
    image: SITE_CONFIG.media.workBmwM2,
    imageAlt: 'Dark metallic BMW M2 coupe in moody graphite detailing bay',
    imagePosition: 'object-center',
    stepsCompleted: [
      'Transit wax stripping and multi-stage wheel/arch decontamination',
      'Single-stage gloss enhancement prior to film placement',
      'Custom track-zone PPF coverage protecting low-slung arches and bumper',
      'High-temp ceramic seal applied to alloy barrels and calipers',
    ],
  },
  {
    slug: 'bmw-7-series',
    vehicle: 'BMW 7 Series',
    category: 'Ceramic',
    yearNote: 'Studio showcase specification',
    paintCondition: 'Mild motorway contamination and light wash haze on metallic grey',
    systemApplied: 'Single-Stage Refinement + Multi-Year Ceramic Seal',
    hoursInvested: '18–22 hrs',
    paintDepthBefore: '122–134 µm avg',
    paintDepthAfter: '119–131 µm avg',
    coverageScope: 'Full exterior paintwork, privacy glass, piano black pillars & leather care',
    aftercareNote: 'Periodic decontamination washes maintain hydrophobic water beading across long commutes.',
    summary:
      'Refined and sealed for effortless daily executive mileage, eliminating haze across expansive bonnet and door surfaces while preserving matte interior leather.',
    image: SITE_CONFIG.media.workBmw7,
    imageAlt: 'Metallic gunmetal BMW 7 Series executive saloon inside dark studio',
    imagePosition: 'object-center',
    stepsCompleted: [
      'Decontamination wash and soft-brush exterior trim detailing',
      'Refining machine polish boosting metallic flake definition',
      'Hydrophobic ceramic seal applied across bodywork and piano-black B-pillars',
      'Gentle interior steam clean and natural satin leather conditioning',
    ],
  },
  {
    slug: 'audi-rs3',
    vehicle: 'Audi RS3',
    category: 'Correction',
    yearNote: 'Studio showcase specification',
    paintCondition: 'Noticeable circular wash swirls under direct inspection lamps',
    systemApplied: 'Multi-Stage Machine Polishing + Ceramic Coating',
    hoursInvested: '28–32 hrs',
    paintDepthBefore: '114–126 µm avg',
    paintDepthAfter: '108–120 µm avg',
    coverageScope: 'Full vehicle clearcoat refinement and hydrophobic paintwork protection',
    aftercareNote: 'Recommended wash kit keeps freshly corrected dark metallic panels swirl-free.',
    summary:
      'Two-stage measured paint correction safely removed stubborn wash swirls across the bonnet and wings, bringing crisp metallic sparkle back under calibrated light.',
    image: SITE_CONFIG.media.workAudiRs3,
    imageAlt: 'Metallic grey Audi RS3 bonnet under precision inspection light showing swirl-free finish',
    imagePosition: 'object-bottom',
    stepsCompleted: [
      'Comprehensive micron gauge map highlighting prior body panel readings',
      'Test spot calibration tailored to hard clearcoat chemistry',
      'Cutting and jewelling stages removing haze without excessive clearcoat loss',
      'Panel wipe audit verifying true defect removal prior to ceramic sealing',
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'ppf-vs-ceramic-coating',
    title: 'PPF vs. Ceramic Coating: Which Protection Suits Your Car?',
    seoTitle: 'PPF vs Ceramic Coating Guide | Zoldani Auto Salon Dunfermline',
    seoDescription:
      'Clear, practical comparison of Paint Protection Film and ceramic coating for Scottish drivers—covering stone chips, gloss, washing, and combining both.',
    category: 'Protection Guide',
    readTime: '5 min read',
    publishedLabel: 'Educational Guide',
    reviewerLabel: 'Zoldani Technical Team',
    excerpt:
      'A plain-English breakdown of why physical impact film and chemical ceramic coatings solve two completely different problems—and when pairing them makes sense.',
    image: SITE_CONFIG.media.macroBeading,
    imageAlt: 'Close-up hydrophobic water beads on dark protected clearcoat',
    sections: [
      {
        heading: 'The single biggest misconception in car care',
        paragraphs: [
          'The most frequent question we hear from owners in Dunfermline and across Fife is whether a ceramic coating stops stone chips. The honest answer is no. Ceramic coatings form a microscopically thin chemical bond that resists grime, UV fading, and harsh road films—but it cannot absorb the impact of a pebble at 70 mph on the M90.',
          'Paint Protection Film (PPF), by contrast, is a substantially thicker polyurethane layer engineered specifically to absorb stone chips and road rash before they fracture your factory clearcoat.',
        ],
      },
      {
        heading: 'When PPF is the right investment',
        paragraphs: [
          'If you own a newly delivered car, commute frequently on fast A-roads or motorways, or plan to keep a performance vehicle long term, front-end or track-pack PPF delivers genuine physical peace of mind. Satin and matte paints especially benefit because they cannot be machine polished if marked.',
        ],
      },
      {
        heading: 'When ceramic coating shines on its own',
        paragraphs: [
          'For owners whose primary frustration is dullness, winter road salt clinging to panels, or spending hours washing the car, a properly prepped ceramic coating delivers crisp optical depth and effortless water beading. And for maximum performance, applying a ceramic top-layer over PPF unites physical impact defence with effortless cleaning.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I put ceramic coating over factory paint without PPF?',
        answer:
          'Yes. Most daily drivers achieve excellent visual depth and easier washing with a single-stage polish followed by a quality ceramic coating.',
      },
      {
        question: 'Is full-body PPF worth it on every vehicle?',
        answer:
          'Not always. For many owners, protecting the highest-impact front panels with PPF while ceramic-coating the remainder strikes the smartest balance of protection and value.',
      },
    ],
  },
  {
    slug: 'is-machine-polishing-safe',
    title: 'Is Machine Polishing Safe for Factory Clearcoat?',
    seoTitle: 'Is Machine Polishing Safe? Paint Depth Guide | Zoldani',
    seoDescription:
      'Learn how ultrasonic paint-depth readings and conservative pad selection keep factory clearcoat safe during professional machine polishing.',
    category: 'Paint Correction',
    readTime: '4 min read',
    publishedLabel: 'Educational Guide',
    reviewerLabel: 'Zoldani Technical Team',
    excerpt:
      'Why measured micron readings matter more than aggressive polishing passes, and what machine correction can—and cannot—remove safely.',
    image: SITE_CONFIG.media.journalPolishing,
    imageAlt: 'Detailer guiding a dual-action machine polisher across dark metallic paintwork in the studio',
    sections: [
      {
        heading: 'Understanding how clearcoat actually works',
        paragraphs: [
          'Modern automotive paint consists of primer, colour basecoat, and a thin transparent clearcoat layer that provides gloss and UV protection. Swirl marks are simply tiny V-shaped scratches inside that clearcoat that scatter sunlight instead of reflecting it cleanly.',
          'Safe machine polishing levels only a few microns of clearcoat—far less than people assume—using calibrated test spots before working the entire vehicle.',
        ],
      },
      {
        heading: 'Why paint-depth gauges come first',
        paragraphs: [
          'Before a polisher touches a car, every metallic panel should be mapped with a digital paint-depth gauge. Reading averages and identifying thin edges or previous bodyshop repairs prevents unnecessary risk and establishes realistic expectations.',
        ],
      },
      {
        heading: 'Knowing when to stop',
        paragraphs: [
          'If a scratch catches cleanly on a fingernail, chasing it flat would compromise UV longevity. A responsible detailer softens the visual edge of deep marks rather than stripping vital clearcoat away.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many times can a car be machine polished?',
        answer:
          'A car can receive several light refining polishes over its life if washed safely afterwards. Heavy cutting stages should only be performed rarely and always guided by micron readings.',
      },
    ],
  },
  {
    slug: 'winter-protection-scotland',
    title: 'Protecting Your Vehicle Through Scottish Winters',
    seoTitle: 'Scottish Winter Car Protection Guide | Dunfermline & Fife',
    seoDescription:
      'Practical maintenance advice for safeguarding automotive paintwork, alloys, and seals against Fife road salt, grit, and freezing rain.',
    category: 'Seasonal Care',
    readTime: '4 min read',
    publishedLabel: 'Educational Guide',
    reviewerLabel: 'Zoldani Technical Team',
    excerpt:
      'How road salt, grit brine, and low winter sunlight wear down unprotected clearcoat—and the straightforward maintenance routine that prevents long-term staining.',
    image: SITE_CONFIG.media.studioBay,
    imageAlt: 'Detail bay in Scotland looking out towards hills and loch',
    sections: [
      {
        heading: 'What Fife winter roads leave behind',
        paragraphs: [
          'From November through March, road grit and de-icing brine coat lower door panels, rear tailgates, and alloy barrels. Left unwashed for months, corrosive salts accelerate brake component oxidation and dull exposed rubber trim and unprotected paint.',
        ],
      },
      {
        heading: 'The safest winter wash routine',
        paragraphs: [
          'Start every wash with a generous citrus pre-wash or snow foam dwell to loosen heavy road grit before touching the car with a wash mitt. Work top-to-bottom, use separate buckets for wheels and bodywork, and rinse arches thoroughly after salted motorway runs.',
        ],
      },
      {
        heading: 'Why prep before winter beats rescuing paint in spring',
        paragraphs: [
          'Applying durable ceramic protection or fresh sealant before gritters hit the roads prevents grime from bonding tightly—making cold winter rinses significantly faster and kinder to your clearcoat.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I use automated brush car washes in winter?',
        answer:
          'No. Automated brushes retain grit from earlier vehicles and often pair with harsh alkaline chemicals that rapidly degrade wax and cause heavy swirl marks.',
      },
    ],
  },
];

export const CARE_RECOMMENDATIONS = [
  {
    index: '01',
    title: 'pH-Neutral Maintenance Shampoo',
    purpose: 'Weekly contact wash safe for PPF and ceramic coatings',
    detail: 'Avoid glossy wash-and-wax additives that temporarily mask hydrophobic water beading.',
  },
  {
    index: '02',
    title: 'Citrus Pre-Wash Spray',
    purpose: 'Loosen winter road salt and insects before touching paint',
    detail: 'Dwell for 3–5 minutes in shade and pressure-rinse cleanly prior to mitt contact.',
  },
  {
    index: '03',
    title: 'Plush Edged Microfibre Wash Mitts',
    purpose: 'Reduce friction and trap loosened particles away from clearcoat',
    detail: 'Use a separate mitt exclusively for sills, lower bumpers, and wheels.',
  },
  {
    index: '04',
    title: 'Iron Fallout Decontamination',
    purpose: 'Periodic reset clearing embedded brake dust and rail grime',
    detail: 'Recommended every 3–6 months on daily Scottish commuters to revive beading.',
  },
] as const;
