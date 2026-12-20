import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Headphones, Mail, MapPin, Phone } from 'lucide-react'
import { CustomFabricationSection } from '../components/services/CustomFabricationSection'
import { RecaptchaCheckbox, type RecaptchaHandle } from '../components/recaptcha/RecaptchaCheckbox'
import {
  BUSINESS_ADDRESS_LINE,
  EMAIL,
  PHONE,
  PHONE_HREF,
  PUBLIC_BRAND_NAME,
} from '../data/site'
import { RECAPTCHA_VALIDATION_ERROR, formDataToRecord, submitProtectedForm } from '../lib/submitForm'

const inputClassName =
  'w-full rounded-lg border border-transparent bg-[#f4f6f8] px-4 py-3 text-sm text-navy-900 outline-none placeholder:text-gray-400 focus:border-inferno-500 focus:bg-white focus:ring-1 focus:ring-inferno-500'

export function ContactPage() {
  const recaptchaRef = useRef<RecaptchaHandle>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [recaptchaError, setRecaptchaError] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const recaptchaToken = recaptchaRef.current?.getToken()
    if (!recaptchaToken) {
      setRecaptchaError(RECAPTCHA_VALIDATION_ERROR)
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)
    setRecaptchaError(null)

    const form = event.currentTarget
    const payload = formDataToRecord(new FormData(form))

    try {
      await submitProtectedForm('contact', payload, recaptchaToken)
      form.reset()
      recaptchaRef.current?.reset()
      setIsSubmitted(true)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again or call us.',
      )
      setIsSubmitted(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <section className="bg-navy-900 py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 text-sm text-white">
              <Headphones className="h-4 w-4" aria-hidden />
              <span>Contact Us</span>
            </div>

            <h1 className="mt-5 max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Contact Inferno-Roll Shutters
            </h1>
            <div className="mt-4 h-1 w-12 rounded-full bg-inferno-500" aria-hidden />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-300 sm:text-base">
              Have questions about wildfire protection, installation, or pricing? Send us a message
              and our team will get back to you quickly.
            </p>

            <h2 className="mt-8 text-base font-bold text-white">Visit or call</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-inferno-500" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-white">{PUBLIC_BRAND_NAME}</p>
                  <p className="mt-1 text-sm text-gray-300">{BUSINESS_ADDRESS_LINE}</p>
                </div>
              </div>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 shrink-0 text-inferno-500" aria-hidden />
                <p className="text-sm text-gray-300">
                  Phone: <span className="font-semibold text-inferno-400">{PHONE}</span>
                </p>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <Mail className="h-4 w-4 shrink-0 text-inferno-500" aria-hidden />
                <p className="text-sm text-gray-300">
                  Email: <span className="font-semibold text-inferno-400">{EMAIL}</span>
                </p>
              </a>
            </div>
          </div>

          {isSubmitted ? (
            <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
              <h2 className="text-2xl font-bold text-navy-900">Message Received</h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                Thank you! Our team will get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-8 rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              className="rounded-2xl bg-white p-5 shadow-xl sm:p-7"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-navy-900">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-navy-900">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="infernoshutters@gmail.com"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-zip" className="mb-2 block text-sm font-medium text-navy-900">
                  ZIP Code
                </label>
                <input
                  id="contact-zip"
                  name="zipCode"
                  type="text"
                  placeholder="ZIP Code"
                  className={inputClassName}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-navy-900">
                  How we can help?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project..."
                  className={`${inputClassName} resize-none`}
                />
              </div>

              {submitError ? (
                <p className="mt-4 text-sm font-medium text-red-600" role="alert">
                  {submitError}
                </p>
              ) : null}

              {recaptchaError ? (
                <p className="mt-4 text-sm font-medium text-red-600" role="alert">
                  {recaptchaError}
                </p>
              ) : null}

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <RecaptchaCheckbox ref={recaptchaRef} size="compact" />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-inferno-500 px-8 py-3 text-sm font-bold text-white transition hover:bg-inferno-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[9.5rem]"
                >
                  {isSubmitting ? 'Submitting…' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CustomFabricationSection embedded />
        </div>
      </section>
    </main>
  )
}
