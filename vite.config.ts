import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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

export default defineConfig({
  plugins: [react(), tailwindcss(), newsletterDevApi()],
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
})
