import { getBlogArticle } from '../../data/blog'
import { EL_NINO_FAQ } from '../../data/el-nino'
import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  CONTACT_FAQ_ITEMS,
  EMAIL,
  LEGAL_ENTITY_NAME,
  PHONE,
  SOCIAL_LINKS,
} from '../../data/site'
import { CURTAIN_SERIES_ARTICLES } from '../../data/curtain-series'
import { PRODUCT_DETAIL_CONTENT } from '../../data/product-details'
import { PRODUCT_OVERVIEW_CARDS, PRODUCT_IMAGES, type ProductDetailSlug } from '../../data/products'
import {
  COMPANY,
  DEFAULT_OG_IMAGE,
  LOGO_URL,
  OG_IMAGES,
  SITE_NAME,
  SITE_NAME_SHORT,
  SITE_URL,
  absoluteUrl,
  canonicalUrl,
  type PageSeoConfig,
} from '../../data/seo'

type JsonLd = Record<string, unknown>

function breadcrumbList(breadcrumbs: PageSeoConfig['breadcrumbs']): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  }
}

function webPage(pathname: string, seo: PageSeoConfig): JsonLd {
  const pageUrl = canonicalUrl(pathname)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#localbusiness` },
    inLanguage: 'en-US',
    ...(seo.aiSummary ? { abstract: seo.aiSummary } : {}),
  }
}

const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`

const BAY_AREA_COUNTIES = [
  'Sonoma County, California',
  'Napa County, California',
  'Solano County, California',
  'Marin County, California',
  'San Francisco City and County, California',
  'San Mateo County, California',
  'Contra Costa County, California',
  'Alameda County, California',
  'Santa Clara County, California',
] as const

const BAY_AREA_CITIES = ['Richmond', 'Oakland', 'Berkeley', 'San Francisco', 'San Jose'] as const

function postalAddress(): JsonLd {
  return {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_ADDRESS.streetAddress,
    addressLocality: BUSINESS_ADDRESS.addressLocality,
    addressRegion: BUSINESS_ADDRESS.addressRegion,
    postalCode: BUSINESS_ADDRESS.postalCode,
    addressCountry: BUSINESS_ADDRESS.addressCountry,
  }
}

function bayAreaServed(): JsonLd[] {
  return [
    ...BAY_AREA_COUNTIES.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    ...BAY_AREA_CITIES.map((name) => ({
      '@type': 'City',
      name,
      containedInPlace: {
        '@type': 'State',
        name: 'California',
      },
    })),
  ]
}

export function localBusinessSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Manufacturer'],
    '@id': LOCAL_BUSINESS_ID,
    name: SITE_NAME,
    legalName: LEGAL_ENTITY_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description: COMPANY.description,
    telephone: PHONE,
    email: EMAIL,
    address: postalAddress(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_GEO.latitude,
      longitude: BUSINESS_GEO.longitude,
    },
    areaServed: bayAreaServed(),
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  }
}

export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: canonicalUrl('/'),
    name: SITE_NAME_SHORT,
    alternateName: 'Inferno Shutters',
    description: COMPANY.description,
    publisher: { '@id': LOCAL_BUSINESS_ID },
    inLanguage: 'en-US',
  }
}

export function faqPageSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONTACT_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function elNinoFaqSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EL_NINO_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function servicePageSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/service#service`,
    name: 'Roll Shutter Installation, Repair & Maintenance',
    description:
      'Professional roll shutter installation, repair, and maintenance services by Inferno-Roll certified technicians for residential and commercial properties.',
    provider: { '@id': LOCAL_BUSINESS_ID },
    areaServed: bayAreaServed(),
    url: absoluteUrl('/service'),
  }
}

export function productSchema(slug: ProductDetailSlug): JsonLd | null {
  const product = PRODUCT_OVERVIEW_CARDS.find((item) => item.id === slug)
  const content = PRODUCT_DETAIL_CONTENT[slug]
  if (!product || !content) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${absoluteUrl(`/products/${slug}`)}#product`,
    name: product.title,
    description: content.description,
    image: absoluteUrl(PRODUCT_IMAGES[slug]),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    manufacturer: { '@id': LOCAL_BUSINESS_ID },
    url: absoluteUrl(`/products/${slug}`),
    category: 'Roll Shutters',
    offers: {
      '@type': 'Offer',
      url: absoluteUrl('/quote'),
      availability: 'https://schema.org/InStock',
      seller: { '@id': LOCAL_BUSINESS_ID },
    },
  }
}

