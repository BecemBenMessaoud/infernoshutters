import { Map } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CITY_LANDING_PAGES } from '../data/landingPages'
import { ABOUT_ACCREDITATIONS } from '../data/site'

export function AboutPage() {
  return (
    <main>
      <section className="bg-navy-900 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
            <div>
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                About Inferno-Roll Shutters
              </h1>
              <div className="mt-4 h-[3px] w-12 bg-inferno-500" aria-hidden />
            </div>
            <p className="text-base leading-relaxed text-white sm:text-lg">
              Inferno provides premium protection for homes and businesses through the design and
              installation of advanced roll shutter systems for residential and commercial
              properties.
            </p>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-gray-300 sm:text-base md:hidden">
            Proudly made in the United States, our patent-pending products set a new standard in
            America, shaped by research and development, precision engineering, and a strong
            commitment to quality. Thoughtfully designed to safeguard your property and the people
            who matter most, our shutters offer protection against wildfire, severe weather,
            snowstorms, and security threats. Through strict production standards and partnerships
            with certified suppliers, we ensure dependable quality from material selection to final
            assembly. From the first consultation to final installation, our process is centered on
            clarity, precision, and professional support. Inferno delivers customizable, long-lasting
            shutter systems created to meet diverse project needs with confidence, comfort, and peace
            of mind.
          </p>
          <div className="mt-8 hidden gap-10 text-sm leading-relaxed text-gray-300 sm:text-base md:grid md:grid-cols-2">
            <p>
              Proudly made in the United States, our patent-pending products set a new standard in
              America, shaped by research and development, precision engineering, and a strong
              commitment to quality. Thoughtfully designed to safeguard your property and the people
              who matter most, our shutters offer protection against wildfire, severe weather,
              snowstorms, and security threats. Through strict production
            </p>
            <p>
              standards and partnerships with certified suppliers, we ensure dependable quality from
              material selection to final assembly. From the first consultation to final
              installation, our process is centered on clarity, precision, and professional support.
              Inferno delivers customizable, long-lasting shutter systems created to meet diverse
              project needs with confidence, comfort, and peace of mind.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-navy-900 sm:text-3xl">
            Accreditations &amp; Certifications
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {ABOUT_ACCREDITATIONS.map((item) => (
              <span
                key={item.label}
                className="inline-flex min-h-12 min-w-[7.5rem] items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-navy-900 shadow-[0_6px_18px_rgba(0,26,61,0.08)] sm:min-w-[8.5rem] sm:text-base"
              >
                {item.label === 'intertek' ? 'Intertek' : item.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-14 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[1.5rem] bg-[#f3f0ea] px-6 py-8 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-10">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">Warranty Overview</h2>
              <div className="mt-3 h-[3px] w-12 bg-inferno-500" aria-hidden />
              <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                Inferno-Roll shutter systems are backed by warranty coverage designed to protect
                your investment. Coverage details vary by product line and installation package,
                with support available across our expanding U.S. service footprint.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-2 shadow-[0_8px_24px_rgba(0,26,61,0.06)] sm:p-3">
              <img
                src="/images/statesFinal.png"
                alt="Map showing Inferno-Roll roll shutter service coverage across the United States"
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-full max-h-[17rem] object-contain sm:max-h-[22rem] lg:max-h-[24rem]"
              />
              <div className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-gray-600">
                <Map className="h-4 w-4" />
                <span>US Coverage Map</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-center lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">Service Areas</h2>
          <div className="mx-auto mt-3 h-[3px] w-12 bg-inferno-500" aria-hidden />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Inferno-Roll Shutters is based at 230 Macdonald Ave, Richmond, CA 94801 and serves the
            nine-county San Francisco Bay Area: Sonoma, Napa, Solano, Marin, San Francisco, San Mateo,
            Contra Costa, Alameda, and Santa Clara. Local coverage includes Richmond, Oakland,
            Berkeley, San Francisco, and San Jose.
          </p>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
            {CITY_LANDING_PAGES.map((city) => (
              <li key={city.path}>
                <Link
                  to={city.path}
                  className="inline-flex min-h-11 items-center rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-inferno-500 hover:text-inferno-400"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/quote"
            className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </main>
  )
}
