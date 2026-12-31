/**
 * Optional Meta Pixel. Set NEXT_PUBLIC_META_PIXEL_ID in the host environment.
 * Vite inlines process.env.NEXT_PUBLIC_META_PIXEL_ID at build time. When it is
 * unset, every function below returns without touching window or the network.
 */
declare const process: { env: { NEXT_PUBLIC_META_PIXEL_ID?: string } }

type FbqStub = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue: unknown[]
  loaded: boolean
  version: string
  push: FbqStub
}

declare global {
  interface Window {
    fbq?: FbqStub
    _fbq?: FbqStub
  }
}

let initializedId = ''
let lastPagePath = ''
let warnedInvalidId = false

function readRawPixelId(): string {
  try {
    const value = process.env.NEXT_PUBLIC_META_PIXEL_ID
    return typeof value === 'string' ? value.trim() : ''
  } catch {
    return ''
  }
}

export function metaPixelId(): string {
  const raw = readRawPixelId()
  if (!raw) {
    return ''
  }
  if (/^\d{5,20}$/.test(raw)) {
    return raw
  }
  if (!warnedInvalidId && typeof console !== 'undefined') {
    warnedInvalidId = true
    console.warn(
      'NEXT_PUBLIC_META_PIXEL_ID is set but is not a numeric Meta Pixel id. The pixel was not loaded.',
    )
  }
  return ''
}

function canUsePixel(): boolean {
  return typeof window !== 'undefined' && !navigator.webdriver && metaPixelId() !== ''
}

function installFbqStub() {
  if (typeof window.fbq === 'function') {
    return
  }

  const queue: unknown[] = []
  const fbq = function pixelQueue() {
    // fbevents.js only drains queued Arguments objects, same constraint as gtag.
    // eslint-disable-next-line prefer-rest-params
    const queued = arguments
    const current = window.fbq
    if (current && typeof current.callMethod === 'function') {
      current.callMethod(...(queued as unknown as unknown[]))
    } else {
      queue.push(queued)
    }
  } as FbqStub

  fbq.queue = queue
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.push = fbq
  window.fbq = fbq
  if (!window._fbq) {
    window._fbq = fbq
  }
}

function ensureMetaPixel() {
  const pixelId = metaPixelId()
  if (!pixelId || typeof window === 'undefined') {
    return
  }

  installFbqStub()
  if (initializedId !== pixelId) {
    window.fbq?.('init', pixelId)
    initializedId = pixelId
  }

  if (document.querySelector('script[data-meta-pixel="true"]')) {
    return
  }

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  script.dataset.metaPixel = 'true'
  document.head.appendChild(script)
}

function track(event: 'PageView' | 'Lead' | 'Contact') {
  if (!canUsePixel()) {
    return
  }
  ensureMetaPixel()
  window.fbq?.('track', event)
}

export function trackMetaPageView(pathname: string, search = '') {
  if (!canUsePixel()) {
    return
  }
  const pagePath = `${pathname}${search}`
  if (lastPagePath === pagePath) {
    return
  }
  lastPagePath = pagePath
  track('PageView')
}

export function trackMetaLead() {
  track('Lead')
}

export function trackMetaContact() {
  track('Contact')
}
