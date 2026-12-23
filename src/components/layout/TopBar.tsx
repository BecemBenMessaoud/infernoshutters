import { Mail, MapPin } from 'lucide-react'
import { EMAIL, PUBLIC_BRAND_NAME, SOCIAL_LINKS } from '../../data/site'
import { ResilientBuildingAllianceBadge } from '../ui/ResilientBuildingAllianceBadge'
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons'

const SOCIAL_ICONS = {
  Facebook: FacebookIcon,
  X: TwitterIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
} as const

export function TopBar() {
  return (
    <div className="flex w-full min-w-0 items-stretch overflow-hidden bg-navy-900 text-[10px] text-white min-[360px]:text-[11px] sm:text-sm">
      <div
        className="relative z-10 flex shrink-0 items-center gap-1 bg-inferno-500 py-1.5 pl-2 pr-5 [clip-path:polygon(0_0,calc(100%-16px)_0,100%_100%,0_100%)] min-[360px]:gap-1.5 min-[360px]:pl-2.5 min-[360px]:pr-6 sm:gap-2 sm:py-2.5 sm:pl-6 sm:pr-14 sm:[clip-path:polygon(0_0,calc(100%-28px)_0,100%_100%,0_100%)]"
      >
        <MapPin className="h-3 w-3 shrink-0 min-[360px]:h-3.5 min-[360px]:w-3.5 sm:h-4 sm:w-4" strokeWidth={2.5} />
        <span className="whitespace-nowrap font-semibold">{PUBLIC_BRAND_NAME}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-nowrap items-center justify-end gap-0 py-1 pr-1 min-[390px]:pr-1.5 sm:gap-1 sm:py-2.5 sm:pr-4 lg:gap-2 lg:pr-8">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex h-7 w-[18px] shrink-0 items-center justify-center transition-colors hover:text-inferno-400 min-[360px]:w-5 min-[390px]:w-[22px] min-[430px]:w-6 sm:h-9 sm:w-9"
          aria-label={`Email ${EMAIL}`}
        >
          <Mail className="h-3 w-3 shrink-0 min-[360px]:h-3.5 min-[360px]:w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
        </a>

        {SOCIAL_LINKS.map(({ href, label }) => {
          const Icon = SOCIAL_ICONS[label]
          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 w-[18px] shrink-0 items-center justify-center transition-colors hover:text-inferno-400 min-[360px]:w-5 min-[390px]:w-[22px] min-[430px]:w-6 sm:h-9 sm:w-9"
            >
              <Icon className="h-3 w-3 min-[360px]:h-3.5 min-[360px]:w-3.5 sm:h-4 sm:w-4" />
            </a>
          )
        })}

        <ResilientBuildingAllianceBadge
          className="ml-0.5 inline-flex h-5 shrink-0 items-center min-[360px]:h-[22px] min-[390px]:h-6 sm:ml-1 sm:h-7 lg:h-8"
          imageClassName="block h-full w-auto"
        />
      </div>
    </div>
  )
}
