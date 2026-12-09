export type RichPart =
  | string
  | {
      href: string
      label: string
      external?: boolean
    }

export type ServiceAreaFaq = {
  question: string
  answer: string
}

export type ServiceAreaPageContent = {
  path: string
  slug?: string
  kind: 'hub' | 'city'
  title: string
  description: string
  aiSummary: string
  h1: string
  breadcrumbs: ReadonlyArray<{ name: string; path: string }>
  intro: RichPart[][]
  showCityDirectory?: boolean
  counties?: ReadonlyArray<string>
  nearby?: ReadonlyArray<{ href: string; label: string }>
  faqs: ReadonlyArray<ServiceAreaFaq>
  schemaType: 'CollectionPage' | 'Service'
  schemaName: string
  areaServedName?: string
}

const HOME = { name: 'Home', path: '/' } as const
const HUB_CRUMB = { name: 'Service Areas', path: '/service-areas' } as const

const PERMIT_ANSWER =
  'Most installations require a permit. Check with your local building department first.'

const FIRE_TEST_ANSWER =
  'Yes. They passed the radiation and flame tests done by an accredited fire lab to ASTM standards, which meets the minimum wall test configuration generally required by fire code.'

const QUOTE_ANSWER =
  'Send the width and height of each opening, your drawings or window and door schedule, or photos of the openings and the house. We will prepare a preliminary quote. You can also call (888) 999-8809.'

const HUB_QUOTE_ANSWER =
  'Send the width and height of each opening, your drawings or window and door schedule, or photos of the openings. We will prepare a preliminary quote. Call (888) 999-8809, open Monday to Saturday, 8:00 AM to 6:00 PM.'

