const STORAGE_KEY = 'inferno.attribution'
const MAX_FIELD_LENGTH = 2000

export const ATTRIBUTION_QUERY_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
] as const

export const ATTRIBUTION_FIELD_NAMES = [...ATTRIBUTION_QUERY_KEYS, 'landing_url'] as const

export type AttributionField = (typeof ATTRIBUTION_FIELD_NAMES)[number]
export type Attribution = Partial<Record<AttributionField, string>>

type BrowserLocation = {
  origin: string
  pathname: string
  search: string
  hash: string
}

function cleanField(value: string | null | undefined): string {
  return (value ?? '').trim().slice(0, MAX_FIELD_LENGTH)
}

function readAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {}
    }
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {}
    }
    const record = parsed as Record<string, unknown>
    const stored: Attribution = {}
    for (const key of ATTRIBUTION_FIELD_NAMES) {
      const value = record[key]
      if (typeof value === 'string' && value.trim()) {
        stored[key] = cleanField(value)
      }
    }
    return stored
  } catch {
    return {}
  }
}

function writeAttribution(value: Attribution) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // Private browsing and disabled storage should not break the page.
  }
}

function mergeAttribution(existing: Attribution, incoming: Attribution, landingUrl: string): Attribution {
  const hasNewCampaignValue = ATTRIBUTION_QUERY_KEYS.some(
    (key) => incoming[key] && incoming[key] !== existing[key],
  )

  if (hasNewCampaignValue) {
    return {
      ...existing,
      ...incoming,
      landing_url: landingUrl,
    }
  }

  if (!existing.landing_url && landingUrl) {
    return { ...existing, landing_url: landingUrl }
  }

  return existing
}

/**
 * Saves the landing URL and campaign ids for this tab.
 * The first visit wins until a later URL brings a new UTM or click id.
 */
export function captureAttribution(current?: BrowserLocation): void {
  if (typeof window === 'undefined' || typeof sessionStorage === 'undefined' || navigator.webdriver) {
    return
  }

  const origin = current?.origin || window.location.origin
  const pathname = current?.pathname ?? window.location.pathname
  const search = current?.search ?? window.location.search
  const hash = current?.hash ?? window.location.hash
  if (!origin) {
    return
  }

  const params = new URLSearchParams(search)
  const incoming: Attribution = {}
  for (const key of ATTRIBUTION_QUERY_KEYS) {
    const value = cleanField(params.get(key))
    if (value) {
      incoming[key] = value
    }
  }

  const landingUrl = cleanField(`${origin}${pathname}${search}${hash}`)
  const existing = readAttribution()
  const next = mergeAttribution(existing, incoming, landingUrl)
  const unchanged = ATTRIBUTION_FIELD_NAMES.every((key) => (existing[key] ?? '') === (next[key] ?? ''))
  if (unchanged) {
    return
  }
  writeAttribution(next)
}

/** Non-empty attribution fields to send with a quote request. */
export function attributionFormFields(): Record<string, string> {
  if (typeof window === 'undefined' || typeof sessionStorage === 'undefined') {
    return {}
  }

  const stored = readAttribution()
  const fields: Record<string, string> = {}
  for (const key of ATTRIBUTION_FIELD_NAMES) {
    const value = stored[key]
    if (value) {
      fields[key] = value
    }
  }
  return fields
}
