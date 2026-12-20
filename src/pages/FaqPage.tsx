import { useState } from 'react'
import { ArrowRight, ChevronDown, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KeyTakeaways } from '../components/blog/ArticleFacts'
import { FaqHero } from '../components/faq/FaqHero'
import { CONTACT_FAQ_ITEMS, FAQ_KEY_TAKEAWAYS, PHONE, PHONE_HREF } from '../data/site'

export function FaqPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <main>
      <FaqHero />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <KeyTakeaways items={FAQ_KEY_TAKEAWAYS} />
          <h2 className="mb-6 mt-10 text-2xl font-bold text-navy-900">Questions</h2>
          <div className="space-y-3">
            {CONTACT_FAQ_ITEMS.map((item, index) => {
              const isOpen = openItems.has(index)

              return (
                <article key={item.question}>
                  <h2 className="m-0 text-base font-semibold sm:text-lg">
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isOpen}
                      className="flex w-full min-h-11 items-center justify-between gap-4 bg-navy-900 px-5 py-4 text-left transition hover:bg-navy-800"
                    >
                      <span className="min-w-0 flex-1 text-sm font-semibold text-white sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-white transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden
                      />
                    </button>
                  </h2>

                  <div hidden={!isOpen} className="bg-[#e6eef5] px-5 py-4">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-navy-900 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white pb-12 lg:pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.5rem] bg-navy-900 px-6 py-8 sm:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Don&apos;t wait until it&apos;s too late!
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
              Request a free estimate online, or call and talk with our team.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/quote"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-inferno-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-inferno-600"
              >
                Request a Free Estimate
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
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