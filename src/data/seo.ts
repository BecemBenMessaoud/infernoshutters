import { PRODUCT_OVERVIEW_CARDS } from './products'
import { BLOG_ARTICLES, getBlogArticle } from './blog'
import { SERVICE_AREA_PAGE_SEO } from './service-areas'

export const SITE_NAME = 'Inferno-Roll Shutters'
export const SITE_NAME_SHORT = 'Inferno-Roll'
export const SITE_TAGLINE = 'Home Defense Meets Wildfire Science'
export const SITE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') ?? 'https://www.infernoshutters.com'
export const TWITTER_HANDLE = '@Infernoshutters'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og/home.jpg`
export const OG_IMAGES = {
  home: `${SITE_URL}/images/og/home.jpg`,
  fireResistant: `${SITE_URL}/images/og/fire-resistant.jpg`,
  hurricaneStorm: `${SITE_URL}/images/og/hurricane-storm.jpg`,
  blogFeatured: `${SITE_URL}/images/og/blog-wildfire-windows.jpg`,
  services: `${SITE_URL}/images/og/services.jpg`,
} as const
export const LOGO_URL = `${SITE_URL}/images/Logo%20Inferno.png`

export const COMPANY = {
  description:
    'Manufacturer of motorized wildfire-resistant, hurricane and storm, and security roll shutters, custom-engineered for each opening. Based in Richmond, CA and serving the nine-county San Francisco Bay Area.',
  phone: '(888) 999-8809',
  email: 'info@infernoshutters.com',
} as const

export type PageSeoConfig = {
  title: string
  description: string
  keywords?: string
  ogType?: 'website' | 'article' | 'product'
  ogImage?: string
  noindex?: boolean
  aiSummary?: string
  breadcrumbs: Array<{ name: string; path: string }>
}

const BASE_KEYWORDS =
  'roll shutters, wildfire-resistant shutters, wildfire protection, hurricane shutters, security shutters, Inferno-Roll, home hardening'

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  '/': {
    title: 'Roll Shutter Manufacturer, Bay Area | Inferno-Roll Shutters',
    description:
      'Wildfire-resistant, storm and security roll shutters designed and built by the manufacturer for Bay Area homes and businesses. Free quote: (888) 999-8809.',
    keywords: `${BASE_KEYWORDS}, CAL FIRE home hardening, defensible space, ember protection`,
    ogImage: OG_IMAGES.home,
    aiSummary:
      'Inferno-Roll Shutters designs and builds wildfire-resistant, storm and security roll shutters in Richmond, CA for the San Francisco Bay Area.',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about': {
    title: 'About the Manufacturer | Inferno-Roll Shutters',
    description:
      'Inferno-Roll Shutters designs and builds wildfire-resistant, storm and security roll shutters made in the USA. Based in Richmond, CA, serving the Bay Area.',
    keywords: `${BASE_KEYWORDS}, about Inferno, roll shutter manufacturer, Richmond CA, made in the USA`,
    aiSummary:
      'About Inferno-Roll Shutters, a USA manufacturer of wildfire-resistant, storm and security roll shutters based in Richmond, CA and serving the Bay Area.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/becomeadealer': {
    title: 'Become a Roll Shutter Dealer | Inferno-Roll Shutters',
    description:
      'Carry roll shutters made by the manufacturer. Tell us about your business and our team will reach out to discuss dealer opportunities.',
    keywords: `${BASE_KEYWORDS}, dealer program, shutter installer partnership`,
    aiSummary:
      'Dealer application page for contractors and installers interested in selling and installing Inferno-Roll shutter systems.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Become a Dealer', path: '/becomeadealer' },
    ],
  },
  '/contact': {
    title: 'Contact Us in Richmond, CA | Inferno-Roll Shutters',
    description:
      'Find us at 230 McDonalds Ave, Richmond, CA 94801 or call (888) 999-8809. Open Monday to Saturday, 8 AM to 6 PM. Serving the Bay Area.',
    keywords: `${BASE_KEYWORDS}, contact, quote request, customer support`,
    aiSummary:
      'Contact page with phone, email, and inquiry form for homeowners and businesses seeking roll shutter solutions.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/faq': {
    title: 'Roll Shutter FAQ and Answers | Inferno-Roll Shutters',
    description:
      'Answers on fire testing, permits and self-install, power outages, maximum size, maintenance and how to get a roll shutter quote.',
    keywords: `${BASE_KEYWORDS}, FAQ, shutter maintenance, installation permit, wildfire shutters`,
    aiSummary:
      'FAQ on fire testing, permits, self-install, power outages, shutter size, maintenance, and requesting a quote.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },
  '/blog': {
    title: 'Wildfire and Shutter Blog | Inferno-Roll Shutters',
    description:
      'Articles on wildfire science, home hardening, wildfire insurance and break-in security for Bay Area homeowners from the Inferno-Roll Shutters team.',
    keywords: `${BASE_KEYWORDS}, wildfire blog, home hardening tips, defensible space, ember protection`,
    aiSummary:
      'Blog index covering wildfire science, home hardening, insurance, and fire-tested roll shutter protection for windows and doors.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
  },
  '/resources': {
    title: 'Wildfire, Storm and Shutter Guides | Inferno-Roll Shutters',
    description:
      'Guides on El Niño storm preparation, seasonal shutter maintenance and wildfire home defense from the Inferno-Roll Shutters team.',
    keywords: `${BASE_KEYWORDS}, wildfire resources, shutter guides, home hardening checklist`,
    aiSummary:
      'Resource library with guides on wildfire defense layers, shutter specifications, and regulatory compliance for homeowners.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
    ],
  },
  '/el-nino-storm-preparation': {
    title: 'El Niño Storm Prep, California | Inferno-Roll Shutters',
    description:
      'NOAA forecasters expect a very strong El Niño this winter. Follow a 3-step plan and see how storm shutters protect Bay Area and coastal homes.',
    keywords: `${BASE_KEYWORDS}, El Niño storm preparation, California storm shutters, atmospheric river, hurricane shutters`,
    ogImage: OG_IMAGES.hurricaneStorm,
    aiSummary:
      'El Niño storm preparation guide for California homes. Covers NOAA winter outlook, a 3-step prep plan, West Coast storm shutter features, the Zelda’s Capitola case study, FAQ, and a free quote CTA.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'El Niño Storm Preparation', path: '/el-nino-storm-preparation' },
    ],
  },
  '/investor-info': {
    title: 'Investor Information | Inferno-Roll Shutters',
    description:
      'Investor information for Inferno-Roll Shutters, a Richmond, CA manufacturer of wildfire-resistant, storm and security roll shutters.',
    keywords: `${BASE_KEYWORDS}, investor relations, company growth`,
    aiSummary:
      'Investor-facing overview of Inferno-Roll market position, product innovation, and growth in wildfire protection.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Investor Info', path: '/investor-info' },
    ],
  },
  '/service': {
    title: 'Roll Shutter Installation, Repair | Inferno-Roll Shutters',
    description:
      'Installation, repair and maintenance services for Inferno-Roll shutters in the Bay Area. Request a service call or a free estimate.',
    keywords: `${BASE_KEYWORDS}, shutter installation, repair service, maintenance plans`,
    ogImage: OG_IMAGES.services,
    aiSummary:
      'Installation, repair, and maintenance services for Inferno-Roll shutters in the San Francisco Bay Area.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/service' },
    ],
  },
  '/products/overview': {
    title: 'Fire, Storm, Security Roll Shutters | Inferno-Roll Shutters',
    description:
      'Compare wildfire-resistant, hurricane and storm, standard security and heavy-duty roll shutters, designed and built by the manufacturer.',
    keywords: `${BASE_KEYWORDS}, product comparison, wildfire-resistant shutter, hurricane shutter`,
    aiSummary:
      'Product catalog with four shutter categories, comparison table, and links to detailed specifications for each system.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products/overview' },
    ],
  },
  '/products/details': {
    title: 'Roll Shutter Slat Specifications | Inferno-Roll Shutters',
    description:
      'Slat model specs for the I 4000 to I 5620 series aluminum slats and the SAS RC3 SS stainless steel slat, for fire, storm and security use.',
    keywords: `${BASE_KEYWORDS}, slat specifications, I4500, I5600, aluminum shutter models`,
    aiSummary:
      'Technical specifications page listing all Inferno-Roll slat models with construction details and performance characteristics.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products/overview' },
      { name: 'Specifications', path: '/products/details' },
    ],
  },
  '/privacy': {
    title: 'Privacy Policy | Inferno-Roll Shutters',
    description:
      'How Inferno-Roll Shutters collects, uses and protects personal information on this website, including your California CCPA and CPRA privacy rights.',
    aiSummary:
      'Legal privacy policy describing data collection, cookies, and personal information handling for Inferno-Roll website visitors and quote requests.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Inferno-Roll Shutters',
    description:
      'Website and service terms for Inferno-Roll Shutters, the Richmond, CA roll shutter manufacturer. Please read them before requesting a quote or service.',
    aiSummary:
      'Terms and conditions for the Inferno-Roll Shutters website, a Richmond, CA roll shutter manufacturer.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
  },
  '/quote': {
    title: 'Request a Free Roll Shutter Quote | Inferno-Roll Shutters',
    description:
      'Request a free quote on wildfire-resistant, storm or security roll shutters from the manufacturer. Call (888) 999-8809 or send your zip and opening sizes.',
    keywords: `${BASE_KEYWORDS}, free quote, shutter pricing, estimate`,
    aiSummary:
      'Quote request form for homeowners and businesses to receive customized roll shutter pricing.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Request a Quote', path: '/quote' },
    ],
  },
  '/quote/received': {
    title: 'Quote Request Received | Inferno-Roll Shutters',
    description:
      'Your quote request reached Inferno-Roll Shutters in Richmond, CA. We follow up on wildfire-resistant, storm, or security shutters. Call (888) 999-8809.',
    noindex: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Quote Received', path: '/quote/received' },
    ],
  },
  '/newsletter/confirmed': {
    title: 'Newsletter Confirmed | Inferno-Roll Shutters',
    description:
      'Your Inferno-Roll Shutters newsletter subscription is confirmed. Watch for notes on wildfire science, home hardening, and shutter care from Richmond, CA.',
    noindex: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Newsletter confirmed', path: '/newsletter/confirmed' },
    ],
  },
  '/newsletter/confirm-failed': {
    title: 'Newsletter Confirmation Failed | Inferno-Roll Shutters',
    description:
      'This Inferno-Roll Shutters newsletter link is invalid or has expired. Subscribe again from the site, or call (888) 999-8809 on Monday to Saturday.',
    noindex: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Newsletter confirmation', path: '/newsletter/confirm-failed' },
    ],
  },
  ...Object.fromEntries(
    Object.entries(SERVICE_AREA_PAGE_SEO).map(([path, seo]) => [
      path,
      {
        title: seo.title,
        description: seo.description,
        aiSummary: seo.aiSummary,
        breadcrumbs: seo.breadcrumbs.map((crumb) => ({ name: crumb.name, path: crumb.path })),
      },
    ]),
  ),
}

const BLOG_SEO: Record<string, { title: string; description: string }> = {
  'why-windows-and-doors-fail-first-in-a-wildfire': {
    title: 'Why Windows Fail First in Wildfire | Inferno-Roll Shutters',
    description:
      'Embers and radiant heat can break ordinary glass before flames arrive. See why windows and doors fail first and what protects them.',
  },
  'wildfire-insurance-home-hardening': {
    title: 'Wildfire Insurance and Hardening | Inferno-Roll Shutters',
    description:
      'Wildfire insurance is getting harder to keep. Learn how home hardening, including protecting windows and doors, fits into your plan.',
  },
  'why-every-home-in-a-wildfire-zone-needs-more-than-defensible-space': {
    title: 'Beyond Defensible Space | Inferno-Roll Shutters',
    description:
      'Defensible space matters, but homes in wildfire zones need more. Learn which parts of a house to harden beyond the yard, starting with windows and doors.',
  },
  'what-actually-stops-a-break-in': {
    title: 'What Actually Stops a Break-In | Inferno-Roll Shutters',
    description:
      'A practical look at what actually stops a break-in at your windows and doors, and where standard and heavy-duty security roll shutters fit in.',
  },
  'when-the-pacific-comes-for-your-home': {
    title: 'Pacific Storms and Your Home | Inferno-Roll Shutters',
    description:
      'West Coast storm protection: how wind, surf and debris threaten windows and doors, and how to prepare your home before the next storm.',
  },
}

const PRODUCT_SEO_OVERRIDES: Record<
  string,
  Partial<Pick<PageSeoConfig, 'title' | 'description' | 'keywords' | 'aiSummary' | 'ogImage'>>
> = {
  'standard-security': {
    title: 'Standard Security Roll Shutters | Inferno-Roll Shutters',
    description:
      'Everyday security, noise reduction and energy efficiency for homes, storefronts and light commercial spaces. Request a free quote.',
    keywords: `${BASE_KEYWORDS}, standard security shutter, aluminum roll shutter`,
    aiSummary:
      'Standard security shutter product page for everyday protection, noise reduction, and energy efficiency.',
  },
  'hurricane-storm': {
    title: 'Hurricane and Storm Roll Shutters | Inferno-Roll Shutters',
    description:
      'Roll shutters for high winds, heavy rain, hail and flying debris on coastal and storm-prone properties. Request a free quote.',
    keywords: `${BASE_KEYWORDS}, hurricane shutter, storm shutter, impact rated`,
    ogImage: OG_IMAGES.hurricaneStorm,
    aiSummary:
      'Hurricane and storm roll shutters for high winds, heavy rain, hail, and flying debris.',
  },
  'heavy-duty': {
    title: 'Heavy-Duty Security Roll Shutters | Inferno-Roll Shutters',
    description:
      'Reinforced roll shutters against forced entry, vandalism and break-ins for storefronts, warehouses and other high-risk locations.',
    keywords: `${BASE_KEYWORDS}, heavy duty security shutter, anti-burglary shutters`,
    aiSummary:
      'Heavy-duty security roll shutters with reinforced construction for storefronts, warehouses, and other high-risk locations.',
  },
  'fire-resistant': {
    title: 'Wildfire-Resistant Roll Shutters | Inferno-Roll Shutters',
    description:
      'Roll shutters designed to help protect windows and doors from wildfire embers and radiant heat. Passed ASTM fire lab tests. Built by the manufacturer.',
    keywords: `${BASE_KEYWORDS}, wildfire-resistant shutter, wildfire shutter, ASTM tested, ember protection`,
    ogImage: OG_IMAGES.fireResistant,
    aiSummary:
      'Wildfire-resistant roll shutters that passed ASTM radiation and flame tests at an accredited fire lab, built by the manufacturer.',
  },
}

export function getPageSeo(pathname: string): PageSeoConfig {
  if (PAGE_SEO[pathname]) {
    return PAGE_SEO[pathname]
  }

  const productMatch = pathname.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const slug = productMatch[1]
    const product = PRODUCT_OVERVIEW_CARDS.find((item) => item.id === slug)
    if (product) {
      const overrides = PRODUCT_SEO_OVERRIDES[slug] ?? {}
      return {
        title: overrides.title ?? `${product.title} | ${SITE_NAME}`,
        description: overrides.description ?? product.description,
        keywords: overrides.keywords ?? BASE_KEYWORDS,
        ogType: 'product',
        ogImage: overrides.ogImage ?? `${SITE_URL}${product.image}`,
        aiSummary: overrides.aiSummary ?? product.description,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products/overview' },
          { name: product.title, path: `/products/${slug}` },
        ],
      }
    }
  }

  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/)
  if (blogMatch) {
    const article = getBlogArticle(blogMatch[1])
    if (article) {
      const featuredOg =
        article.slug === 'why-windows-and-doors-fail-first-in-a-wildfire'
          ? OG_IMAGES.blogFeatured
          : undefined
      const blogSeo = BLOG_SEO[article.slug]
      return {
        title: blogSeo?.title ?? `${article.title} | ${SITE_NAME}`,
        description: blogSeo?.description ?? article.seoDescription,
        keywords: `${BASE_KEYWORDS}, wildfire blog, ${article.category.toLowerCase()}`,
        ogType: 'article',
        ogImage: featuredOg,
        aiSummary: article.aiSummary,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path: `/blog/${article.slug}` },
        ],
      }
    }
  }

  return {
    title: 'Page Not Found | Inferno-Roll Shutters',
    description:
      'That page is not on the Inferno-Roll Shutters site. Browse Bay Area roll shutters, service areas, and guides, or call (888) 999-8809 for a quote.',
    noindex: true,
    breadcrumbs: [{ name: 'Home', path: '/' }],
  }
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '')
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Self-referencing canonical URL for a route (no query params, consistent trailing slash). */
export function canonicalUrl(pathname: string): string {
  const path = normalizePathname(pathname)
  return path === '/' ? `${SITE_URL}/` : absoluteUrl(path)
}

export const SITEMAP_PATHS = [
  '/',
  '/about',
  '/becomeadealer',
  '/contact',
  '/faq',
  '/blog',
  ...BLOG_ARTICLES.map((article) => `/blog/${article.slug}`),
  '/resources',
  '/el-nino-storm-preparation',
  '/investor-info',
  '/service',
  '/products/overview',
  '/products/details',
  ...PRODUCT_OVERVIEW_CARDS.map((p) => p.detailHref),
  '/privacy',
  '/terms-and-conditions',
  '/quote',
  '/service-areas',
  '/service-areas/richmond-ca',
  '/service-areas/oakland-ca',
  '/service-areas/berkeley-ca',
  '/service-areas/san-francisco-ca',
  '/service-areas/san-jose-ca',
] as const

export const BLOG_ARTICLE_TITLE = BLOG_ARTICLES[0]?.title ?? 'Inferno-Roll Blog'
