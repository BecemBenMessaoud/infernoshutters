import { requestNewsletterConfirmation } from './_lib/newsletterConfirm.js'

type SubscribeBody = {
  email?: unknown
}

export default async function handler(
  req: { method?: string; body?: SubscribeBody },
  res: {
    setHeader: (name: string, value: string) => void
    status: (code: number) => { json: (body: unknown) => unknown }
  },
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const result = await requestNewsletterConfirmation(req.body?.email)
  return res.status(result.status).json(result.body)
}
