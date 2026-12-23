import { useEffect } from 'react'
import { hubspotLandingUrl } from '../../data/landingPages'

export function HubSpotLandingRedirect({ path }: { path: string }) {
  useEffect(() => {
    window.location.replace(hubspotLandingUrl(path))
  }, [path])

  return (
    <main className="bg-white py-16 text-center">
      <p className="text-sm text-gray-600">Opening the landing page…</p>
    </main>
  )
}
