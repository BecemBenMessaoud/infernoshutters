import { useRef, useState } from 'react'
import { Check, Play } from 'lucide-react'

const BENEFITS = [
  'Wildfire-ready protection',
  'Storm-Tested Strength',
  'Energy Efficiency',
  'Flexible Financing',
  'Craftsmanship Guaranteed',
] as const

const WHY_CHOOSE_VIDEO = {
  src: '/videos/why-choose-inferno.mp4',
  poster: '/images/why-choose-fire.png',
  posterAlt: 'Home exterior protected by closed white Inferno-Roll shutters',
} as const

export function WhyChoose() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    setIsPlaying(true)
    const video = videoRef.current
    if (!video) {
      return
    }
    video.play().catch(() => {
      // Native controls remain available if playback is interrupted by the browser.
    })
  }

  return (
    <section className="bg-navy-900 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12 xl:gap-14">
          <div>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.625rem]">
              Why Homeowners Choose
              <span className="mt-1 block text-inferno-400">Inferno</span>
            </h2>
            <div
              className="mt-5 h-1 w-14 rounded-full bg-inferno-500"
              aria-hidden="true"
            />

            <ul className="mt-8 space-y-3">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-white/20 sm:px-5 sm:py-4"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-inferno-500 text-navy-900"
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-semibold text-white sm:text-[0.95rem]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <video
              ref={videoRef}
              className="h-full w-full object-cover object-center"
              controls={isPlaying}
              playsInline
              preload="none"
              poster={WHY_CHOOSE_VIDEO.poster}
              onPlay={() => setIsPlaying(true)}
            >
              <source src={WHY_CHOOSE_VIDEO.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isPlaying ? (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Play Why Homeowners Choose Inferno video"
                className="group absolute inset-0 z-10 block h-full w-full cursor-pointer overflow-hidden bg-navy-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inferno-400"
              >
                <img
                  src={WHY_CHOOSE_VIDEO.poster}
                  alt={WHY_CHOOSE_VIDEO.posterAlt}
                  width={541}
                  height={458}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.06] object-cover object-[center_30%] transition-transform duration-300 group-hover:scale-[1.09]"
                />
                <span
                  className="absolute inset-0 bg-navy-900/25 transition-colors duration-200 group-hover:bg-navy-900/15"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-inferno-500 text-navy-900 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-inferno-400 sm:h-[72px] sm:w-[72px]"
                  aria-hidden="true"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" />
                </span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}