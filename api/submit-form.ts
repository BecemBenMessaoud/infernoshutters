const FORM_ENDPOINTS = {
  quote: 'https://formspree.io/f/mwvgqbbk',
  contact: 'https://formspree.io/f/mrenljww',
  dealer: 'https://formspree.io/f/xwvgqyjj',
  'site-assessment': 'https://formspree.io/f/xdaqdbrk',
  'custom-assessment': 'https://formspree.io/f/maqrbvrq',
  'service-call': 'https://formspree.io/f/mzdnvolv',
  wholesale: 'https://formspree.io/f/mgogzdjp',
  reservation: 'https://formspree.io/f/xwvgqrqe',
} as const

type ProtectedFormType = keyof typeof FORM_ENDPOINTS

const NEWSLETTER_FORMSPREE_URL = 'https://formspree.io/f/xzdnvonv'

type CrmFormName = ProtectedFormType | 'newsletter'

function isProtectedFormType(value: unknown): value is ProtectedFormType {
  return typeof value === 'string' && value in FORM_ENDPOINTS
}

type SiteVerifyResponse = {
  success: boolean
  'error-codes'?: string[]
}

type SubmitFormBody = {
  form?: unknown
  payload?: unknown
  recaptchaToken?: unknown
}

type HubSpotSyncResult =
  | { ok: true; skipped?: boolean; degraded?: boolean }
  | { ok: false; error: string }

const CUSTOM_CONTACT_PROPERTIES = new Set([
  'lead_source_self_reported',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'landing_url',
])

function hubspotToken(): string | undefined {
  return process.env.HUBSPOT_PRIVATE_APP_TOKEN?.trim()
}

