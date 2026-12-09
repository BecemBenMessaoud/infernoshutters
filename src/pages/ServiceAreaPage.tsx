import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BusinessNap } from '../components/layout/BusinessNap'
import {
  MANUFACTURER_POINTS,
  PROJECT_STEPS,
  SERVICE_AREA_CITIES,
  SHUTTER_SYSTEM_LINKS,
  getServiceAreaPage,
  type RichPart,
  type ServiceAreaPageContent,
} from '../data/service-areas'
import { PHONE, PHONE_HREF } from '../data/site'
import { NotFoundPage } from './NotFoundPage'

function RichText({ parts }: { parts: RichPart[] }) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === 'string') {
          return <span key={index}>{part}</span>
        }

        if (part.external) {
          return (
            <a
              key={index}
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-inferno-600 underline hover:text-inferno-700"
            >
              {part.label}
            </a>
          )
        }

        return (
          <Link
            key={index}
            to={part.href}
            className="font-semibold text-inferno-600 underline hover:text-inferno-700"
          >
            {part.label}
          </Link>
        )
      })}
    </>
  )
}

function ServiceAreaFaq({ faqs }: { faqs: ServiceAreaPageContent['faqs'] }) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <div className="space-y-3">
      {faqs.map((item, index) => {
        const isOpen = openItems.has(index)
        return (
          <article key={item.question}>
            <h3 className="m-0 text-base font-semibold">
              <button
                type="button"
                onClick={() => toggleItem(index)}
                aria-expanded={isOpen}
                className="flex w-full min-h-11 items-center justify-between gap-4 bg-navy-900 px-5 py-4 text-left transition hover:bg-navy-800"
              >
                <span className="min-w-0 flex-1 text-sm font-semibold text-white sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-white transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden
                />
              </button>
            </h3>
            <div hidden={!isOpen} className="bg-[#e6eef5] px-5 py-4">
              <p className="text-sm leading-relaxed text-navy-900 sm:text-base">{item.answer}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

function ServiceAreaLayout({ page }: { page: ServiceAreaPageContent }) {
  const systemsHeading =
    page.kind === 'hub' ? 'Roll shutter systems for the Bay Area' : `Roll shutter systems for ${page.areaServedName}`

  return (
    <main>
      <section className="bg-navy-900 py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{page.h1}</h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-200 sm:text-base">
            {page.intro.map((paragraph, index) => (
              <p key={index}>
                <RichText parts={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {page.showCityDirectory ? (
        <section className="bg-white py-12 lg:py-16">
          <div className="mx-auto grid max-w-3xl gap-10 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-900">Cities with their own page</h2>
              <ul className="mt-4 space-y-2 text-sm sm:text-base">
                {SERVICE_AREA_CITIES.map((city) => (
                  <li key={city.path}>
                    <Link to={city.path} className="font-semibold text-inferno-600 underline hover:text-inferno-700">
                      {city.areaServedName}, CA
                    </Link>
                    {city.slug === 'richmond-ca' ? <span className="text-gray-700">: our home city</span> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy-900">Counties and cities we serve</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
                {page.counties?.map((county) => (
                  <li key={county}>{county}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[#f7f6f3] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">{systemsHeading}</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
            {SHUTTER_SYSTEM_LINKS.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="font-semibold text-inferno-600 underline hover:text-inferno-700">
                  {item.label}
                </Link>
                {': '}
                {item.text}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
            Custom fabrication is available for non-standard openings. Installation, repair and maintenance services
            are described on{' '}
            <Link to="/service" className="font-semibold text-inferno-600 underline hover:text-inferno-700">
              our services page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">Designed and built by the manufacturer</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
            {MANUFACTURER_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-bold text-navy-900">How a project works</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
            {PROJECT_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
            To get a preliminary quote sooner, send the width and height of each opening, your drawings or window and
            door schedule, or photos of the openings and the elevation of the house.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f6f3] py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">Contact and hours</h2>
          <BusinessNap className="mt-4" showEmail />
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">Frequently asked questions</h2>
          <div className="mt-6">
            <ServiceAreaFaq faqs={page.faqs} />
          </div>
        </div>
      </section>

      {page.nearby ? (
        <section className="bg-[#f7f6f3] py-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy-900">Nearby areas we serve</h2>
            <ul className="mt-4 space-y-2 text-sm sm:text-base">
              {page.nearby.map((area) => (
                <li key={area.href}>
                  <Link to={area.href} className="font-semibold text-inferno-600 underline hover:text-inferno-700">
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-inferno-500 py-14 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Request your free quote</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white sm:text-base">
            Send the width and height of each opening, or a photo of each one, and we can prepare preliminary pricing.
            Or call {PHONE}. Open Monday to Saturday, 8:00 AM to 6:00 PM.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/quote"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-bold text-inferno-600 transition hover:bg-gray-100"
            >
              Request a Quote
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-white px-8 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-inferno-600"
            >
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export function ServiceAreasPage() {
  const page = getServiceAreaPage('/service-areas')
  if (!page) {
    return <NotFoundPage />
  }
  return <ServiceAreaLayout page={page} />
}

export function CityServiceAreaPage() {
  const { citySlug } = useParams<{ citySlug: string }>()
  const page = getServiceAreaPage(`/service-areas/${citySlug ?? ''}`)
  if (!page || page.kind !== 'city') {
    return <NotFoundPage />
  }
  return <ServiceAreaLayout page={page} />
}