export const SERVICE_AREA_CITIES: ServiceAreaPageContent[] = [
  {
    path: '/service-areas/richmond-ca',
    slug: 'richmond-ca',
    kind: 'city',
    title: 'Roll Shutters in Richmond, CA | Inferno-Roll Shutters',
    description:
      'Wildfire-resistant, storm and security roll shutters from the manufacturer, based in Richmond, CA. Open Mon to Sat, 8 to 6. Free quote: (888) 999-8809.',
    aiSummary:
      'Richmond, CA is the home city of Inferno-Roll Shutters, a roll shutter manufacturer at 230 McDonalds Ave offering wildfire-resistant, storm and security shutters.',
    h1: 'Wildfire, Storm and Security Roll Shutters in Richmond, CA',
    breadcrumbs: [HOME, HUB_CRUMB, { name: 'Richmond, CA', path: '/service-areas/richmond-ca' }],
    schemaType: 'Service',
    schemaName: 'Roll shutters in Richmond, CA',
    areaServedName: 'Richmond',
    intro: [
      [
        'Inferno-Roll Shutters is based at 230 McDonalds Ave in Richmond, and Richmond is our home city. The city sits on the east shore of San Francisco Bay, so winter storms arrive as wind-driven rain and flying debris, and our ',
        { href: '/el-nino-storm-preparation', label: 'El Niño preparation guide' },
        ' walks through the three steps to take before the first big storm. NOAA forecasters expect a very strong El Niño this winter.',
      ],
      [
        'Wildfire is part of the picture too. In February 2025 the ',
        {
          href: 'https://pub-richmond.escribemeetings.com/filestream.ashx?DocumentId=57806',
          label: 'City of Richmond was notified of Cal Fire’s updated Fire Hazard Severity Zone maps',
          external: true,
        },
        ', and ',
        {
          href: 'https://richmondside.org/2025/05/14/understanding-richmond-calfire-wildfire-risk-maps/',
          label: 'local reporting',
          external: true,
        },
        ' describes Richmond adding neighborhoods to its wildfire hazard map. Embers and radiant heat can break ordinary glass, so windows and doors are where a house is most exposed. Because we are the manufacturer, a Richmond homeowner or business can ask the people who design and build the shutters which system fits each opening.',
      ],
    ],
    nearby: [
      { href: '/service-areas/oakland-ca', label: 'Oakland, CA' },
      { href: '/service-areas/berkeley-ca', label: 'Berkeley, CA' },
      { href: '/service-areas', label: 'All Bay Area service areas' },
    ],
    faqs: [
      {
        question: 'Are you the manufacturer?',
        answer:
          'Yes. We design and build our own roll shutters, made in the USA, so you can talk directly to the manufacturer about wildfire, storm and security options.',
      },
      {
        question: 'Where are you located and when are you open?',
        answer:
          'Our address is 230 McDonalds Ave, Richmond, CA 94801. We are open Monday to Saturday, 8:00 AM to 6:00 PM, and closed Sunday. Call (888) 999-8809.',
      },
      {
        question: 'Do you serve cities near Richmond?',
        answer:
          'Our service area is the nine-county Bay Area, which includes Contra Costa County (east to about Antioch and Brentwood) and Alameda County, so nearby cities such as El Cerrito, San Pablo, Pinole, Hercules, Berkeley and Oakland are inside it.',
      },
      {
        question: 'Do storm shutters help with bay-side winter storms?',
        answer:
          'Our hurricane and storm shutters are built for high winds, heavy rain, hail and flying debris. The El Niño guide on our site covers wind-driven rain and debris, and what to check before a storm.',
      },
      {
        question: 'Do I need a permit?',
        answer: PERMIT_ANSWER,
      },
      {
        question: 'How do I get a quote?',
        answer: QUOTE_ANSWER,
      },
    ],
  },
  {
    path: '/service-areas/oakland-ca',
    slug: 'oakland-ca',
    kind: 'city',
    title: 'Roll Shutters in Oakland, CA | Inferno-Roll Shutters',
    description:
      'Wildfire-ready and storefront-ready roll shutters for Oakland homes and businesses, designed and built by the manufacturer. Call (888) 999-8809.',
    aiSummary:
      'Oakland page for wildfire-ready hills homes and storefront security roll shutters designed and built by Inferno-Roll Shutters.',
    h1: 'Wildfire-Ready and Storefront-Ready Roll Shutters in Oakland, CA',
    breadcrumbs: [HOME, HUB_CRUMB, { name: 'Oakland, CA', path: '/service-areas/oakland-ca' }],
    schemaType: 'Service',
    schemaName: 'Roll shutters in Oakland, CA',
    areaServedName: 'Oakland',
    intro: [
      [
        'The Oakland Hills know what a wildfire can do. A small fire on October 19, 1991 turned into a firestorm the next day when strong winds blew it up a hillside and then toward the bay. It killed 25 people and burned thousands of homes, in an area that had also burned in 1923, 1970 and 1980, according to ',
        {
          href: 'https://www.history.com/this-day-in-history/october-19/fire-sweeps-through-oakland-hills',
          label: 'HISTORY',
          external: true,
        },
        '. Each of those fires came in an autumn with little rain, and residents rebuilt after each one. Embers and radiant heat reach a house before the flame front does, and windows and doors are where they get in.',
      ],
      [
        'Across the rest of Oakland the worry changes. Shops, restaurants, warehouses and mixed-use buildings along commercial streets close for the night and want protection from break-ins. Our ',
        { href: '/products/heavy-duty', label: 'heavy-duty security shutter' },
        ' is made for storefronts, warehouses and other high-risk locations, and the ',
        { href: '/products/standard-security', label: 'standard security shutter' },
        ' suits light commercial spaces. We design and build both, so an Oakland owner can talk with the manufacturer about the opening in front of them.',
      ],
    ],
    nearby: [
      { href: '/service-areas/berkeley-ca', label: 'Berkeley, CA' },
      { href: '/service-areas/richmond-ca', label: 'Richmond, CA' },
      { href: '/service-areas/san-francisco-ca', label: 'San Francisco, CA' },
      { href: '/service-areas', label: 'All Bay Area service areas' },
    ],
    faqs: [
      {
        question: 'Do wildfire-resistant shutters help in a hills wildfire?',
        answer:
          'They are designed to help protect windows and doors from embers, radiant heat and flames. They protect the openings they cover, so the roof, vents and siding still need to be hardened, and no product guarantees a house will survive a fire.',
      },
      {
        question: 'Have your wildfire-resistant shutters been independently tested?',
        answer: FIRE_TEST_ANSWER,
      },
      {
        question: 'Can security shutters protect an Oakland storefront or warehouse?',
        answer:
          'Yes. Our heavy-duty security shutters use reinforced construction against forced entry, vandalism and break-ins, and are made for storefronts, warehouses and other high-risk locations.',
      },
      {
        question: 'What happens to my shutters if the power goes out?',
        answer:
          'Options include a removable manual override crank, solar-powered shutters with battery storage, or integration with a home battery system. We can also mix motorized and manual shutters in key places.',
      },
      {
        question: 'How big can a single shutter be?',
        answer:
          'A single shutter can be up to 24 feet wide, and about 15 feet tall at that width. Narrower shutters can be taller. Every shutter is custom-engineered for its opening.',
      },
      {
        question: 'How do I get a quote?',
        answer: QUOTE_ANSWER,
      },
    ],
  },
  {
    path: '/service-areas/berkeley-ca',
    slug: 'berkeley-ca',
    kind: 'city',
    title: 'Wildfire Shutters in Berkeley, CA | Inferno-Roll Shutters',
    description:
      'Wildfire-resistant roll shutters to help protect Berkeley hills windows and doors from embers and heat, designed and built by the manufacturer.',
    aiSummary:
      'Berkeley hills page for wildfire-resistant roll shutters that help protect windows and doors, designed and built by the manufacturer.',
    h1: 'Wildfire-Resistant Roll Shutters for Berkeley Hills Homes',
    breadcrumbs: [HOME, HUB_CRUMB, { name: 'Berkeley, CA', path: '/service-areas/berkeley-ca' }],
    schemaType: 'Service',
    schemaName: 'Roll shutters in Berkeley, CA',
    areaServedName: 'Berkeley',
    intro: [
      [
        'Berkeley maps its wildfire risk street by street. ',
        {
          href: 'https://berkeleyca.gov/safety-health/fire/understand-wildfire-risk-berkeley-hills',
          label: 'The City of Berkeley',
          external: true,
        },
        ' says risk is greatest in the Grizzly Peak and Panoramic Mitigation Areas, which run from Piedmont east to the city boundary, and that risk stays very high just west of Grizzly Peak Boulevard, in a Very High Fire Hazard Severity Zone. For homes in these areas the city requires defensible space within the first five feet around the house, with plants kept free of dead material. The 1991 fire that began in the Oakland hills also burned hillsides above Berkeley.',
      ],
      [
        'Clearing the first five feet is the first step. The next question is the glass and the gaps. Wildfire embers and radiant heat can break an ordinary window from a distance, and then fire is inside. Our wildfire-resistant roll shutters cover windows and doors, which is one of the seven parts of a house that our ',
        { href: '/faq', label: 'FAQ' },
        ' says must be fire-hardened. As the manufacturer, we can talk through how a shutter system fits a Berkeley hills home with the roof, vents and decks still to do.',
      ],
    ],
    nearby: [
      { href: '/service-areas/oakland-ca', label: 'Oakland, CA' },
      { href: '/service-areas/richmond-ca', label: 'Richmond, CA' },
      { href: '/service-areas', label: 'All Bay Area service areas' },
    ],
    faqs: [
      {
        question: 'Are shutters part of home hardening in the Berkeley hills?',
        answer:
          'Yes, for windows and doors. Our FAQ lists seven parts of a home that must be hardened: the roof, exterior walls, vents, all openings, patios and decks, fences, and soffits and overhangs. Shutters address the openings.',
      },
      {
        question: 'Do I still need defensible space if I have shutters?',
        answer:
          'Yes. Shutters protect the openings they cover and do not replace defensible space. The City of Berkeley sets its own defensible-space rules for the hills, so check them for your address.',
      },
      {
        question: 'Have your wildfire-resistant shutters been independently tested?',
        answer: FIRE_TEST_ANSWER,
      },
      {
        question: 'Do I need shutters on every door and window?',
        answer:
          'In most cases we recommend protecting all windows and doors, because embers and flames can reach any vulnerable opening.',
      },
      {
        question: 'What happens if flames reach the shutters?',
        answer:
          'They are designed to activate a proprietary coating that expands in extreme heat, creating an added barrier against heat, flames and embers. In a direct fire event, parts of the shutters may be damaged and need replacement.',
      },
      {
        question: 'How do I get a quote?',
        answer: QUOTE_ANSWER,
      },
    ],
  },
  {
    path: '/service-areas/san-francisco-ca',
    slug: 'san-francisco-ca',
    kind: 'city',
    title: 'San Francisco Security Shutters | Inferno-Roll Shutters',
    description:
      'Storefront and home roll shutters for San Francisco, designed and built by the manufacturer. Security, storm and fire protection. Free quote.',
    aiSummary:
      'San Francisco page for storefront and home roll shutters covering security, storm and wildfire protection, designed and built by the manufacturer.',
    h1: 'Security, Storm and Wildfire Roll Shutters in San Francisco, CA',
    breadcrumbs: [
      HOME,
      HUB_CRUMB,
      { name: 'San Francisco, CA', path: '/service-areas/san-francisco-ca' },
    ],
    schemaType: 'Service',
    schemaName: 'Roll shutters in San Francisco, CA',
    areaServedName: 'San Francisco',
    intro: [
      [
        'San Francisco is a city of storefronts, mixed-use buildings and tightly packed homes, so the first reason for a roll shutter here is often security. Shops, restaurants and offices shut for the night, and our ',
        { href: '/products/heavy-duty', label: 'heavy-duty security shutter' },
        ' is built for storefronts and other high-risk locations. Our ',
        { href: '/products/standard-security', label: 'standard security shutter' },
        ' also reduces outside noise, which matters on a busy street. Older buildings and unusual openings are common here, and our ',
        { href: '/contact', label: 'contact page' },
        ' describes custom shutters for historic facades and architect-specified openings, with on-site evaluation and precise fitment.',
      ],
      [
        'The weather matters too. For buildings near the ocean and the bay, the winter storm risk is wind-driven rain, flying debris and storm surge, and our ',
        { href: '/el-nino-storm-preparation', label: 'El Niño guide' },
        ', written for the California Coast and Bay Area, covers all three. NOAA forecasters expect a very strong El Niño this winter. We design and build the shutters, so property managers, contractors and owners can talk to the manufacturer about multi-site programs and contractor partnerships as well as a single storefront. Those programs are described on our ',
        { href: '/service', label: 'services page' },
        '.',
      ],
    ],
    nearby: [
      { href: '/service-areas/oakland-ca', label: 'Oakland, CA' },
      { href: '/service-areas/berkeley-ca', label: 'Berkeley, CA' },
      { href: '/service-areas', label: 'All Bay Area service areas' },
    ],
    faqs: [
      {
        question: 'Can security shutters protect a San Francisco storefront?',
        answer:
          'Yes. Our heavy-duty security shutters are made for storefronts, warehouses and other high-risk locations, and our standard security shutters suit retail stores and offices.',
      },
      {
        question: 'Do the shutters reduce street noise?',
        answer:
          'Our standard security shutter is described as reducing outside noise and improving insulation, for homes, storefronts and light commercial spaces.',
      },
      {
        question: 'Can you fit older or unusual openings?',
        answer:
          'Yes. We offer custom fabrication and retrofits, from historic facades to architect-specified openings, with on-site evaluation and precise fitment.',
      },
      {
        question: 'Do you work with contractors and property managers?',
        answer:
          'Yes. We run multi-site programs and contractor partnerships, with dedicated support and documentation.',
      },
      {
        question: 'How big can a single shutter be?',
        answer:
          'A single shutter can be up to 24 feet wide, and about 15 feet tall at that width. Narrower shutters can be taller. Every shutter is custom-engineered for its opening.',
      },
      {
        question: 'How do I get a quote?',
        answer: QUOTE_ANSWER,
      },
    ],
  },
  {
    path: '/service-areas/san-jose-ca',
    slug: 'san-jose-ca',
    kind: 'city',
    title: 'Roll Shutters in San Jose, CA | Inferno-Roll Shutters',
    description:
      'Wildfire-resistant, storm and security roll shutters for San Jose homes and foothill properties, from the manufacturer. Free quote: (888) 999-8809.',
    aiSummary:
      'San Jose page for wildfire-resistant, storm and security roll shutters for valley homes and foothill properties, from the manufacturer.',
    h1: 'Wildfire-Resistant, Storm and Security Roll Shutters in San Jose, CA',
    breadcrumbs: [HOME, HUB_CRUMB, { name: 'San Jose, CA', path: '/service-areas/san-jose-ca' }],
    schemaType: 'Service',
    schemaName: 'Roll shutters in San Jose, CA',
    areaServedName: 'San Jose',
    intro: [
      [
        'San Jose sits in a valley ringed by foothills, and wildfire has reached the county. In August 2020 the SCU Lightning Complex burned across Santa Clara County and neighboring counties, and ',
        {
          href: 'https://www.fire.ca.gov/incidents/2020/8/16/scu-lightning-complex',
          label: 'CAL FIRE reports 225 structures destroyed',
          external: true,
        },
        '. The ',
        {
          href: 'https://www.sanjoseca.gov/your-government/departments-offices/fire-department/public-education/wildfire-preparedness/hardening-your-home',
          label: 'City of San José publishes guidance on hardening your home',
          external: true,
        },
        '. For a house on the foothill edge, wildfire-resistant roll shutters cover the windows and doors that ordinary glass cannot protect from radiant heat.',
      ],
      [
        'Most of San Jose is far from the foothills, and there the reasons are everyday ones. Our ',
        { href: '/products/standard-security', label: 'standard security shutters' },
        ' add protection against break-ins, reduce outside noise and are described as helping lower utility costs. Roll shutters also need a little care in a dusty valley, so our ',
        { href: '/resources', label: 'maintenance guide' },
        ' recommends cleaning twice a year and more frequent lubrication in dusty areas. We design and build the shutters, and our service area runs from San Jose south to about Gilroy.',
      ],
    ],
    nearby: [
      { href: '/service-areas/oakland-ca', label: 'Oakland, CA' },
      { href: '/service-areas/san-francisco-ca', label: 'San Francisco, CA' },
      { href: '/service-areas', label: 'All Bay Area service areas' },
    ],
    faqs: [
      {
        question: 'Can shutters help protect a foothill home from embers?',
        answer:
          'They are designed to help protect windows and doors from embers, radiant heat and flames. They protect the openings they cover, so roofs, vents and siding still need hardening, and nothing guarantees a house will survive a fire.',
      },
      {
        question: 'Do I need shutters on every door and window?',
        answer:
          'In most cases we recommend protecting all windows and doors, because wildfires are unpredictable and embers can reach any vulnerable opening.',
      },
      {
        question: 'How do I maintain the shutters?',
        answer:
          'Clean and inspect at least twice a year, in spring and fall, and after major storms or wildfire season. Rinse with a garden hose, not a pressure washer, lubricate once a year or more often in dusty areas, and run the shutters fully up and down several times a year.',
      },
      {
        question: 'Can I install the shutters myself?',
        answer:
          'You can, but we rarely recommend it unless you are experienced with mechanical and electrical work. Installations must follow local and national fire and electrical codes, and most require a permit.',
      },
      {
        question: 'Do you serve all of Santa Clara County?',
        answer:
          'Our service area covers San Jose south to about Gilroy. Call us with your address to confirm.',
      },
      {
        question: 'How do I get a quote?',
        answer: QUOTE_ANSWER,
      },
    ],
  },
]

