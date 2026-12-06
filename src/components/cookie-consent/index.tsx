'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'

// This site runs no analytics or advertising trackers, so there is nothing for
// a visitor to opt in to beyond what the site needs to work. The banner tells
// visitors that plainly, records their choice, and gives them the way back to
// it (window.openCookiePreferences, wired to the footer's "Cookie Preferences"
// button). Third-party services this site links to or embeds (Free For
// Charity's Zeffy donation form, the privacy-enhanced YouTube player) set
// their own cookies only when a visitor uses them.
//
// If analytics are ever added, they must load only after a visitor chooses
// "Accept all": check readCookieConsent()?.analytics before loading them.

export const COOKIE_CONSENT_KEY = 'cookie-consent'

export interface CookieConsentChoice {
  necessary: true
  analytics: boolean
  marketing: boolean
  decidedAt: string
}

declare global {
  interface Window {
    openCookiePreferences?: () => void
  }
}

export function readCookieConsent(): CookieConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.marketing === 'boolean'
    ) {
      return parsed as CookieConsentChoice
    }
    return null
  } catch {
    return null
  }
}

function saveCookieConsent(acceptOptional: boolean) {
  const choice: CookieConsentChoice = {
    necessary: true,
    analytics: acceptOptional,
    marketing: acceptOptional,
    decidedAt: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(choice))
  } catch {
    // Storage unavailable (private mode, blocked): the banner simply shows again next visit.
  }
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    window.openCookiePreferences = () => setOpen(true)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!readCookieConsent()) setOpen(true)
    return () => {
      delete window.openCookiePreferences
    }
  }, [])

  const decide = useCallback((acceptOptional: boolean) => {
    saveCookieConsent(acceptOptional)
    setOpen(false)
  }, [])

  if (!open) return null

  return (
    <div
      id="cookie-consent"
      className="cookie-consent fixed bottom-0 left-0 right-0 z-50 border-t-4 border-[color:var(--sw-sand)] bg-white shadow-2xl"
      role="region"
      aria-label="Cookie consent notice"
    >
      <div className="sw-container flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <h2 className="mb-1 text-lg font-bold text-[color:var(--sw-ink)]">
            We value your privacy
          </h2>
          <p className="text-sm text-[color:var(--sw-muted)]">
            This site doesn&apos;t use analytics or advertising cookies. Services we link to, like
            the Free For Charity donation form and YouTube, may set their own cookies when you use
            them. Read our{' '}
            <Link
              href="/cookie-policy"
              className="font-semibold text-[color:var(--sw-primary)] underline"
            >
              Cookie Policy
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[color:var(--sw-primary)] underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto">
          <button
            type="button"
            onClick={() => decide(false)}
            className="whitespace-nowrap rounded-lg bg-[color:var(--sw-paper-alt)] px-6 py-2.5 text-sm font-semibold text-[color:var(--sw-ink)] transition-colors hover:bg-gray-200"
          >
            Decline non-essential
          </button>
          <button
            type="button"
            onClick={() => decide(true)}
            className="whitespace-nowrap rounded-lg bg-[color:var(--sw-primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[color:var(--sw-primary-dark)]"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