async function hubspotApi(path: string, init: RequestInit): Promise<Response | null> {
  const token = hubspotToken()
  if (!token) {
    return null
  }

  return fetch(`https://api.hubapi.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  })
}

function splitName(fullName?: string): { firstname?: string; lastname?: string } {
  if (!fullName?.trim()) {
    return {}
  }

  const parts = fullName.trim().split(/\s+/)
  if (parts.length === 1) {
    return { firstname: parts[0] }
  }

  return { firstname: parts[0], lastname: parts.slice(1).join(' ') }
}

function buildContactProperties(payload: Record<string, string>): Record<string, string> {
  const { firstname, lastname } = splitName(payload.name)
  const properties: Record<string, string> = {}

  const email = payload.email?.trim().toLowerCase()
  if (email) {
    properties.email = email
  }
  if (firstname) {
    properties.firstname = firstname
  }
  if (lastname) {
    properties.lastname = lastname
  }
  if (payload.phone?.trim()) {
    properties.phone = payload.phone.trim()
  }
  if (payload.company?.trim()) {
    properties.company = payload.company.trim()
  }

  const zip = payload.zip?.trim() || payload.zipCode?.trim()
  if (zip) {
    properties.zip = zip
  }
  if (payload.city?.trim()) {
    properties.city = payload.city.trim()
  }
  if (payload.state?.trim()) {
    properties.state = payload.state.trim()
  }
  if (payload.country?.trim()) {
    properties.country = payload.country.trim()
  }

  assignProperty(properties, 'lead_source_self_reported', payload.referralSource)
  assignProperty(properties, 'utm_source', payload.utm_source)
  assignProperty(properties, 'utm_medium', payload.utm_medium)
  assignProperty(properties, 'utm_campaign', payload.utm_campaign)
  assignProperty(properties, 'utm_content', payload.utm_content)
  assignProperty(properties, 'utm_term', payload.utm_term)
  assignProperty(properties, 'fbclid', payload.fbclid)
  assignProperty(properties, 'gclid', payload.gclid)
  assignProperty(properties, 'landing_url', payload.landing_url)

  return properties
}

function assignProperty(properties: Record<string, string>, key: string, value: string | undefined) {
  const trimmed = value?.trim()
  if (trimmed) {
    properties[key] = trimmed
  }
}

function hasCustomContactProperties(properties: Record<string, string>): boolean {
  return Object.keys(properties).some((key) => CUSTOM_CONTACT_PROPERTIES.has(key))
}

function withoutCustomContactProperties(properties: Record<string, string>): Record<string, string> {
  const standard: Record<string, string> = {}
  for (const [key, value] of Object.entries(properties)) {
    if (!CUSTOM_CONTACT_PROPERTIES.has(key) && value.trim()) {
      standard[key] = value
    }
  }
  return standard
}

function formatNoteBody(form: CrmFormName, payload: Record<string, string>): string {
  const lines = [
    `Inferno Shutters website — ${form} form submission`,
    `Submitted: ${new Date().toISOString()}`,
    '',
  ]

  for (const [key, value] of Object.entries(payload)) {
    if (value.trim()) {
      lines.push(`${key}: ${value}`)
    }
  }

  return lines.join('\n')
}

async function findContactIdByEmail(email: string): Promise<string | null> {
  const response = await hubspotApi('/crm/v3/objects/contacts/search', {
    method: 'POST',
    body: JSON.stringify({
      filterGroups: [
        {
          filters: [{ propertyName: 'email', operator: 'EQ', value: email }],
        },
      ],
      properties: ['email'],
      limit: 1,
    }),
  })

  if (!response?.ok) {
    return null
  }

  const data = (await response.json()) as { results?: Array<{ id: string }> }
  return data.results?.[0]?.id ?? null
}

async function findContactIdByPhone(phone: string): Promise<string | null> {
  const response = await hubspotApi('/crm/v3/objects/contacts/search', {
    method: 'POST',
    body: JSON.stringify({
      filterGroups: [
        {
          filters: [{ propertyName: 'phone', operator: 'EQ', value: phone }],
        },
      ],
      properties: ['phone'],
      limit: 1,
    }),
  })

  if (!response?.ok) {
    return null
  }

  const data = (await response.json()) as { results?: Array<{ id: string }> }
  return data.results?.[0]?.id ?? null
}

async function responseErrorText(response: Response): Promise<string> {
  try {
    return (await response.text()).slice(0, 1500)
  } catch {
    return ''
  }
}

async function saveHubSpotContact(
  existingId: string | null,
  properties: Record<string, string>,
): Promise<Response | null> {
  if (existingId) {
    return hubspotApi(`/crm/v3/objects/contacts/${existingId}`, {
      method: 'PATCH',
      body: JSON.stringify({ properties }),
    })
  }

  return hubspotApi('/crm/v3/objects/contacts', {
    method: 'POST',
    body: JSON.stringify({ properties }),
  })
}

async function upsertHubSpotContact(properties: Record<string, string>): Promise<string | null> {
  const email = properties.email?.trim()
  const phone = properties.phone?.trim()
  if (!email && !phone) {
    return null
  }

  let existingId: string | null = null
  if (email) {
    existingId = await findContactIdByEmail(email)
  } else if (phone) {
    existingId = await findContactIdByPhone(phone)
  }

  let response = await saveHubSpotContact(existingId, properties)
  if (!response) {
    return null
  }

  if (!response.ok && response.status === 400 && hasCustomContactProperties(properties)) {
    const detail = await responseErrorText(response)
    console.error(
      'HubSpot rejected custom contact properties; retrying with standard properties only',
      response.status,
      detail,
    )
    response = await saveHubSpotContact(existingId, withoutCustomContactProperties(properties))
    if (!response) {
      return null
    }
  }

  if (!response.ok) {
    console.error('HubSpot contact upsert failed', response.status, await responseErrorText(response))
    return null
  }

  if (existingId) {
    return existingId
  }

  const created = (await response.json()) as { id?: string }
  return created.id ?? null
}

async function attachHubSpotNote(contactId: string, body: string): Promise<boolean> {
  const response = await hubspotApi('/crm/v3/objects/notes', {
    method: 'POST',
    body: JSON.stringify({
      properties: {
        hs_timestamp: Date.now().toString(),
        hs_note_body: body,
      },
      associations: [
        {
          to: { id: contactId },
          types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }],
        },
      ],
    }),
  })

  return response?.ok === true
}

async function syncLeadToHubSpot(
  form: CrmFormName,
  payload: Record<string, string>,
): Promise<HubSpotSyncResult> {
  if (!hubspotToken()) {
    return { ok: true, skipped: true }
  }

  const email = payload.email?.trim().toLowerCase() ?? ''

  try {
    const phone = payload.phone?.trim() ?? ''
    if (!email && !phone) {
      console.error(`HubSpot sync skipped for ${form}: no email or phone after Formspree delivery`)
      return { ok: true, degraded: true }
    }

    const contactId = await upsertHubSpotContact(buildContactProperties(payload))
    if (!contactId) {
      if (!email) {
        console.error(`HubSpot phone-only sync failed for ${form}; Formspree delivery was kept`)
        return { ok: true, degraded: true }
      }
      return { ok: false, error: 'Unable to create or update contact in HubSpot' }
    }

    const noteOk = await attachHubSpotNote(contactId, formatNoteBody(form, payload))
    if (!noteOk) {
      if (!email) {
        console.error(`HubSpot note failed for phone-only ${form} contact ${contactId}`)
        return { ok: true, degraded: true }
      }
      return {
        ok: false,
        error: 'Contact saved but submission details could not be attached in HubSpot',
      }
    }

    return { ok: true }
  } catch (error) {
    console.error(`HubSpot sync error for ${form}`, error)
    if (!email) {
      return { ok: true, degraded: true }
    }
    return { ok: false, error: 'Unable to sync submission to HubSpot' }
  }
}

/** Formspree and HubSpot run only after the newsletter confirmation link is clicked. */
export async function deliverConfirmedNewsletter(
  email: string,
): Promise<{ ok: true; hubspot: 'skipped' | 'synced' } | { ok: false; error: string }> {
  const payload = { email }

  const formspreeResponse = await fetch(NEWSLETTER_FORMSPREE_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!formspreeResponse.ok) {
    return { ok: false, error: 'Unable to deliver your subscription. Please try again.' }
  }

  const hubspotResult = await syncLeadToHubSpot('newsletter', payload)
  if (!hubspotResult.ok) {
    return {
      ok: false,
      error: hubspotResult.error ?? 'Your subscription was received but CRM sync failed.',
    }
  }

  return { ok: true, hubspot: hubspotResult.skipped ? 'skipped' : 'synced' }
}

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY
  if (!secret) {
    return false
  }

  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret,
      response: token,
    }),
  })

  if (!response.ok) {
    return false
  }

  const data = (await response.json()) as SiteVerifyResponse
  return data.success === true
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  return Object.values(value).every((entry) => typeof entry === 'string')
}

export default async function handler(
  req: { method?: string; body?: SubmitFormBody },
  res: {
    setHeader: (name: string, value: string) => void
    status: (code: number) => { json: (body: unknown) => unknown }
  },
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { form, payload, recaptchaToken } = req.body ?? {}

  if (!isProtectedFormType(form)) {
    return res.status(400).json({ error: 'Invalid form type' })
  }

  if (!isStringRecord(payload)) {
    return res.status(400).json({ error: 'Invalid form payload' })
  }

  if (typeof recaptchaToken !== 'string' || !recaptchaToken.trim()) {
    return res.status(400).json({ error: 'Missing reCAPTCHA token' })
  }

  if (!process.env.RECAPTCHA_SECRET_KEY) {
    return res.status(503).json({ error: 'reCAPTCHA is not configured on the server' })
  }

  const isHuman = await verifyRecaptcha(recaptchaToken.trim())
  if (!isHuman) {
    return res.status(400).json({ error: 'reCAPTCHA verification failed. Please try again.' })
  }

  const formspreeResponse = await fetch(FORM_ENDPOINTS[form], {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!formspreeResponse.ok) {
    return res.status(502).json({ error: 'Unable to deliver your submission. Please try again.' })
  }

  const hubspotResult = await syncLeadToHubSpot(form, payload)
  if (!hubspotResult.ok) {
    return res.status(502).json({
      error:
        hubspotResult.error ??
        'Your message was received but CRM sync failed. Please call (888) 999-8809.',
    })
  }

  return res.status(200).json({
    ok: true,
    hubspot: hubspotResult.skipped ? 'skipped' : hubspotResult.degraded ? 'degraded' : 'synced',
  })
}
