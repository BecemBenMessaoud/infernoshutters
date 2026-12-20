import { useState } from 'react'
import { Calendar, Search, Wrench } from 'lucide-react'
import { REPAIR_SERVICE_CARDS } from '../../data/services'
import { RepairServiceCallModal } from './RepairServiceCallModal'

const REPAIR_ICONS = {
  wrench: Wrench,
  calendar: Calendar,
  search: Search,
} as const

const serviceButtonClassName =
  'inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-md bg-inferno-500 px-6 text-sm font-bold text-white transition hover:bg-inferno-600'

export function RepairMaintenanceSection() {
  const [isServiceCallModalOpen, setIsServiceCallModalOpen] = useState(false)

  return (
    <>
      <section id="services-repair" className="scroll-mt-24 bg-navy-900 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Repair &amp; Maintenance</h2>
          <div className="mt-3 h-[3px] w-12 bg-inferno-500" aria-hidden />

          <div className="mt-4 flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[40rem] text-sm leading-relaxed text-gray-300 sm:text-base">
              Keep your Inferno-Roll shutters operating reliably with emergency repairs, scheduled
              maintenance plans, and preventive inspections designed for wildfire and storm
              readiness.
            </p>
            <button
              type="button"
              onClick={() => setIsServiceCallModalOpen(true)}
              className={serviceButtonClassName}
            >
              Request Service Call
            </button>
          </div>

          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
            {REPAIR_SERVICE_CARDS.map((card) => {
              const Icon = REPAIR_ICONS[card.icon]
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
        isOpen={isServiceCallModalOpen}
        onClose={() => setIsServiceCallModalOpen(false)}
      />
    </>
  )
}
