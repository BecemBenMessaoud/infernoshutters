import { useState } from 'react'

import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import { ArrowRight, ChevronRight } from 'lucide-react'

import { submitNewsletterForm } from '../../lib/submitForm'

import {

  FOOTER_LINKS_PRIMARY,

  FOOTER_LINKS_SECONDARY,

  FOOTER_LINKS_TERTIARY,

  PHONE,

  SOCIAL_LINKS,

} from '../../data/site'

import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons'



type FooterProps = {

  withOverlapSpacing?: boolean

}



const SOCIAL_ICONS = {

  Facebook: FacebookIcon,

  X: TwitterIcon,

  LinkedIn: LinkedinIcon,

  Instagram: InstagramIcon,

} as const



function FooterLinkList({

  links,

}: {

  links: readonly { label: string; href: string }[]

}) {

  return (

    <ul className="space-y-3">

      {links.map((item) => (

        <li key={item.href}>

          <Link

            to={item.href}

            className="flex items-center gap-1 text-sm text-gray-700 transition hover:text-inferno-500"

          >

            <ChevronRight className="h-3.5 w-3.5 text-inferno-500" />

            <ChevronRight className="-ml-2.5 h-3.5 w-3.5 text-inferno-500" />

            <span>{item.label}</span>

          </Link>

        </li>

      ))}

    </ul>

  )

}



export function Footer({ withOverlapSpacing = false }: FooterProps) {

  const [isSubmitting, setIsSubmitting] = useState(false)

  const [submitError, setSubmitError] = useState<string | null>(null)

  const [isSubmitted, setIsSubmitted] = useState(false)



  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault()



    if (isSubmitting) {

      return

    }



    setIsSubmitting(true)

    setSubmitError(null)



    const form = event.currentTarget



    try {

      const email = new FormData(form).get('email')
      if (typeof email !== 'string' || !email.trim()) {
        throw new Error('Please enter a valid email address.')
      }

      await submitNewsletterForm(email.trim())

      form.reset()

      setIsSubmitted(true)

    } catch (error) {

      setSubmitError(

        error instanceof Error ? error.message : 'Something went wrong. Please try again.',

      )

      setIsSubmitted(false)

    } finally {

      setIsSubmitting(false)

    }

  }



  return (

    <footer

      className={`relative z-10 bg-[#f3f2ee] ${

        withOverlapSpacing ? 'pt-20 lg:pt-24' : 'pt-12'

      }`}

    >

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

          <div className="sm:col-span-2 lg:col-span-1">

            <img

              src="/images/Logo Inferno.png"

              alt="Inferno-Roll Shutters logo"

              width={160}

              height={64}

              loading="lazy"

              decoding="async"

              className="h-16 w-auto object-contain"

            />

            <p className="mt-6 text-sm font-semibold text-navy-900">Phone Number:</p>

            <a

              href={`tel:${PHONE.replace(/\D/g, '')}`}

              className="mt-1 inline-block text-sm text-gray-700 underline transition hover:text-inferno-500"

            >

              {PHONE}

            </a>

            <img
              src="/images/RBA_Member_Badge.svg"
              alt="Member of the Resilient Building Alliance"
              width={420}
              height={92}
              loading="lazy"
              decoding="async"
              className="mt-6 block h-auto w-[200px] max-w-full"
            />

          </div>



          <div>

            <h2 className="mb-3 text-sm font-bold text-navy-900">Products &amp; Services</h2>

            <FooterLinkList links={FOOTER_LINKS_PRIMARY} />

          </div>



          <div>

            <h2 className="mb-3 text-sm font-bold text-navy-900">Resources</h2>

            <FooterLinkList links={FOOTER_LINKS_SECONDARY} />

          </div>



          <div>

            <h2 className="mb-3 text-sm font-bold text-navy-900">Company</h2>

            <FooterLinkList links={FOOTER_LINKS_TERTIARY} />

          </div>



          <div>

            <h2 className="text-sm font-bold text-navy-900">Newsletter</h2>

            <p className="mt-2 text-sm text-gray-600">Get updates about our latest news!</p>

            <form className="mt-4 flex" onSubmit={handleNewsletterSubmit}>

              <input

                type="email"

                name="email"

                required

                placeholder="you@example.com"

                disabled={isSubmitting}

                aria-label="Email address for newsletter"

                className="flex-1 rounded-l-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-inferno-500 disabled:opacity-70"

              />

              <button

                type="submit"

                disabled={isSubmitting}

                className="flex items-center justify-center rounded-r-lg bg-inferno-500 px-3 text-white transition hover:bg-inferno-600 disabled:cursor-not-allowed disabled:opacity-70"

                aria-label="Subscribe to newsletter"

              >

                <ArrowRight className="h-4 w-4" />

              </button>

            </form>

            {submitError ? (

              <p className="mt-2 text-xs font-medium text-red-600" role="alert">

                {submitError}

              </p>

            ) : null}

            {isSubmitted ? (

              <p className="mt-2 text-xs font-medium text-green-700">

                Check your email and click the link to confirm your subscription.

              </p>

            ) : null}



            <h2 className="mt-6 text-sm font-bold text-navy-900">Follow Us:</h2>

            <div className="mt-3 flex gap-3">

              {SOCIAL_LINKS.map(({ href, label }) => {

                const Icon = SOCIAL_ICONS[label]

                return (

                  <a

                    key={label}

                    href={href}

                    aria-label={`Follow Inferno-Roll on ${label}`}

                    target="_blank"

                    rel="noopener noreferrer"

                    className="text-gray-600 transition hover:text-inferno-500"

                  >

                    <Icon className="h-4 w-4" />

                  </a>

                )

              })}

            </div>

          </div>

        </div>



        <div className="mt-10 flex flex-wrap justify-end gap-4 border-t border-gray-300 pt-6 text-xs text-gray-500">

          <Link to="/privacy" className="transition hover:text-inferno-500">

            Privacy Policy

          </Link>

          <Link to="/terms-and-conditions" className="transition hover:text-inferno-500">

            Terms &amp; Conditions

          </Link>

        </div>

      </div>

    </footer>

  )

}

