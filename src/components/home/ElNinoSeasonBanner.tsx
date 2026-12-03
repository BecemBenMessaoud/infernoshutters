import { Link } from 'react-router-dom'
import { isElNinoSeason } from '../../lib/elNinoSeason'

export function ElNinoSeasonBanner() {
  if (!isElNinoSeason()) {
    return null
  }

  return (
    <section className="bg-navy-900">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-3 text-center sm:px-6">
        <p className="text-sm font-semibold text-white sm:text-base">
          Coastal California? Get ready for this winter’s El Niño
        </p>
        <Link
          to="/el-nino-storm-preparation"
          className="text-sm font-semibold text-inferno-500 underline hover:text-inferno-400"
        >
          Read the guide
        </Link>
      </div>
    </section>
  )
}
