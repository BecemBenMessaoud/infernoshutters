import { useState } from 'react'
import { ArrowRight, Home, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTALLATION_TRUST_BADGES } from '../../data/services'
import { InstallationAssessmentModal } from './InstallationAssessmentModal'

const TRUST_ICONS = [Users, Home, ShieldCheck] as const

export function InstallationProofSection() {
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false)

  return (
    <>
      <section className="bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.5rem] bg-[#f3f0ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="grid gap-4 md:grid-cols-2">
              <img
                src="/images/shutter-installation.png"
                alt="Roller shutters installed on a home"
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-[200px] w-full rounded-2xl object-cover object-center sm:h-[240px] lg:h-[260px]"
              />
              <img
                src="/images/installer.png"
                alt="Inferno installer mounting rolling shutters"
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-[200px] w-full rounded-2xl object-cover object-center sm:h-[240px] lg:h-[260px]"
              />
            </div>

            <div className="mt-4 grid gap-4 rounded-2xl bg-white px-5 py-5 sm:grid-cols-3 sm:items-center sm:gap-6 sm:px-8">
              {INSTALLATION_TRUST_BADGES.map((badge, index) => {
                const Icon = TRUST_ICONS[index]
                return (
                  <div key={badge} className="flex items-center gap-3">
                    <Icon className="h-6 w-6 shrink-0 text-inferno-500" strokeWidth={1.75} aria-hidden />
                    <p className="text-sm font-bold leading-snug text-navy-900">{badge}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setIsAssessmentModalOpen(true)}
                className="inline-flex min-h-11 items-center rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
              >
                Site Assessment
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-6 rounded-[1.5rem] bg-navy-900 px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-inferno-500">
                El Niño Guide · Step 2
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Pre-storm shutter inspection
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                Step 2 of the El Niño guide is checking shutter operation before a storm. Review wear,
                corrosion, and alignment so the shutters close when you need them.
              </p>
            </div>
            <Link
              to="/el-nino-storm-preparation"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-white lg:self-center"
            >
              Read the El Niño guide
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <InstallationAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
      />
    </>
  )
}
