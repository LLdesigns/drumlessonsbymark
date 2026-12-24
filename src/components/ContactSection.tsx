import { useState, useRef } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { submitWebsiteContactInquiry } from '../lib/contact-inquiry'
import { TextField, Textarea } from './ui'
import {
  STUDIO_EMAIL,
  STUDIO_EMAIL_HREF,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_TEL,
} from '../lib/marketing'

const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false)
  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const handleRecaptchaChange = (value: string | null) => {
    setIsRecaptchaVerified(!!value)
    if (value) {
      setError('')
    }
  }

  const handleRecaptchaExpired = () => {
    setIsRecaptchaVerified(false)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    const form = e.target as HTMLFormElement
    const firstName = (form.querySelector('[name="firstName"]') as HTMLInputElement).value
    const lastName = (form.querySelector('[name="lastName"]') as HTMLInputElement).value
    const email = (form.querySelector('[name="email"]') as HTMLInputElement).value
    const phone = (form.querySelector('[name="phone"]') as HTMLInputElement | null)?.value?.trim()
    const message = (form.querySelector('[name="message"]') as HTMLTextAreaElement).value

    const recaptchaToken = recaptchaRef.current?.getValue()
    if (!recaptchaToken) {
      setError('Please complete the CAPTCHA verification.')
      setIsSubmitting(false)
      return
    }

    try {
      await submitWebsiteContactInquiry({
        firstName,
        lastName,
        email,
        phone: phone || undefined,
        message,
        recaptchaToken,
      })

      setIsSubmitted(true)
      form.reset()
      recaptchaRef.current?.reset()
      setIsRecaptchaVerified(false)
    } catch (err: unknown) {
      console.error('Error submitting message:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to send message. Please try again later.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact-section" className="mkt-section mkt-contact">
      <div className="mkt-wrap mkt-contact__grid">
        <div className="mkt-contact__intro" data-reveal>
          <p className="mkt-kicker">Start here</p>
          <h2>Tell Mark who the lessons are for.</h2>
          <p>
            Share the student’s age, experience, and what they want to play. Mark will follow up
            to talk through the next step.
          </p>
          <dl className="mkt-contact__details">
            <div>
              <dt>Call</dt>
              <dd>
                <a href={STUDIO_PHONE_TEL}>{STUDIO_PHONE_DISPLAY}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={STUDIO_EMAIL_HREF}>{STUDIO_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Lessons</dt>
              <dd>Claremore and Tulsa, Oklahoma</dd>
            </div>
          </dl>
        </div>

        {!isSubmitted ? (
          <form className="mkt-contact__form" onSubmit={handleSubmit} data-reveal>
            <div className="mkt-contact__row">
              <TextField name="firstName" id="firstName" label="First name" required />
              <TextField name="lastName" id="lastName" label="Last name" required />
            </div>
            <TextField name="email" id="email" type="email" label="Email" fullWidth required />
            <TextField name="phone" id="phone" type="tel" label="Phone (optional)" fullWidth />
            <Textarea
              name="message"
              id="message"
              label="What would you like to work on?"
              placeholder="Age, experience, and goals help Mark reply with a useful next step."
              fullWidth
              required
            />
            <div className="mkt-contact__captcha">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey="6LfpRfgrAAAAADKnlAAQ696lz8DB93jBEsx_FHXD"
                theme="dark"
                size="normal"
                onChange={handleRecaptchaChange}
                onExpired={handleRecaptchaExpired}
              />
            </div>
            {error ? (
              <div className="mkt-contact__error" role="alert">
                {error}
              </div>
            ) : null}
            <button
              type="submit"
              className="mkt-btn mkt-btn--gold mkt-btn--wide"
              disabled={isSubmitting || !isRecaptchaVerified}
            >
              {isSubmitting ? 'Sending...' : isRecaptchaVerified ? 'Send message' : 'Complete reCAPTCHA to send'}
            </button>
          </form>
        ) : (
          <div className="mkt-contact__success" role="status">
            Message sent. Mark will follow up soon. Thank you for reaching out.
          </div>
        )}
      </div>
    </section>
  )
}

export default ContactSection
