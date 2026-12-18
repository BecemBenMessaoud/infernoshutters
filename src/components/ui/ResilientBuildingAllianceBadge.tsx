import { RESILIENT_BUILDING_ALLIANCE_URL } from '../../data/site'

type ResilientBuildingAllianceBadgeProps = {
  className?: string
  imageClassName?: string
}

export function ResilientBuildingAllianceBadge({
  className = '',
  imageClassName = 'block h-full w-auto',
}: ResilientBuildingAllianceBadgeProps) {
  return (
    <a
      href={RESILIENT_BUILDING_ALLIANCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <img
        src="/images/RBA_Member_Badge.svg"
        alt="Member of the Resilient Building Alliance"
        width={420}
        height={92}
        loading="lazy"
        decoding="async"
        className={imageClassName}
      />
    </a>
  )
}
