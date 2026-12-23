export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products/overview' },
  { label: 'Become a Dealer', href: '/becomeadealer' },
  { label: 'Services', href: '/service' },
  { label: 'Investor info', href: '/investor-info' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
] as const

export const FOOTER_LINKS_PRIMARY = [
  { label: 'Products Overview', href: '/products/overview' },
  { label: 'Product Specifications', href: '/products/details' },
  { label: 'Wildfire-Resistant Shutters', href: '/products/fire-resistant' },
  { label: 'Hurricane & Storm Shutters', href: '/products/hurricane-storm' },
  { label: 'Standard Security Shutters', href: '/products/standard-security' },
  { label: 'Heavy-Duty Security Shutters', href: '/products/heavy-duty' },
  { label: 'Stainless Steel Shutters', href: '/stainless-steel-roll-shutters' },
  { label: 'Services', href: '/service' },
  { label: 'About Us', href: '/about' },
] as const

export const FOOTER_LINKS_SECONDARY = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'Become a Dealer', href: '/becomeadealer' },
  { label: 'Request a Quote', href: '/quote' },
] as const

export const FOOTER_LINKS_TERTIARY = [
  { label: 'Contact', href: '/contact' },
  { label: 'Investor Info', href: '/investor-info' },
] as const

export const PHONE = '(888) 999-8809'
export const PHONE_HREF = 'tel:+18889998809'
export const EMAIL = 'info@infernoshutters.com'
export const PUBLIC_BRAND_NAME = 'Inferno-Roll Shutters'
export const LEGAL_ENTITY_NAME = 'Inferno Roll Shutters Inc'
export const COMPANY_LINKEDIN_URL = 'https://www.linkedin.com/company/infernorollshutters/'
export const RESILIENT_BUILDING_ALLIANCE_URL = 'https://www.resilientbuildingalliance.com'

export const BUSINESS_ADDRESS = {
  streetAddress: '230 Macdonald Ave',
  addressLocality: 'Richmond',
  addressRegion: 'CA',
  postalCode: '94801',
  addressCountry: 'US',
} as const

export const BUSINESS_ADDRESS_LINE = '230 Macdonald Ave, Richmond, CA 94801'

/**
 * Census Bureau Public Address Ranges geocode for 230 Macdonald Ave, Richmond, CA 94801
 * (matched address: 230 MACDONALD AVE, RICHMOND, CA, 94801).
 */
export const BUSINESS_GEO = {
  latitude: 37.93564,
  longitude: -122.367354,
} as const

export const FAQ_KEY_TAKEAWAYS = [
  'Inferno-Roll Shutters is the public name of Inferno Roll Shutters Inc, a roll shutter manufacturer. The company is not a contractor.',
  'The address is 230 Macdonald Ave, Richmond, CA 94801. The phone number is (888) 999-8809.',
  'Products are made in the USA: wildfire-resistant roll shutters, hurricane, storm, and snow protection roll shutters, and security roll shutters in standard and heavy-duty builds.',
] as const

export const SOCIAL_LINKS = [
  {
    href: 'https://www.facebook.com/profile.php?id=61572242558667',
    label: 'Facebook',
  },
  {
    href: 'https://x.com/Infernoshutters',
    label: 'X',
  },
  {
    href: 'https://www.linkedin.com/company/infernorollshutters/',
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/infernorollshutters/',
    label: 'Instagram',
  },
] as const

