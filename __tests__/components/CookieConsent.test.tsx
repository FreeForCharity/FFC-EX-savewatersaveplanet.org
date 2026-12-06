import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import CookieConsent, { COOKIE_CONSENT_KEY } from '../../src/components/cookie-consent'

expect.extend(toHaveNoViolations)

describe('CookieConsent component', () => {
  beforeEach(() => window.localStorage.clear())

  it('shows the notice on a first visit', () => {
    render(<CookieConsent />)
    expect(screen.getByRole('region', { name: /cookie consent/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Cookie Policy/i })).toHaveAttribute(
      'href',
      '/cookie-policy'
    )
  })

  it('records "Decline non-essential" and hides the notice', () => {
    render(<CookieConsent />)
    fireEvent.click(screen.getByRole('button', { name: /Decline non-essential/i }))
    expect(screen.queryByRole('region', { name: /cookie consent/i })).not.toBeInTheDocument()
    const saved = JSON.parse(window.localStorage.getItem(COOKIE_CONSENT_KEY) || '{}')
    expect(saved.analytics).toBe(false)
    expect(saved.marketing).toBe(false)
  })

  it('records "Accept all"', () => {
    render(<CookieConsent />)
    fireEvent.click(screen.getByRole('button', { name: /Accept all/i }))
    const saved = JSON.parse(window.localStorage.getItem(COOKIE_CONSENT_KEY) || '{}')
    expect(saved.analytics).toBe(true)
  })

  it('stays hidden once a choice is saved, and reopens from window.openCookiePreferences', () => {
    window.localStorage.setItem(
      COOKIE_CONSENT_KEY,
      JSON.stringify({ necessary: true, analytics: false, marketing: false, decidedAt: 'x' })
    )
    render(<CookieConsent />)
    expect(screen.queryByRole('region', { name: /cookie consent/i })).not.toBeInTheDocument()
    act(() => window.openCookiePreferences?.())
    expect(screen.getByRole('region', { name: /cookie consent/i })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CookieConsent />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
