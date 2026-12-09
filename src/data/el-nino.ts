export const EL_NINO_FAQ = [
  {
    question: 'Do I really need storm shutters in California?',
    answer:
      'In a normal winter, many California homes get by without them. In a very strong El Niño year, coastal and hillside homes face repeated atmospheric rivers, high winds and debris. Shutters are the fastest way to protect glass and keep water out of window and door frames.',
  },
  {
    question: 'How do I choose shutters for my property?',
    answer:
      "Start with your exposure. Ocean-facing and ground-floor openings need the highest protection. We'll look at your opening sizes, mounting surfaces and goals, such as storm, security, shade or wildfire, and recommend the right system for each opening.",
  },
  {
    question: 'Can you inspect shutters I already have?',
    answer:
      'Yes. Our service team inspects, repairs and retrofits roll shutter systems. We check slats, seals, guide rails, motors and manual operation. Schedule an inspection.',
  },
  {
    question: 'Do the shutters work if the power goes out?',
    answer:
      "Yes. Every system can be operated manually. We'll show you how at installation, and it's worth a quick practice run before each storm season.",
  },
  {
    question: 'Are financing options available?',
    answer:
      'Yes. Financing is available, so you can protect your home now and pay over time. Ask about options when you request your quote.',
  },
  {
    question: 'What is included in my free quote?',
    answer:
      "We review your openings, photos and goals, then send preliminary pricing. Once you approve, we confirm exact measurements, finalize the price and schedule fabrication and installation. There's no cost or obligation for the quote.",
  },
  {
    question: 'Why do you call West Coast shutters "hurricane-rated"?',
    answer:
      'California doesn\'t have a hurricane building code. We use "hurricane-rated" because our storm shutters are tested to the same kind of wind and debris-impact standards used in hurricane regions. Your quote lists the exact ratings for the system you choose.',
  },
] as const

export const EL_NINO_PROOF_POINTS = [
  '2x4 at 120 MPH debris impact rating',
  'Stainless steel coastal hardware',
  'Deploys in seconds, not hours',
  'Financing available',
] as const

export const EL_NINO_THREATS = [
  {
    title: 'Wind-driven rain',
    body: 'Water is forced around window and door frames, soaking walls, floors and insulation.',
  },
  {
    title: 'Flying debris',
    body: 'Branches, patio furniture and roof tiles turn into projectiles that break glass.',
  },
  {
    title: 'Wave crash and surge',
    body: 'On the coast, waves and surge push water and sand straight at ground-floor openings.',
  },
] as const

export const EL_NINO_STEPS = [
  {
    title: 'Assess your openings',
    intro:
      'Walk the house and list every window, slider, French door and garage opening. Start with the sides that face the ocean or the prevailing storm winds, plus any ground-floor openings in a low spot.',
    bullets: [
      'Note the rough width and height of each opening',
      "Check what's protecting it today: nothing, plywood, or older shutters",
      'Look at the mounting surface: stucco, wood, block or siding',
      'Take a photo of each one',
    ],
    closing: 'Those photos and sizes are all we need to send you preliminary pricing.',
    cta: { label: 'Send My Photos & Sizes', href: '/quote' as const },
  },
  {
    title: 'Check the shutters you already have',
    intro:
      'Already have roll shutters? Salt air and summer heat wear down seals, slats and motors. Test every shutter before the first storm, not during it.',
    bullets: [
      'Run each shutter fully down and up; listen for grinding or slipping',
      'Look for corrosion, bent slats and gaps along the guide rails',
      'Make sure everyone at home knows how to operate them, including manual operation in a power outage',
    ],
    closing:
      'Find a problem? Our service team can inspect, repair or retrofit your roll shutter system.',
    cta: { label: 'Schedule an Inspection', href: '/service' as const },
  },
  {
    title: 'Get protected before the storms',
    intro: 'Roll shutters are custom-made for each opening, so lead time matters. Lock in your spot now.',
    bullets: [
      'Free quote: we review your openings, photos and goals.',
      'Preliminary pricing: a clear price before you commit.',
      'Measure and fabricate: we confirm exact sizes and build your shutters.',
      'Professional installation: our installers mount and test every shutter.',
    ],
    closing: "Financing is available, so you don't have to wait for the next storm season.",
    cta: { label: 'Get a Free Quote', href: '/quote' as const },
  },
] as const

export const EL_NINO_FEATURES = [
  {
    title: 'Hurricane-force wind resistance',
    body: 'Multi-layer aluminum slats built to stand up to storm-force gusts.',
  },
  {
    title: '2x4 at 120 MPH impact rating',
    body: 'Tested against a 2x4 fired at 120 MPH, the kind of debris storms actually throw.',
  },
  {
    title: 'Sealed water barrier',
    body: 'Keeps wind-driven rain away from window and door frames.',
  },
  {
    title: 'Stainless steel coastal hardware',
    body: 'Stainless fasteners and hardware stand up to salt air year after year.',
  },
  {
    title: 'Deploys in seconds',
    body: 'Close every shutter with a button or remote. No ladders, no plywood.',
  },
  {
    title: 'Ready all year',
    body: 'The same shutter adds security, shade and wildfire protection after storm season.',
  },
] as const

export const EL_NINO_MODELS = [
  {
    model: 'I 4500',
    description: 'Double-wall extruded aluminum',
    image: '/images/products/models/hurricane-i4500.png',
    alt: 'Inferno-Roll I 4500 double-wall extruded aluminum storm shutter slat',
  },
  {
    model: 'I 5600',
    description: 'Single-wall extruded aluminum',
    image: '/images/products/models/hurricane-i5600.png',
    alt: 'Inferno-Roll I 5600 single-wall extruded aluminum storm shutter slat',
  },
] as const

export const EL_NINO_RELATED_LINKS = [
  {
    label: 'Hurricane & Storm Shutters',
    detail: 'Specs, sizes and options',
    href: '/products/hurricane-storm',
  },
  {
    label: 'When the Pacific Comes for Your Home',
    detail: "The Zelda's Capitola story",
    href: '/blog/when-the-pacific-comes-for-your-home',
  },
  {
    label: 'Shutter Maintenance Guide',
    detail: 'Seasonal care for existing shutters',
    href: '/resources',
  },
  {
    label: 'Wildfire-Resistant Shutters',
    detail: 'The same system for wildfire season',
    href: '/products/fire-resistant',
  },
] as const
