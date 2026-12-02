'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Icon from './Icon'
import { FORM_ENDPOINT, OFFER_NAME } from '../data/content'

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' }

const initialFields = { firstName: '', lastName: '', email: '', consent: true }

/**
 * Shared registration form (hero + final CTA), mirroring the
 * gemwealth-holm.com form's rules:
 * - required first/last name, email, valid international phone, consent
 * - honeypot "website" field: bots that fill it get silently dropped
 * - phone auto-detected via ipapi.co, validated with libphonenumber
 * - POSTs JSON {firstName, lastName, email, phone, offerName,
 *   offerWebsite} with the phone in full international format
 */
export default function RegistrationForm({ idPrefix = 'reg', title, subtitle, payRow = true }) {
  const router = useRouter()
  const [fields, setFields] = useState(initialFields)
  const [status, setStatus] = useState(STATUS.idle)
  const [phoneError, setPhoneError] = useState('')
  const honeypotRef = useRef(null)
  const phoneInputRef = useRef(null)
  const itiRef = useRef(null)

  // Code-split: intl-tel-input (with its utils) loads on demand via a
  // dynamic import, so it stays out of the initial JS bundle while the
  // flag + country code still appear as soon as the page renders.
  useEffect(() => {
    if (!phoneInputRef.current) return
    let cancelled = false
    let iti = null
    import('intl-tel-input/intlTelInputWithUtils').then(({ default: intlTelInput }) => {
      if (cancelled || !phoneInputRef.current) return
      iti = intlTelInput(phoneInputRef.current, {
        initialCountry: '', // auto-detect via the lookup below
        separateDialCode: true,
        placeholderNumberPolicy: 'AGGRESSIVE', // country-specific example placeholder
        placeholderNumberType: 'MOBILE',
        // Detect the user's country from their IP. AU is only the fallback.
        // ipwho.is first (CORS-friendly, works on localhost); ipapi.co as
        // backup for when the first service is unavailable.
        initialCountryLookup: () =>
          fetch('https://ipwho.is/')
            .then((r) => r.json())
            .then((d) => (d && d.success && d.country_code) || '')
            .catch(() => '')
            .then((code) => {
              if (code) return code
              return fetch('https://ipapi.co/json/')
                .then((r) => r.json())
                .then((d) => d.country_code || 'au')
                .catch(() => 'au')
            }),
      })
      itiRef.current = iti
      // Order the country selector as: flag → dial code → dropdown arrow.
      const container = phoneInputRef.current.closest('.iti')
      const arrow = container?.querySelector('.iti__arrow')
      const selectedCountry = container?.querySelector('.iti__selected-country')
      if (arrow && selectedCountry) selectedCountry.appendChild(arrow)
    })
    return () => {
      cancelled = true
      iti?.destroy()
      itiRef.current = null
    }
  }, [])

  const setField = (name) => (e) =>
    setFields((f) => ({
      ...f,
      [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Honeypot condition: silently drop submissions from bots.
    if (honeypotRef.current?.value) return

    // Phone condition: must be a valid number for the selected country.
    const iti = itiRef.current
    const phone = iti?.getNumber()
    if (!phone || !iti?.isValidNumber()) {
      setPhoneError('Please enter a valid phone number')
      return
    }
    setPhoneError('')

    setStatus(STATUS.loading)
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName,
          lastName: fields.lastName,
          email: fields.email,
          phone,
          offerName: OFFER_NAME,
          // Page the form was submitted from (no hash or query params).
          offerWebsite: `${window.location.origin}${window.location.pathname}`,
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus(STATUS.success)
      setFields(initialFields)
      iti?.setNumber('')
      router.push('/thank-you')
    } catch {
      // Endpoint rate-limits to 3 attempts / 5 min per IP.
      setStatus(STATUS.error)
    }
  }

  if (status === STATUS.success) {
    return (
      <div className="form-card" data-reveal>
        <div className="form-success" role="status">
          Thanks! Your registration has been received. Our team will be in touch shortly.
        </div>
      </div>
    )
  }

  return (
    <div className="form-card" data-reveal>
      {title && <h2>{title}</h2>}
      {subtitle && <p>{subtitle}</p>}
      <form onSubmit={handleSubmit}>
        {/* Honeypot - hidden from real users, bots fill it and get dropped */}
        <input
          ref={honeypotRef}
          className="visually-hidden"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="contact-form__row">
          <label className="contact-form__field">
            <span>First Name *</span>
            <input
              id={`${idPrefix}-first`}
              type="text"
              name="first_name"
              placeholder="John"
              autoComplete="given-name"
              value={fields.firstName}
              onChange={setField('firstName')}
              required
            />
          </label>
          <label className="contact-form__field">
            <span>Last Name *</span>
            <input
              id={`${idPrefix}-last`}
              type="text"
              name="last_name"
              placeholder="Doe"
              autoComplete="family-name"
              value={fields.lastName}
              onChange={setField('lastName')}
              required
            />
          </label>
        </div>

        <label className="contact-form__field">
          <span>Email Address *</span>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={fields.email}
            onChange={setField('email')}
            required
          />
        </label>

        <div className="contact-form__field">
          <span>Phone Number *</span>
          <div className="phone-iti">
            <input
              ref={phoneInputRef}
              id={`${idPrefix}-phone`}
              type="tel"
              name="phone"
              autoComplete="tel"
              aria-label="Phone number"
              required
            />
          </div>
          {phoneError && <span className="phone-error">{phoneError}</span>}
        </div>

        <label className="contact-form__consent">
          <input
            type="checkbox"
            name="reg-consent"
            checked={fields.consent}
            onChange={setField('consent')}
            required
          />
          <span>
            I agree to the <Link href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</Link> and
            understand how my information will be used. *
          </span>
        </label>

        {status === STATUS.error && (
          <div className="form-error" role="alert">
            Something went wrong on our end. Please try again in a moment.
          </div>
        )}

        <button className="btn btn--amber btn--block" type="submit" disabled={status === STATUS.loading}>
          {status === STATUS.loading ? 'Submitting…' : 'Create my account'}
        </button>
        <p className="form-trust">
          <Icon name="lock" size={13} strokeWidth={2.2} />
          Your details are protected with 256-bit SSL encryption
        </p>
      </form>

      {payRow && (
        <div className="pay-row" aria-label="Accepted payment methods">
        <span className="pay" title="VISA">
          <svg width="44" height="14" viewBox="0 0 44 14" aria-hidden="true">
            <text x="0" y="11" fontSize="13" fontWeight="800" fontStyle="italic" fill="#1a1f71">
              VISA
            </text>
          </svg>
        </span>
        <span className="pay" title="Mastercard">
          <svg width="30" height="19" viewBox="0 0 34 20" aria-hidden="true">
            <circle cx="13" cy="10" r="9" fill="#eb001b" />
            <circle cx="21" cy="10" r="9" fill="#f79e1b" fillOpacity="0.92" />
          </svg>
        </span>
        <span className="pay" title="PayPal">
          <svg width="52" height="14" viewBox="0 0 52 14" aria-hidden="true">
            <text x="0" y="11" fontSize="13" fontWeight="800" fontStyle="italic" fill="#003087">
              PayPal
            </text>
          </svg>
        </span>
        <span className="pay" title="Bank Transfer">
          <svg width="20" height="17" viewBox="0 0 24 24" fill="none" stroke="#4a4564" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9l9-6 9 6" />
            <path d="M4 10v8M8 10v8M12 10v8M16 10v8M20 10v8" />
            <path d="M2 20h20" />
          </svg>
        </span>
        </div>
      )}
    </div>
  )
}
