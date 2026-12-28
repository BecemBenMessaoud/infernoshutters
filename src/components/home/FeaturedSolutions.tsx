import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F8E6DC] text-inferno-500">
      {children}
    </span>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path strokeLinejoin="round" d="M12 3.4 19 6.1v5.4c0 4.3-2.9 7.3-7 8.9-4.1-1.6-7-4.6-7-8.9V6.1L12 3.4Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.7 12.1 2.2 2.2 4.4-4.5" />
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="12" cy="12" r="8" strokeDasharray="2.1 2.15" />
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path strokeLinejoin="round" d="M7 4.2h7.1L18 8.1V19.6H7V4.2Z" />
      <path strokeLinejoin="round" d="M14 4.4V8.3h4" />
      <path strokeLinecap="round" d="M9.6 12.2h5.2M9.6 15.3h5.2" />
    </svg>
  )
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="7" y="5.4" width="10" height="14.2" rx="1.6" />
      <path strokeLinejoin="round" d="M9.4 5.5h5.2V4.3a1 1 0 0 0-1-1h-3.2a1 1 0 0 0-1 1v1.2Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9.2 13.1 1.8 1.8 3.8-4" />
    </svg>
  )
}

const SOLUTIONS = [
  {
    icon: <ShieldIcon />,
    title: 'CAL FIRE Home Hardening',
    description:
      'Installed to support ember-resistant best practices and defensible space planning',
    href: '/products/fire-resistant',
  },
  {
    icon: <TargetIcon />,
    title: 'PRC 4291 Defensible Space',
    description: 'Guidance for creating and maintaining the first 0-100 feet around structures',
    href: '/resources',
  },
  {
    icon: <DocumentIcon />,
    title: 'PRC 4291 Defensible Space',
    description: 'Documentation package to support potential insurer discounts where available',
    href: '/faq',
  },
  {
    icon: <ClipboardIcon />,
    title: 'FAIR Plan Readiness (CA)',
    description: 'Install and photo log aligned for broker submissions and eligibility reviews',
    href: '/contact',
  },
] as const

export function FeaturedSolutions() {
  return (
    <section id="products" className="bg-navy-900 pt-10 pb-16 sm:pt-12 lg:pt-12 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Featured Solutions</h2>
          <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-inferno-500" aria-hidden />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SOLUTIONS.map((solution) => (
            <Link
              key={`${solution.title}-${solution.href}`}
              to={solution.href}
              className="group flex h-full flex-col rounded-[1.25rem] bg-white px-6 py-7 shadow-[0_10px_28px_rgba(0,0,0,0.16)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <IconBadge>{solution.icon}</IconBadge>
              <h3 className="text-[0.95rem] font-bold leading-snug text-navy-900 sm:text-base">{solution.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6b7a]">{solution.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
