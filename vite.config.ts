import { existsSync, readFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const NEWSLETTER_DEV_ENV_KEYS = [
  'NEWSLETTER_CONFIRM_SECRET',
  'RESEND_API_KEY',
  'NEWSLETTER_FROM_EMAIL',
] as const

/** Reads .env.local for the dev server only. Does not override variables already set in the shell. */
export function applyNewsletterLocalEnv(fileContents: string, env: NodeJS.ProcessEnv): void {
  const parsed = parseEnvFile(fileContents)
  for (const key of NEWSLETTER_DEV_ENV_KEYS) {
    if (env[key]?.trim()) {
      continue
    }
    const value = parsed[key]?.trim()
    if (value) {
      env[key] = value
    }
  }
}

function parseEnvFile(contents: string): Record<string, string> {
  const parsed: Record<string, string> = {}
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      continue
    }
    const separator = trimmed.indexOf('=')
    if (separator <= 0) {
      continue
    }
    const key = trimmed.slice(0, separator).trim()
    let value = trimmed.slice(separator + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1)
    }
    parsed[key] = value
  }
  return parsed
}

function loadNewsletterLocalEnv(root: string): void {
  const filePath = resolve(root, '.env.local')
  if (!existsSync(filePath)) {
    return
  }
  applyNewsletterLocalEnv(readFileSync(filePath, 'utf8'), process.env)
}

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

async function newsletterApi(server: ViteDevServer) {
  return server.ssrLoadModule('/api/_lib/newsletterConfirm.ts') as Promise<{
    requestNewsletterConfirmation: (email: unknown) => Promise<{ status: number; body: unknown }>
    confirmNewsletterSubscription: (token: unknown) => Promise<'confirmed' | 'failed'>
  }>
}

function newsletterDevApi(): Plugin {
  return {
    name: 'newsletter-dev-api',
    configureServer(server) {
      loadNewsletterLocalEnv(server.config.root)
      server.middlewares.use(async (req, res, next) => {
        const request = req as IncomingMessage
        const response = res as ServerResponse
        const url = new URL(request.url ?? '/', 'http://localhost')
        const isSubscribe = request.method === 'POST' && url.pathname === '/api/newsletter-subscribe'
        const isConfirm = request.method === 'GET' && url.pathname === '/api/newsletter-confirm'
        if (!isSubscribe && !isConfirm) {
          next()
          return
        }

        const api = await newsletterApi(server)
        if (isSubscribe) {
          const raw = await readRequestBody(request)
          let email: unknown
          try {
            email = JSON.parse(raw).email
          } catch {
            email = undefined
          }
          const result = await api.requestNewsletterConfirmation(email)
          response.statusCode = result.status
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify(result.body))
          return
        }

        const outcome = await api.confirmNewsletterSubscription(url.searchParams.get('token'))
        response.statusCode = 302
        response.setHeader(
          'Location',
          outcome === 'confirmed' ? '/newsletter/confirmed' : '/newsletter/confirm-failed',
        )
        response.end()
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '')
  const metaPixelId = (
    process.env.NEXT_PUBLIC_META_PIXEL_ID ??
    fileEnv.NEXT_PUBLIC_META_PIXEL_ID ??
    ''
  ).trim()

  return {
    plugins: [react(), tailwindcss(), newsletterDevApi()],
    // Inline the public pixel id so client code can read process.env.NEXT_PUBLIC_META_PIXEL_ID.
    // An empty string is inlined when the variable is unset, which keeps the pixel off.
    define: {
      'process.env.NEXT_PUBLIC_META_PIXEL_ID': JSON.stringify(metaPixelId),
    },
    build: {
      emptyOutDir: false,
      cssCodeSplit: true,
      modulePreload: {
        polyfill: true,
      },
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            helmet: ['react-helmet-async'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  }
})