const HUB: ServiceAreaPageContent = {
  path: '/service-areas',
  kind: 'hub',
  title: 'Bay Area Roll Shutter Service Areas | Inferno-Roll Shutters',
  description:
    'Inferno-Roll Shutters serves the nine-county Bay Area: Richmond, Oakland, Berkeley, San Francisco, San Jose and more. Call (888) 999-8809 for a free quote.',
  aiSummary:
    'Service area hub for Inferno-Roll Shutters, a roll shutter manufacturer in Richmond, CA serving the nine-county San Francisco Bay Area.',
  h1: 'Roll Shutter Service Areas in the San Francisco Bay Area',
  breadcrumbs: [HOME, HUB_CRUMB],
  schemaType: 'CollectionPage',
  schemaName: 'Bay Area Roll Shutter Service Areas',
  showCityDirectory: true,
  intro: [
    [
      'Inferno-Roll Shutters is a roll shutter manufacturer based in Richmond, CA, serving the nine-county San Francisco Bay Area. We design and build wildfire-resistant, hurricane and storm, and security roll shutters. The Bay Area asks a lot of a building’s windows and doors: wildfire embers and radiant heat in the hills and wildland edges of the East Bay, Marin and Sonoma, winter storm wind and rain along the coast and bay, and break-ins at storefronts in the city centers. NOAA forecasters expect a very strong El Niño this winter, according to our ',
      { href: '/el-nino-storm-preparation', label: 'El Niño preparation guide' },
      '.',
    ],
    [
      'The service area runs along the coast from north of Santa Rosa and inland to about Vacaville and I-505. It reaches east in Contra Costa County to about Antioch and Brentwood, includes Livermore in Alameda County, and runs south through San Jose to about Gilroy.',
    ],
    [
      'Not sure whether we reach your address? Call (888) 999-8809 or add your zip code to the ',
      { href: '/quote', label: 'quote form' },
      '.',
    ],
  ],
  counties: [
    'Sonoma County: Santa Rosa and the cities south of it',
    'Napa County: Napa',
    'Solano County: Vallejo, Fairfield, Vacaville',
    'Marin County',
    'San Francisco',
    'San Mateo County',
    'Contra Costa County: Richmond, east to about Antioch and Brentwood',
    'Alameda County: Oakland, Berkeley, Livermore',
    'Santa Clara County: San Jose, south to about Gilroy',
  ],
  faqs: [
    {
      question: 'Which areas do you serve?',
      answer:
        'We serve the nine-county San Francisco Bay Area: Sonoma, Napa, Solano, Marin, San Francisco, San Mateo, Contra Costa, Alameda and Santa Clara counties. The area runs along the coast from north of Santa Rosa and inland to about Vacaville, Antioch and Brentwood, and south through San Jose to about Gilroy.',
    },
    {
      question: 'Are you the manufacturer?',
      answer:
        'Yes. We design and build our own roll shutters, made in the USA, and our home city is Richmond.',
    },
    {
      question: 'Do you serve Santa Cruz, Monterey, Sacramento or Stockton?',
      answer:
        'Santa Cruz is at the edge of our area, so call us with the address and we will tell you. Monterey, Carmel, Pebble Beach, Sacramento and Stockton are outside our service area.',
    },
    {
      question: 'Have your wildfire-resistant shutters been independently tested?',
      answer: FIRE_TEST_ANSWER,
    },
    {
      question: 'Do I need a permit?',
      answer: PERMIT_ANSWER,
    },
    {
      question: 'How do I get a price?',
      answer: HUB_QUOTE_ANSWER,
    },
  ],
}