export const CONTACT_FAQ_ITEMS = [
  {
    question: 'Do you have independent testing done on your shutters?',
    answer:
      'Yes, we do. In order to comply with the minimum "Wall Test" configuration generally required by the fire code, we easily passed the radiation and flame tests done by an accredited fire-lab according to ASTM Standards.',
  },
  {
    question: 'What sort of color alternatives do you offer?',
    answer:
      ' We offer a limited number of standard finish colors: white, beige, ivory, bronze, grey, silver metallic, as shown on our website (ref page product page) but we can customize any color you might choose for an additional price. Some darker colors such as black and dark bronze may increase the price slightly so let us know your preferences.  Please provide us with a color specification from Sherwin Williams at Lowes or Behr Paints at Home Depot to discuss. A paint sample swatch or a paint name and number are most useful.',
  },
  {
    question: 'Can I install Inferno shutters myself, and do I need a permit?',
    answer:
      'You can install Inferno shutters yourself, but we rarely recommend it unless you are experienced with mechanical and electrical work. Installations must comply with all local and national fire and electrical codes, and most require a permit - especially because of the electrical connections and egress (escape) window requirements for bedrooms, basements, and habitable attics.\n\nWhile some simple installations can be straightforward, others involving wiring, safety sensors, and controls are best handled by a qualified contractor. We have trained dealers in many areas whose professional work is guaranteed and fully covered under our warranty.\n\nImportant: If a permit is required in your area and you skip it, your Inferno warranty will be voided. We strongly recommend checking with your local building department first.',
  },
  {
    question: 'What sort of warranty do you offer?',
    answer:
      'Inferno offers a strong, tiered warranty on our wildfire-resistant shutters:\n\nMotors: 5-year warranty\n\nWildfire-resistant products (shutters, components, etc.): 3-year warranty\n\nIn coastal areas, the warranty on the wildfire-resistant products may be reduced (sometimes to as little as 1 year) depending on exposure to salt spray, ocean mist, or direct wave splash. Heavy salt-air environments are very corrosive, so the warranty is adjusted accordingly to reflect the harsher conditions.\n\nWe also incorporate the manufacturer\'s warranty from our motor and component suppliers (such as FireFree), similar to how Rolla-Shield structures their coverage. Full warranty details, including any regional exceptions, are provided with your quote and in the final warranty documentation.\n\nWe recommend discussing your specific location with us so we can clearly outline the exact warranty terms that will apply to your installation.',
  },
  {
    question: 'Do I need to maintain my shutters once they are installed?',
    answer:
      'Your safety is our concern. Regular maintenance should include rinsing the shutters with water to remove debris, dust, and buildup in the guiderails and between the hinges of the slat. Debris may impact performance and whether or not your shutters operate smoothly. Poor maintenance habits can compromise your safety. We recommend joining our maintenance program, where we remind you and your installer each year to inspect all working and non-working parts of your shutters to ensure they are functioning properly. We are also developing an Extended Warranty Program to provide first-class service for the life of your shutters. Please see the Maintenance section of this website for more details.',
  },
  {
    question: 'How much do shutters cost for an average house?',
    answer:
      'It\'s hard to provide a reliable estimate based only on the overall size of the house. The actual cost depends on the total square footage of the shutters, how many units are required, and whether you choose manual or motorized controls. Every project is unique.',
  },
  {
    question: 'Do other parts of my house need to be fire-proof?',
    answer:
      'There are seven critical parts of a home\'s building envelope that must be fire-hardened to give it the best chance of withstanding a wildfire:\n\nThe roof\nThe exterior walls\nThe eave, attic and crawl-space vents\nAll openings: windows and doors\nPatios & Decks\nFences\nSoffits and overhangs\n\nThese seven areas are the primary ways embers and flames can enter or ignite a home. If even one of them is left unprotected or vulnerable, the entire house can still burn down, regardless of how well the other six are defended.',
  },
  {
    question: 'Are your shutters guaranteed to save my house in a fire?',
    answer:
      'No. Inferno shutters are not guaranteed to save your entire home. However, they effectively protect the windows, doors, and openings they cover, but a house can still burn if the roof, siding, or eave vents are not properly fire-hardened. All seven critical areas must be equally well protected.\n\nOur team can help you evaluate your full property and create a complete wildfire defense plan.',
  },
  {
    question: 'How tall and wide can you make Inferno shutters?',
    answer:
      'Our maximum width for a single shutter is 24 feet. At that full 24-foot width, the maximum height is approximately 15 feet. We can build taller shutters when the width is narrower (for example, 4-6 feet wide).\n\nEvery Inferno shutter is custom-engineered by our team to ensure the motor has adequate lifting capacity and the slats are strong enough for the specific size and wind load requirements.',
  },
  {
    question: 'What happens to my shutters if there\'s a fire and flames reach my house?',
    answer:
      'Our shutters are designed to activate a proprietary coating that expands when exposed to extreme heat, creating an additional protective barrier against heat, flames and embers.\n\nIn a direct fire event, parts of the shutters may sustain damage and require replacement. In the unfortunate event that your home is impacted by wildfire, Inferno will offer significantly reduced pricing on replacement to help you recover as quickly and affordably as possible.\n\nWe consider protecting your home and family the highest priority - replacing parts is a small sacrifice compared to the potential loss of your entire home.',
  },
  {
    question: 'Do I need shutters on ALL my doors and windows?',
    answer:
      'In most cases, yes, we strongly recommend protecting all windows and doors with Inferno shutters. Wildfires are highly unpredictable. Extreme winds, shifting fire behavior, and intense heat can push embers and flames toward any vulnerable opening. Leaving even a few unprotected windows or doors significantly increases your risk.\n\nWe cannot predict Mother Nature, as seen in the devastating fires in Pacific Palisades, Malibu, and Paradise. Full protection gives your home the best possible chance of survival.',
  },
  {
    question: 'How can I expedite getting a shutter pricing quote?',
    answer:
      'The fastest way to receive a preliminary quote is to provide the width × height of each window, door, or opening you want protected.\n\nHere are the easiest options:\n\nSend us a list of measurements for each opening.\n\nShare your home\'s drawings or window/door schedule.\n\nPictures of openings and elevation of the house\n\nOnce we have the measurements, we can quickly prepare a detailed estimate for you',
  },
  {
    question: 'What happens when the power goes out?',
    answer:
      'Inferno motorized shutters offer several reliable options for power outages:\n\nManual Override Crank (recommended upgrade): Allows you to manually open or close the shutters using a removable crank. This is especially useful for emergency egress from bedrooms.\n\nSolar-Powered Shutters: Fully independent of house power. They include battery storage that can last over a month!\n\nBattery Backup: We can integrate a home battery system (such as Tesla Powerwall) paired with solar for full backup power.\n\nWe can also install a mix of motorized and manual shutters in strategic locations to ensure easy operation during extended outages.\n\nLet us know your needs and we\'ll design the best solution for reliable access and safety.',
  },
  {
    question: 'Will Inferno guarantee I will get insurance for my house?',
    answer:
      'No guarantee:  but we can certainly help. We have insurance companies we work with that recommend our shutters for fire, security and safety benefits, all of which will help acquire and reduce that cost of insurance.',
  },
] as const

