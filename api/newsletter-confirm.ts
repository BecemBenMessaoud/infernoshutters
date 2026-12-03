import { confirmNewsletterSubscription } from './_lib/newsletterConfirm.js'

function redirectTarget(outcome: 'confirmed' | 'failed'): string {
  return outcome === 'confirmed' ? '/newsletter/confirmed' : '/newsletter/confirm-failed'
}

export default async function handler(
  req: { method?: string; query?: { token?: string | string[] } },
  res: {
    setHeader: (name: string, value: string) => void
    statusCode?: number
    end: () => void
  },
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    res.statusCode = 405
    res.end()
    return
  }

  const token = req.query?.token
  const tokenValue = Array.isArray(token) ? token[0] : token
  const outcome = await confirmNewsletterSubscription(tokenValue)
  res.statusCode = 302
  res.setHeader('Location', redirectTarget(outcome))
  res.end()
}
