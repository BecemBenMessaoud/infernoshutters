import { Link } from 'react-router-dom'

type NewsletterStatusPageProps = {
  variant: 'confirmed' | 'failed'
}

const COPY = {
  confirmed: 'Your subscription is confirmed.',
  failed: 'This confirmation link is invalid or has expired. Please subscribe again from the footer.',
} as const

export function NewsletterStatusPage({ variant }: NewsletterStatusPageProps) {
  const copy = COPY[variant]

  return (
    <main>
      <section className="bg-navy-900 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">{copy}</h1>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}