export const CONTACT_FAQ_PREVIEW_COUNT = 3
export const ABOUT_TEAM_MEMBERS = [
  {
    name: 'John Smith',
    role: 'Founder',
    bio: 'Leads Inferno-Roll with a focus on wildfire-ready home protection and long-term customer trust.',
    image: '/images/john.png',
  },
  {
    name: 'Jane Doe',
    role: 'Lead Engineer',
    bio: 'Oversees product engineering, installation standards, and performance testing for every shutter system.',
    image: '/images/david.png',
  },
  {
    name: 'Mash Dutman',
    role: 'Lead Sales',
    bio: 'Helps homeowners and builders choose the right shutter solutions for fire, storm, and security needs.',
    image: '/images/eric.png',
  },
  {
    name: 'Dara Smith',
    role: 'Lead Engineer',
    bio: 'Supports field operations, technical documentation, and quality assurance across service regions.',
    image: '/images/glenn.png',
  },
] as const

export const ABOUT_ACCREDITATIONS = [
  { label: 'CAL FIRE', tone: 'red' },
  { label: 'intertek', tone: 'green' },
  { label: 'UL', tone: 'navy' },
  { label: 'Intertek', tone: 'navy' },
  { label: 'CLCA', tone: 'navy' },
] as const
export const PRODUCT_MENU_ITEMS = [
  { label: 'Overview', href: '/products/overview' },
  { label: 'Details', href: '/products/details' },
  { label: 'Stainless Steel', href: '/stainless-steel-roll-shutters' },
] as const