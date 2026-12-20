import { useState } from 'react'
import { Building2, Handshake } from 'lucide-react'
import { COMMERCIAL_CARDS } from '../../data/services'
import { RepairServiceCallModal } from './RepairServiceCallModal'

const COMMERCIAL_ICONS = {
  building: Building2,
  handshake: Handshake,
} as const

const wholesaleButtonClassName =
  'inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-md bg-inferno-500 px-6 text-sm font-bold text-white transition hover:bg-inferno-600'

export function CommercialSolutionsSection() {
  const [isCommercialModalOpen, setIsCommercialModalOpen] = useState(false)

  return (
    <>
      <section id="services-commercial" className="relative scroll-mt-24 bg-navy-900 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Commercial Solutions</h2>
          <div className="mt-3 h-[3px] w-12 bg-inferno-500" aria-hidden />

          <div className="mt-4 flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[40rem] text-sm leading-relaxed text-gray-300 sm:text-base">
              Scalable roll shutter programs for contractors, property managers, and multi-site
              operators with dedicated support, documentation, and volume pricing.
            </p>
            <button
              type="button"
              onClick={() => setIsCommercialModalOpen(true)}
              className={wholesaleButtonClassName}
            >
              Talk to Wholesale Team
            </button>
          </div>

          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2">
            {COMMERCIAL_CARDS.map((card) => {
              const Icon = COMMERCIAL_ICONS[card.icon]
              return (
                <article
                  key={card.title}
                  className="flex h-full flex-col rounded-2xl border border-white/12 bg-[#0d2244] p-6 text-left"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#07152e] text-inferno-500">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">{card.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <RepairServiceCallModal
        isOpen={isCommercialModalOpen}
        onClose={() => setIsCommercialModalOpen(false)}
        variant="commercial"
      />
    </>
  )
}
