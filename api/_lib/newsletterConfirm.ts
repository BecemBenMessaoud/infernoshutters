import { createHmac, timingSafeEqual } from 'node:crypto'
import { Resend } from 'resend'
import { deliverConfirmedNewsletter } from '../submit-form.js'

const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000
const CONFIRM_URL = 'https://www.infernoshutters.com/api/newsletter-confirm'
const REPLY_TO = 'info@infernoshutters.com'
const DEFAULT_FROM = 'Inferno-Roll Shutters <info@infernoshutters.com>'
const EMAIL_PATTERN =
  /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z]{2,})+$/

type TokenPayload = {
  email: string
  exp: number
  purpose: 'newsletter'
}

export type SubscribeResult =
  | { status: 200; body: { ok: true } }
  | { status: 400 | 502; body: { error: string } }

function confirmSecret(): string | null {
  const secret = process.env.NEWSLETTER_CONFIRM_SECRET?.trim()
  return secret || null
}

export function normalizeNewsletterEmail(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }

  const email = value.trim().toLowerCase()
  if (!email || email.length > 254 || email.includes(',') || email.includes(' ') || !EMAIL_PATTERN.test(email)) {
    return null
  }

  return email
}

export function signNewsletterToken(email: string, now = Date.now()): string | null {
  const secret = confirmSecret()
  if (!secret) {
    return null
  }

  const payload: TokenPayload = {
    email,
    exp: now + CONFIRM_TTL_MS,
    purpose: 'newsletter',
  }
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = createHmac('sha256', secret).update(body).digest('base64url')
  return `${body}.${signature}`
}

export function verifyNewsletterToken(token: string, now = Date.now()): string | null {
  const secret = confirmSecret()
  if (!secret) {
    return null
  }

  const separator = token.lastIndexOf('.')
  if (separator <= 0) {
    return null
  }

  const body = token.slice(0, separator)
  const signature = token.slice(separator + 1)
  const expected = createHmac('sha256', secret).update(body).digest('base64url')
  const actualBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) {
    return null
  }

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Partial<TokenPayload>
    if (payload.purpose !== 'newsletter' || payload.exp == null || payload.exp < now) {
      return null
    }
    return normalizeNewsletterEmail(payload.email)
  } catch {
    return null
  }
}

async function sendConfirmationEmail(email: string, token: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('Email service is not configured')
  }

  const confirmUrl = `${CONFIRM_URL}?token=${encodeURIComponent(token)}`
  const from = process.env.NEWSLETTER_FROM_EMAIL?.trim() || DEFAULT_FROM
  const text = [
    'You asked to hear from Inferno-Roll Shutters.',
    '',
    'Confirm your newsletter subscription by opening this link:',
    confirmUrl,
    '',
    'This link expires in 48 hours. If you did not request this, you can ignore this email.',
  ].join('\n')

  const resend = new Resend(apiKey)
  const result = await resend.emails.send({
    from,
    to: email,
    replyTo: REPLY_TO,
    subject: 'Confirm your Inferno-Roll newsletter subscription',
    text,
    html: `<p>You asked to hear from Inferno-Roll Shutters.</p><p><a href="${confirmUrl}">Confirm your newsletter subscription</a></p><p>This link expires in 48 hours. If you did not request this, you can ignore this email.</p>`,
  })

  if (result.error) {
    throw new Error('Confirmation email was not accepted')
  }
}

export async function requestNewsletterConfirmation(
  emailInput: unknown,
  send: (email: string, token: string) => Promise<void> = sendConfirmationEmail,
): Promise<SubscribeResult> {
  const email = normalizeNewsletterEmail(emailInput)
  if (!email) {
    return { status: 400, body: { error: 'Please enter a valid email address.' } }
  }

  const token = signNewsletterToken(email)
  if (!token) {
    return {
      status: 502,
      body: { error: 'We could not send the confirmation email. Please try again.' },
    }
  }

  try {
    await send(email, token)
  } catch {
    return {
      status: 502,
      body: { error: 'We could not send the confirmation email. Please try again.' },
    }
  }

  return { status: 200, body: { ok: true } }
}

export async function confirmNewsletterSubscription(
  token: unknown,
  deliver: (email: string) => Promise<{ ok: boolean }> = deliverConfirmedNewsletter,
): Promise<'confirmed' | 'failed'> {
  if (typeof token !== 'string' || !token.trim()) {
    return 'failed'
  }

  const email = verifyNewsletterToken(token.trim())
  if (!email) {
    return 'failed'
  }

  const result = await deliver(email)
  return result.ok ? 'confirmed' : 'failed'
}
