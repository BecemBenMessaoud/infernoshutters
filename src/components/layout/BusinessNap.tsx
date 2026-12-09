import {
  BUSINESS_ADDRESS_LINE,
  BUSINESS_HOURS,
  EMAIL,
  PHONE,
  PHONE_HREF,
} from '../../data/site'

type BusinessNapProps = {
  className?: string
  showEmail?: boolean
  heading?: string
}

export function BusinessNap({
  className = '',
  showEmail = false,
  heading = 'Inferno-Roll Shutters',
}: BusinessNapProps) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold text-navy-900">{heading}</p>
      <p className="mt-2 text-sm text-gray-700">{BUSINESS_ADDRESS_LINE}</p>
      <p className="mt-2 text-sm text-gray-700">
        Phone:{' '}
        <a href={PHONE_HREF} className="underline transition hover:text-inferno-500">
          {PHONE}
        </a>
      </p>
      {showEmail ? (
        <p className="mt-2 text-sm text-gray-700">
          Email:{' '}
          <a href={`mailto:${EMAIL}`} className="underline transition hover:text-inferno-500">
            {EMAIL}
          </a>
        </p>
      ) : null}
      <p className="mt-2 text-sm text-gray-700">Hours: {BUSINESS_HOURS}</p>
    </div>
  )
}
