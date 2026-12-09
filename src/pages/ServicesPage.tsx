import { Link } from 'react-router-dom'
import { CommercialSolutionsSection } from '../components/services/CommercialSolutionsSection'
import { InstallationProofSection } from '../components/services/InstallationProofSection'
import { InstallationServiceSection } from '../components/services/InstallationServiceSection'
import { RepairMaintenanceSection } from '../components/services/RepairMaintenanceSection'

export function ServicesPage() {
  return (
    <main>
      <section className="bg-navy-900 py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Roll Shutter Installation, Repair &amp; Maintenance Services
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Inferno-Roll provides certified installation, emergency repair, scheduled maintenance,
            and commercial roll shutter solutions to keep your property protected year-round.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
            >
              Request a Quote
            </Link>
            <Link
              to="/products/overview"
              className="inline-flex rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              View shutter systems
            </Link>
            <Link
              to="/service-areas"
              className="inline-flex rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Service areas
            </Link>
          </div>
        </div>
      </section>
      <InstallationServiceSection />
      <InstallationProofSection />
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">Pre-storm shutter inspection</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-700 sm:text-base">
            Step 2 of the El Niño guide is checking shutter operation before a storm. Review wear,
            corrosion, and alignment so the shutters close when you need them.
          </p>
          <Link
            to="/el-nino-storm-preparation"
            className="mt-4 inline-flex text-sm font-semibold text-inferno-600 underline hover:text-inferno-700"
          >
            Read the El Niño guide
          </Link>
        </div>
      </section>
      <RepairMaintenanceSection />
      <CommercialSolutionsSection />
    </main>
  )
}
