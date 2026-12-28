import { useLocation } from 'react-router-dom'
import { captureAttribution } from '../../lib/attribution'

/**
 * Reads campaign parameters on each client navigation.
 * The write happens during render so a quote form mounted in the same pass
 * can already read the stored landing URL and UTM values.
 */
export function AttributionCapture() {
  const location = useLocation()

  if (typeof window !== 'undefined') {
    captureAttribution({
      origin: window.location.origin,
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
    })
  }

  return null
}
