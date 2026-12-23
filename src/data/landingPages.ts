export const HUBSPOT_CONTENT_ORIGIN = 'https://www.content.infernoshutters.com'

export const CITY_LANDING_PAGES = [
  { name: 'San Francisco', path: '/roll-shutters-san-francisco-ca' },
  { name: 'Los Angeles', path: '/roll-shutters-los-angeles-ca' },
  { name: 'Richmond', path: '/roll-shutters-richmond-ca' },
  { name: 'Oakland', path: '/roll-shutters-oakland-ca' },
  { name: 'Berkeley', path: '/roll-shutters-berkeley-ca' },
  { name: 'San Jose', path: '/roll-shutters-san-jose-ca' },
  { name: 'Pacific Palisades', path: '/roll-shutters-pacific-palisades-ca' },
  { name: 'Malibu', path: '/roll-shutters-malibu-ca' },
  { name: 'Sacramento', path: '/roll-shutters-sacramento-ca' },
  { name: 'Lake Tahoe', path: '/roll-shutters-lake-tahoe' },
] as const

export const STAINLESS_LANDING_PAGE = {
  name: 'Stainless Steel Roll Shutters',
  path: '/stainless-steel-roll-shutters',
} as const

export const HUBSPOT_LANDING_PATHS = [
  ...CITY_LANDING_PAGES.map((city) => city.path),
  STAINLESS_LANDING_PAGE.path,
] as const

export function hubspotLandingUrl(path: string): string {
  return `${HUBSPOT_CONTENT_ORIGIN}${path}`
}
