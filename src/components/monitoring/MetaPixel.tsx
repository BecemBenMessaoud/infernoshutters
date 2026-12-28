import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackMetaPageView } from '../../lib/metaPixel'

/**
 * Loads the Meta Pixel only when NEXT_PUBLIC_META_PIXEL_ID is set.
 * Sends a PageView for each React Router location.
 */
export function MetaPixel() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    trackMetaPageView(pathname, search)
  }, [pathname, search])

  return null
}
