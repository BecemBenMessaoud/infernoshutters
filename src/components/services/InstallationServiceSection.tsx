import { Check } from 'lucide-react'
import { INSTALLATION_INCLUDED, INSTALLATION_TIMELINE } from '../../data/services'

export function InstallationServiceSection() {
  return (
    <section id="services-installation" className="scroll-mt-24 bg-navy-900 pb-16 pt-8 lg:pb-20 lg:pt-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-14 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-6 bg-inferno-500" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-inferno-500">
              Inferno-Roll Shutters
            </p>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Installation Service</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Our certified team ensures every Inferno-Roll shutter installation meets the highest
            standards of safety, precision, and structural integrity for maximum wildfire and
            security protection.
          </p>

          <ol className="relative mt-8">
            <span
              className="absolute bottom-4 left-4 top-4 w-px bg-white/20"
              aria-hidden
            />
            {INSTALLATION_TIMELINE.map((step, index) => (
              <li key={step} className="relative flex items-center gap-4 py-2.5">
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-inferno-500 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold text-white sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative pb-6 lg:pt-2">
          <img
            src="/images/services-faq-workers.png"
            alt="Inferno installation team"
            width={720}
            height={540}
            loading="lazy"
            decoding="async"
            className="h-[260px] w-full rounded-2xl object-cover object-center sm:h-[320px] lg:h-[360px]"
          />
          <div className="relative z-10 -mt-20 mx-3 rounded-2xl bg-white px-5 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:mx-6 sm:px-6">
            <h3 className="text-lg font-bold text-navy-900">What&apos;s Included</h3>
            <ul className="mt-3">
              {INSTALLATION_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-gray-200 py-3 text-sm text-gray-700 last:border-b-0 last:pb-1"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-inferno-500" strokeWidth={2.5} />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
