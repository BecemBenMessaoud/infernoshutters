import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  EL_NINO_FAQ,
  EL_NINO_FEATURES,
  EL_NINO_MODELS,
  EL_NINO_PROOF_POINTS,
  EL_NINO_RELATED_LINKS,
  EL_NINO_STEPS,
  EL_NINO_THREATS,
} from '../data/el-nino'

export function ElNinoStormPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]))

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
    <main>
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src="/images/inferno-roll-winter.png"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,26,61,0.88)_0%,rgba(0,26,61,0.55)_55%,rgba(0,26,61,0.32)_100%)] lg:bg-[linear-gradient(90deg,rgba(0,26,61,0.9)_0%,rgba(0,26,61,0.74)_30%,rgba(0,26,61,0.1)_58%,rgba(0,26,61,0)_74%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-400">
              Winter 2026-27 · California Coast &amp; Bay Area
            </p>
            <p className="inline-flex rounded-full border border-inferno-400/80 bg-inferno-500/15 px-3 py-1 text-xs font-semibold text-white">
              Financing available
            </p>
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            El Niño storm preparation with Inferno-Roll Shutters
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            NOAA forecasters expect a very strong El Niño this winter. Inferno-Roll storm shutters seal
            your windows and doors against wind-driven rain, flying debris and storm surge, and deploy
            at the push of a button.
          </p>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-gray-300 sm:text-sm">
            <a
              href="https://www.noaa.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/40 underline-offset-2 transition hover:text-white"
            >
              NOAA: National Oceanic and Atmospheric Administration Home
            </a>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+18889998809"
              className="inline-flex rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Call (888) 999-8809
            </a>
          </div>
          <Link
            to="/quote"
            className="mt-4 inline-flex text-sm font-semibold text-inferno-400 underline hover:text-inferno-300"
          >
            No time for a visit? Send photos and window sizes for preliminary pricing →
          </Link>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EL_NINO_PROOF_POINTS.map((point) => (
              <li
                key={point}
                className="rounded-full border border-inferno-400 bg-navy-900/45 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-500">Why it matters</p>
            <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
              Why this El Niño winter matters for California homes
            </h2>
            <img
              src="/images/el-nino/why-this-winter.png"
              alt="Coastal California home facing strong storm winds"
              width={750}
              height={423}
              loading="lazy"
              decoding="async"
              className="mt-6 h-56 w-full rounded-xl object-cover sm:h-72"
            />
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
            <p>
              El Niño is a warming of the Pacific Ocean that shifts the storm track toward California.
              This year&apos;s event is no ordinary one. NOAA&apos;s Climate Prediction Center put the
              odds of a very strong El Niño this fall and winter at more than 90%, and forecasters said
              it could be the strongest since at least 1950.
            </p>
            <p>
              NOAA&apos;s winter outlook calls for more storms from Southern California across the
              southern U.S. On the coast, that means stacked atmospheric rivers, hurricane-force gusts,
              high surf and storm surge. Inland, heavy rain on dry ground can trigger flash floods and
              mudslides.
            </p>
            <p>
              The January 2023 atmospheric rivers showed what happens when coastal homes and businesses
              wait. The time to protect your openings is before the first big storm, not during it.
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {EL_NINO_THREATS.map((threat) => (
                <article key={threat.title} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="text-base font-bold text-navy-900">{threat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{threat.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-12 lg:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Storm season is here. Is your home ready?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
            Get preliminary pricing from your photos and window sizes. Financing available.
          </p>
          <Link
            to="/quote"
            className="mt-6 inline-flex rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
          >
            Get My Free Quote
          </Link>
          <p className="mt-4 text-sm text-gray-300">
            or call{' '}
            <a href="tel:+18889998809" className="font-semibold text-inferno-400 underline hover:text-inferno-300">
              (888) 999-8809
            </a>
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-500">The plan</p>
          <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
            Your 3-step El Niño storm preparation plan
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-700 sm:text-base">
            Most storm damage starts at a window or door. Work through these three steps now, while
            installers still have openings in the schedule.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {EL_NINO_STEPS.map((step, index) => (
              <article key={step.title} className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <p className="text-sm font-semibold text-inferno-500">{index + 1}</p>
                <h3 className="mt-2 text-xl font-bold text-navy-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">{step.intro}</p>
                <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-gray-700">
                  {step.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">{step.closing}</p>
                <Link
                  to={step.cta.href}
                  className="mt-5 inline-flex text-sm font-semibold text-inferno-600 underline hover:text-inferno-700"
                >
                  {step.cta.label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-400">Built for the coast</p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Built for West Coast storms</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EL_NINO_FEATURES.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-base font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{feature.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid items-stretch gap-6 sm:grid-cols-2">
            {EL_NINO_MODELS.map((model) => (
              <article
                key={model.model}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5"
              >
                <div className="aspect-[842/742] w-full overflow-hidden bg-white">
                  <img
                    src={model.image}
                    alt={model.alt}
                    width={842}
                    height={742}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-center"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">{model.model}</h3>
                  <p className="mt-1 text-sm text-gray-300">{model.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/products/hurricane-storm"
              className="inline-flex rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Compare Storm Shutter Models
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-500">Case study</p>
            <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
              Proof on the sand: Zelda&apos;s on the Beach, Capitola
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              Zelda&apos;s sits right on the Capitola Esplanade, where winter waves hit the front of the
              building. Inferno-Roll storm shutters protect its ocean-facing openings, with stainless
              hardware built for daily salt spray.
            </p>
            <Link
              to="/blog/when-the-pacific-comes-for-your-home"
              className="mt-4 inline-flex text-sm font-semibold text-inferno-600 underline hover:text-inferno-700"
            >
              Read the full story →
            </Link>
            <p className="mt-6 text-sm font-semibold text-navy-900">
              Own a coastal home or business? Get the same protection Zelda&apos;s has.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
              >
                Get a Free Quote
              </Link>
              <Link
                to="/quote"
                className="inline-flex rounded-lg border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-900"
              >
                Request a Commercial Assessment
              </Link>
            </div>
          </div>
          <img
            src="/images/el-nino/zeldas-capitola.jpg"
            alt="Inferno-Roll storm shutters protecting Zelda's on the Beach in Capitola"
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            className="h-64 w-full rounded-xl object-cover sm:h-80"
          />
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-500">FAQ</p>
          <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
            El Niño storm shutter questions, answered
          </h2>
          <div className="mt-8 space-y-3">
            {EL_NINO_FAQ.map((item, index) => {
              const isOpen = openItems.has(index)

              return (
                <article key={item.question}>
                  <h3 className="m-0 text-base font-semibold sm:text-lg">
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
          <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
            <p className="text-sm font-semibold text-navy-900 sm:text-base">
              Still have questions? Talk to a shutter specialist.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <a
                href="tel:+18889998809"
                className="inline-flex rounded-lg border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-900"
              >
                Call (888) 999-8809
              </a>
              <a
                href="mailto:info@infernoshutters.com"
                className="inline-flex rounded-lg border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-900"
              >
                Email Us
              </a>
              <Link
                to="/quote"
                className="inline-flex rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-14 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-400">Free quote</p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Don&apos;t wait for the first atmospheric river
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
            Tell us about your windows and doors. We&apos;ll send preliminary pricing and a plan to get
            you protected this winter. Financing available.
          </p>
          <p className="mt-3 text-sm text-gray-300">
            Prefer to talk? Call{' '}
            <a href="tel:+18889998809" className="font-semibold text-inferno-400 underline hover:text-inferno-300">
              (888) 999-8809
            </a>
          </p>
          <Link
            to="/quote"
            className="mt-6 inline-flex rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EL_NINO_RELATED_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="block rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 transition hover:border-inferno-500"
                >
                  <span className="block text-sm font-bold text-navy-900">{item.label}</span>
                  <span className="mt-1 block text-sm text-gray-600">{item.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-gray-500 sm:text-sm">
            Storm performance depends on the shutter system selected, its documented ratings and proper
            installation. Roll shutters do not replace emergency instructions or evacuation orders.
            Always follow guidance from local officials.
          </p>
        </div>
      </section>
    </main>
  )
}
