'use client'

import React from 'react'
import Link from 'next/link'
import { OPEN_SETTINGS_EVENT, readConsent, writeConsent, type Consent } from '@/lib/consent'

// Shown on first visit until the visitor chooses. Re-opened from the footer's
// "Cookie Settings" button.
const CookieConsent: React.FC = () => {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (readConsent() === null) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
  }, [])

  const choose = (v: Consent) => {
    writeConsent(v)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      id="cookie-consent"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 p-4"
    >
      <div className="mx-auto max-w-4xl bg-white text-[#222] shadow-2xl rounded-md border border-[#e8e3c9] p-5 md:flex md:items-center md:gap-6">
        <p className="text-sm leading-relaxed mb-4 md:mb-0 flex-1">
          We use only the cookies this site needs to work. The YouTube video on our home page can
          set cookies from YouTube, so it loads only if you accept. Read our{' '}
          <Link href="/cookie-policy" className="text-[color:var(--sw-primary)] underline">
            Cookie Policy
          </Link>{' '}
          and{' '}
          <Link href="/privacy-policy" className="text-[color:var(--sw-primary)] underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={() => choose('declined')}
            className="px-5 py-2 text-sm font-semibold border border-[color:var(--sw-slate)] text-[color:var(--sw-slate)] hover:bg-gray-100"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="px-5 py-2 text-sm font-semibold bg-[color:var(--sw-slate)] hover:bg-[color:var(--sw-navy)] text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
