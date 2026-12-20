import { useState } from 'react'
import { Pencil, Shield, Sun, User } from 'lucide-react'
import { FABRICATION_FEATURES } from '../../data/services'
import { InstallationAssessmentModal } from './InstallationAssessmentModal'

const FEATURE_ICONS = {
  user: User,
  cog: Sun,
  ruler: Pencil,
  shield: Shield,
} as const

type CustomFabricationSectionProps = {
  embedded?: boolean
}

export function CustomFabricationSection({ embedded = false }: CustomFabricationSectionProps) {
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false)

  const content = (
    <div className="rounded-[1.75rem] bg-[#f3f0ea] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.85fr)] lg:gap-10">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
            Custom Fabrication &amp; Retrofits
          </h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-inferno-500" aria-hidden />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
            From historic facades to architect-specified openings, we engineer custom shutter
            solutions with precise fitment, reinforced mounting, and finishes that complement
            your property.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FABRICATION_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon]

              return (
                <div key={feature.title} className="rounded-2xl bg-white p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fde8dc] text-inferno-500">
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-navy-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">{feature.description}</p>
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsAssessmentModalOpen(true)}
            className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-inferno-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
          >
            Request Custom Assessment
          </button>
        </div>

        <div className="min-h-[280px] overflow-hidden rounded-2xl lg:min-h-full">
          <img
            src="/images/services/custom-fabrication.png"
            alt="Custom roll shutter retrofit on a home patio"
            width={720}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full min-h-[280px] w-full object-cover object-center lg:min-h-[520px]"
          />
        </div>
      </div>
    </div>
  )

  return (
    <>
      {embedded ? (
        <div id="contact-fabrication">{content}</div>
      ) : (
        <section id="services-fabrication" className="scroll-mt-24 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{content}</div>
        </section>
      )}

      <InstallationAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
        variant="custom"
      />
    </>
  )
}
