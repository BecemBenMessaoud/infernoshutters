import { Link } from 'react-router-dom'
import type { BlogFaq } from '../../data/blog'
import { COMPANY_LINKEDIN_URL, LEGAL_ENTITY_NAME } from '../../data/site'

function formatArticleDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

type ArticleBylineProps = {
  publishedDate: string
  modifiedDate: string
  tone: 'light' | 'dark'
}

export function ArticleByline({ publishedDate, modifiedDate, tone }: ArticleBylineProps) {
  const muted = tone === 'dark' ? 'text-gray-300' : 'text-gray-600'
  const link = tone === 'dark' ? 'font-semibold text-white underline' : 'font-semibold text-navy-900 underline'

  return (
    <div className={`mt-4 space-y-1 text-sm ${muted}`}>
      <p>
        By{' '}
        <Link to="/about" className={link}>
          Inferno-Roll Shutters
        </Link>{' '}
        ({LEGAL_ENTITY_NAME})
        <span className="mx-2" aria-hidden>
          ·
        </span>
        <a href={COMPANY_LINKEDIN_URL} className={link} rel="noopener noreferrer" target="_blank">
          Company profile
        </a>
      </p>
      <p>
        <time dateTime={publishedDate}>Published {formatArticleDate(publishedDate)}</time>
        <span className="mx-2" aria-hidden>
          ·
        </span>
        <time dateTime={modifiedDate}>Last updated {formatArticleDate(modifiedDate)}</time>
      </p>
    </div>
  )
}

export function KeyTakeaways({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null

  return (
    <aside className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h2 className="text-lg font-bold text-navy-900">Key takeaways</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  )
}

export function ArticleFaq({ items }: { items: readonly BlogFaq[] }) {
  if (items.length === 0) return null

  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-navy-900">FAQ</h2>
      <div className="mt-4 space-y-5">
        {items.map((item) => (
          <div key={item.question}>
            <h3 className="text-base font-semibold text-navy-900">{item.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
