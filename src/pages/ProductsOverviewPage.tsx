import { ArrowRight, Flame, Lock, Phone, ShieldPlus, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getBlogArticle } from '../data/blog'
import {
  PRODUCT_COMPARISON_ROWS,
  PRODUCT_OVERVIEW_CARDS,
} from '../data/products'
import { PHONE, PHONE_HREF } from '../data/site'
import { OptimizedImage } from '../components/ui/OptimizedImage'

const OVERVIEW_BLOG_SLUGS = [
  'why-windows-and-doors-fail-first-in-a-wildfire',
  'when-the-pacific-comes-for-your-home',
  'what-actually-stops-a-break-in',
] as const

const PRODUCT_ICONS = {
  lock: Lock,
  wind: Wind,
  shield: ShieldPlus,
  flame: Flame,
} as const

export function ProductsOverviewPage() {
  return (
    <main>
      <section className="relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <OptimizedImage
          src="/images/products-hero.png"
          alt="Modern home with Inferno-Roll wildfire-resistant roll shutters installed on windows and doors"
          width={1920}
          height={1080}
          priority
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 mx-auto flex h-full min-h-[420px] max-w-7xl items-center px-4 py-16 sm:min-h-[480px] sm:px-6 lg:min-h-[540px] lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Inferno-Roll Shutters for Wildfire, Storm, and Security
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-200 sm:text-base lg:text-lg">
              Inferno-Roll shutters are engineered to protect your home and business from
              wildfire, severe weather, intrusions, and more. Explore our full range of systems
              designed for reliability, performance, and long-term peace of mind.
            </p>
            <Link
              to="/quote"
              className="mt-8 inline-block rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f0ea] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {PRODUCT_OVERVIEW_CARDS.map((product) => {
              const Icon = PRODUCT_ICONS[product.icon]
              return (
                <article
                  key={product.id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_rgba(0,26,61,0.08)]"
                >
                  <div className="relative h-48 overflow-hidden sm:h-56">
                    <OptimizedImage
                      src={product.image}
                      alt={`${product.title} — Inferno-Roll roll shutter system`}
                      width={640}
                      height={360}
                      className="h-full w-full object-cover object-center"
                    />
                    <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-inferno-500">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-navy-900 sm:text-xl">{product.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                      {product.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3">
                      <div className="flex flex-wrap gap-2">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#fde8dc] px-3 py-1 text-xs font-semibold text-inferno-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={product.detailHref}
                        className="ml-auto inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-navy-900/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-inferno-500 hover:text-inferno-500"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="mt-8 text-center text-sm text-gray-600 sm:text-base">
            Need the fire-tested stainless steel option?{' '}
            <Link
              to="/stainless-steel-roll-shutters"
              className="font-semibold text-inferno-600 hover:text-inferno-700"
            >
              See I RC3 SS Stainless Steel Roll Shutters
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-white pb-14 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-center text-xs text-gray-500 sm:hidden">
            Swipe horizontally to compare products.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-lg">
            <table className="w-full min-w-[1100px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr>
                  <th className="border border-gray-200 bg-inferno-500 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Shutter Type
                  </th>
                  <th className="border border-gray-200 bg-navy-900 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Slat Type
                  </th>
                  <th className="border border-gray-200 bg-navy-900 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Main Purpose
                  </th>
                  <th className="border border-gray-200 bg-navy-900 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Best For
                  </th>
                  <th className="border border-gray-200 bg-navy-900 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Key Features
                  </th>
                  <th className="border border-gray-200 bg-navy-900 px-4 py-3.5 font-semibold text-white sm:px-5">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRODUCT_COMPARISON_ROWS.map((row) => (
                  <tr key={row.shutterType} className="bg-white">
                    <td className="border border-gray-200 px-4 py-3.5 font-bold text-navy-900 sm:px-5">
                      {row.shutterType}
                    </td>
                    <td className="border border-gray-200 px-4 py-3.5 align-top text-gray-800 sm:px-5">
                      {row.slatType}
                    </td>
                    <td className="border border-gray-200 px-4 py-3.5 align-top text-gray-800 sm:px-5">
                      {row.mainPurpose}
                    </td>
                    <td className="border border-gray-200 px-4 py-3.5 align-top text-gray-800 sm:px-5">
                      {row.bestFor}
                    </td>
                    <td className="border border-gray-200 px-4 py-3.5 align-top text-gray-800 sm:px-5">
                      {row.keyFeatures}
                    </td>
                    <td className="border border-gray-200 px-4 py-3.5 align-top text-gray-800 sm:px-5">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900">From the blog</h2>
          <div className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
            {OVERVIEW_BLOG_SLUGS.map((slug) => {
              const article = getBlogArticle(slug)
              if (!article) {
                return null
              }

              return (
                <article
                  key={article.slug}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-inferno-600">
                      {article.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-navy-900">
                      <Link to={`/blog/${article.slug}`} className="hover:text-inferno-500">
                        {article.cardTitle ?? article.title}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-inferno-600 hover:text-inferno-700"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              )
            })}
          </div>
          <div className="mt-6 rounded-[1.5rem] bg-[#f3f0ea] px-6 py-8 sm:flex sm:items-center sm:justify-between sm:px-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-900">Need a quote for your openings?</h2>
              <p className="mt-2 text-sm text-gray-600">Send photos and sizes, or call our team.</p>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:mt-0 sm:flex-row">
              <Link
                to="/quote"
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
              >
                Request a Quote
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-navy-900/15 bg-white px-5 py-3 text-sm font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}