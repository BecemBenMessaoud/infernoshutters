import { CircleDollarSign, Flame, Lock, Wind } from 'lucide-react'

const FEATURES = [
  {
    icon: Flame,
    title: 'Fire',
    description:
      'Proven protection from wildfire embers, radiant heat, and severe winds.',
  },
  {
    icon: Lock,
    title: 'Security',
    description:
      'Defend against intruders with reinforced shutter systems built to last.',
  },
  {
    icon: Wind,
    title: 'Storm',
    description:
      'Engineered to withstand high winds, debris impact, and extreme weather.',
  },
  {
    icon: CircleDollarSign,
    title: 'Savings',
    description:
      'Cut utility bills by up to 30% with energy-efficient insulation.',
  },
] as const

const WILDFIRE_ZONES_IMAGE = {
  src: '/images/wildfire-zones.png',
  alt: 'Modern home with Inferno-Roll shutters protected during a wildfire',
} as const

export function WildfireZones() {
  return (
    <section className="bg-navy-900 pt-16 pb-12 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.625rem]">
            Inferno-Roll Shutters was built for
            <span className="mt-1 block text-inferno-400">Wildfire Zones</span>
          </h2>
          <div
            className="mt-5 h-1 w-14 rounded-full bg-inferno-500"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid items-stretch gap-6 sm:mt-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon

              return (
                <article
                  key={feature.title}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-inferno-500/15 text-inferno-400">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[430px]">
            <img
              src={WILDFIRE_ZONES_IMAGE.src}
              alt={WILDFIRE_ZONES_IMAGE.alt}
              width={870}
              height={577}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
