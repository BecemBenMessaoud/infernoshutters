import { Award, Flame, Layers, ShieldCheck, Sun, Vibrate } from 'lucide-react'

const FEATURES = [
  {
    number: '01',
    icon: Flame,
    title: 'Proprietary fire technology',
    description:
      'Rated to shut out flame and radiant heat at the moment your openings are most exposed.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'ASTM-certified & insurance-ready',
    description:
      'Exceeds ASTM fire-resistance benchmarks and can support insurance retention in high-risk zones.',
  },
  {
    number: '03',
    icon: Sun,
    title: 'Year-round efficiency',
    description:
      'Blocks up to 90% of solar heat gain, cutting cooling costs and dampening outside noise.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Multi-layer aluminum slats',
    description:
      'Durable, heat-resistant slats form a sealed barrier over windows and doors against heat and impact.',
  },
  {
    number: '05',
    icon: Vibrate,
    title: 'Smart, automatic control',
    description:
      'Automatic, remote, or manual operation with app and voice control — plus solar backup for post-fire use.',
  },
  {
    number: '06',
    icon: Award,
    title: 'Built to last decades',
    description:
      'Premium materials tested for longevity, engineered to perform reliably with minimal maintenance.',
  },
] as const

export function InfernoDefenseLayers() {
  return (
    <section
      aria-labelledby="defense-layers-heading"
      className="bg-navy-900 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-inferno-400">
            What Inferno-Roll Gives You
          </p>
          <h2
            id="defense-layers-heading"
            className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.625rem]"
          >
            One system. Many layers of defense.
          </h2>
          <div
            className="mx-auto mt-5 h-1 w-14 rounded-full bg-inferno-500"
            aria-hidden="true"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.number}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/20 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-inferno-500/15 text-inferno-400">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span
                    className="text-xs font-bold tabular-nums tracking-[0.12em] text-inferno-400 sm:text-[0.8125rem]"
                    aria-hidden="true"
                  >
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold leading-snug text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
