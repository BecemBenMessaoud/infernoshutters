import { Link } from 'react-router-dom'
import { CommercialSolutionsSection } from '../components/services/CommercialSolutionsSection'
import { InstallationProofSection } from '../components/services/InstallationProofSection'
import { InstallationServiceSection } from '../components/services/InstallationServiceSection'
import { RepairMaintenanceSection } from '../components/services/RepairMaintenanceSection'

export function ServicesPage() {
  return (
    <main>
      <section className="bg-navy-900 pb-6 pt-12 lg:pb-8 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-5xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Inferno-Roll Shutters Installation, Repair, and Maintenance
          </h1>
          <div className="mt-4 h-[3px] w-12 bg-inferno-500" aria-hidden />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Inferno-Roll provides certified installation, emergency repair, scheduled maintenance,
            and commercial roll shutter solutions to keep your property protected year-round.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex min-h-11 items-center rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
            >
              Request a Quote
            </Link>
            <Link
              to="/products/overview"
              className="inline-flex min-h-11 items-center rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              View shutter systems
            </Link>
          </div>
        </div>
      </section>
      <InstallationServiceSection />
      <InstallationProofSection />
      <RepairMaintenanceSection />
      <CommercialSolutionsSection />
    </main>
  )
}