export const SERVICE_AREA_PAGES: ServiceAreaPageContent[] = [HUB, ...SERVICE_AREA_CITIES]

export const SERVICE_AREA_PAGE_SEO: Record<
  string,
  {
    title: string
    description: string
    aiSummary: string
    breadcrumbs: ServiceAreaPageContent['breadcrumbs']
  }
> = Object.fromEntries(
  SERVICE_AREA_PAGES.map((page) => [
    page.path,
    {
      title: page.title,
      description: page.description,
      aiSummary: page.aiSummary,
      breadcrumbs: page.breadcrumbs,
    },
  ]),
)

export function getServiceAreaPage(pathname: string): ServiceAreaPageContent | undefined {
  const path = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return SERVICE_AREA_PAGES.find((page) => page.path === path)
}

export const SHUTTER_SYSTEM_LINKS = [
  {
    href: '/products/fire-resistant',
    label: 'Wildfire-resistant roll shutters',
    text: 'designed to help protect windows and doors from wildfire embers, radiant heat and flames.',
  },
  {
    href: '/products/hurricane-storm',
    label: 'Hurricane and storm shutters',
    text: 'built for high winds, heavy rain, hail and flying debris.',
  },
  {
    href: '/products/standard-security',
    label: 'Standard security shutters',
    text: 'everyday security, noise reduction and energy efficiency.',
  },
  {
    href: '/products/heavy-duty',
    label: 'Heavy-duty security shutters',
    text: 'reinforced construction against forced entry and vandalism.',
  },
] as const

export const MANUFACTURER_POINTS = [
  'We are the manufacturer: we design and build the shutters, made in the USA.',
  'Independent fire testing: our wildfire-resistant shutters passed the radiation and flame tests done by an accredited fire lab to ASTM standards.',
  'Made for your openings: every shutter is custom-engineered, up to 24 feet wide for a single shutter, with the motor and slats matched to the size and wind load.',
  'Wildfire, storm and security in one system.',
  'Control that fits your home: automatic, remote or manual operation, app and voice control, and a manual override or solar backup for power outages.',
  'Clear about limits: shutters protect the openings they cover, and we say plainly that they do not guarantee a house will survive a fire.',
  'Permit-aware: most installations need a permit, and we recommend checking with your local building department first.',
] as const

export const PROJECT_STEPS = [
  'Site assessment and measurement, or photos and sizes from you.',
  'Engineering review.',
  'Custom fabrication.',
  'Delivery and preparation.',
  'Installation.',
] as const
