import { Link } from 'react-router-dom'

type PartnerLogo = {
  src: string
  alt: string
  wide?: boolean
}

const PARTNER_LOGOS: PartnerLogo[] = [
  { src: '/images/partners/gaposa.png', alt: 'GAPOSA Motors and Control Systems' },
  { src: '/images/partners/somfy.png', alt: 'Somfy' },
  {
    src: '/images/partners/alpha-motors.png',
    alt: 'Alpha Tubular Motors',
    wide: true,
  },
  { src: '/images/partners/heroal.png', alt: 'heroal' },
]

function PartnerLogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={hidden || undefined}
    >
      {PARTNER_LOGOS.map((logo) => (
        <div
          key={logo.src}
          className={
            logo.wide
              ? 'flex h-16 w-[220px] shrink-0 items-center justify-center sm:h-20 sm:w-[260px]'
              : 'flex h-16 w-[140px] shrink-0 items-center justify-center sm:h-20 sm:w-[160px]'
          }
        >
          <img
            src={logo.src}
            alt={hidden ? '' : `${logo.alt} partner logo`}
            width={logo.wide ? 187 : 160}
            height={logo.wide ? 67 : 64}
            decoding="async"
            className={
              logo.wide
                ? 'max-h-12 w-auto max-w-full object-contain sm:max-h-14'
                : 'max-h-14 w-auto max-w-full object-contain sm:max-h-16'
            }
          />
        </div>
      ))}
    </div>
  )
}

export function InvestorHighlight() {
  return (
    <section className="relative bg-navy-900 pt-16 pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Investor Highlight
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-200 sm:text-lg">
            Inferno shutters is expanding. Discover investment opportunities in
            fire storm and security home protection .
          </p>
          <Link
            to="/investor-info"
            className="mt-8 inline-block rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
          >
            Learn More
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl bg-white px-6 py-6 shadow-lg">
            <p className="mb-4 text-center text-sm font-semibold text-navy-900">
              Trusted Partners
            </p>
            <div className="overflow-hidden">
              <div className="partner-scroll-track flex">
                <PartnerLogoRow />
                <PartnerLogoRow hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}