function slatId(model: string): string {
  return model.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function slatProductSchemas(): JsonLd[] {
  return CURTAIN_SERIES_ARTICLES.map((model) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${absoluteUrl('/products/details')}#${slatId(model.model)}`,
    name: `${SITE_NAME} ${model.model}`,
    description: model.subtitle,
    ...(model.sheetImage ? { image: absoluteUrl(model.sheetImage) } : {}),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    manufacturer: { '@id': LOCAL_BUSINESS_ID },
    url: absoluteUrl('/products/details'),
    category: 'Roll shutter slat',
  }))
}

export function productListSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Inferno-Roll Shutter Products',
    description:
      'Catalog of wildfire-resistant, hurricane and storm, standard security, and heavy-duty roll shutters.',
    numberOfItems: PRODUCT_OVERVIEW_CARDS.length,
    itemListElement: PRODUCT_OVERVIEW_CARDS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.title,
      url: absoluteUrl(product.detailHref),
    })),
  }
}

export function slatSeriesListSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Inferno-Roll Slat Model Specifications',
    description:
      'Technical specification sheets for Inferno-Roll slat models including aluminum I-series profiles and SAS RC3 SS stainless steel.',
    numberOfItems: CURTAIN_SERIES_ARTICLES.length,
    itemListElement: CURTAIN_SERIES_ARTICLES.map((model, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: model.model,
      description: model.subtitle,
      ...(model.sheetImage ? { image: absoluteUrl(model.sheetImage) } : {}),
    })),
  }
}

function blogArticleSchema(pathname: string, seo: PageSeoConfig): JsonLd | null {
  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/)
  if (!blogMatch) return null

  const article = getBlogArticle(blogMatch[1])
  if (!article) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: seo.description,
    author: {
      '@type': 'Organization',
      '@id': LOCAL_BUSINESS_ID,
      name: SITE_NAME,
      url: absoluteUrl('/about'),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
      },
    },
    mainEntityOfPage: canonicalUrl(pathname),
    url: canonicalUrl(pathname),
    image: article.featured ? OG_IMAGES.blogFeatured : DEFAULT_OG_IMAGE,
    inLanguage: 'en-US',
    datePublished: article.publishedDate,
    dateModified: article.modifiedDate,
    ...(seo.aiSummary ? { abstract: seo.aiSummary } : {}),
  }
}

function faqEntities(items: ReadonlyArray<{ question: string; answer: string }>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildStructuredData(pathname: string, seo: PageSeoConfig): JsonLd[] {
  const schemas: JsonLd[] = [
    localBusinessSchema(),
    websiteSchema(),
    webPage(pathname, seo),
    breadcrumbList(seo.breadcrumbs),
  ]

  if (pathname === '/faq') {
    schemas.push(faqPageSchema())
  }

  if (pathname === '/el-nino-storm-preparation') {
    schemas.push(elNinoFaqSchema())
  }

  if (pathname === '/service') {
    schemas.push(servicePageSchema())
  }

  const blogArticleLd = blogArticleSchema(pathname, seo)
  if (blogArticleLd) {
    schemas.push(blogArticleLd)
    const blogMatch = pathname.match(/^\/blog\/([^/]+)$/)
    const article = blogMatch ? getBlogArticle(blogMatch[1]) : undefined
    if (article?.faq?.length) {
      schemas.push(faqEntities(article.faq))
    }
  }

  if (pathname === '/products/overview') {
    schemas.push(productListSchema())
    for (const product of PRODUCT_OVERVIEW_CARDS) {
      const productLd = productSchema(product.id)
      if (productLd) schemas.push(productLd)
    }
  }

  if (pathname === '/products/details') {
    schemas.push(slatSeriesListSchema(), ...slatProductSchemas())
  }

  const productMatch = pathname.match(/^\/products\/([^/]+)$/)
  if (
    productMatch &&
    productMatch[1] !== 'overview' &&
    productMatch[1] !== 'details' &&
    productMatch[1] in PRODUCT_DETAIL_CONTENT
  ) {
    const productLd = productSchema(productMatch[1] as ProductDetailSlug)
    if (productLd) schemas.push(productLd)
  }

  return schemas
}
