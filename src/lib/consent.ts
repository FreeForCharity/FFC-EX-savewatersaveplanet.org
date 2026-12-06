// Cookie consent state for this static site. The only optional cookies come
// from the embedded YouTube video, so "accepted" means the video may load.
export type Consent = 'accepted' | 'declined'

export const CONSENT_KEY = 'sw-cookie-consent'
export const CONSENT_EVENT = 'sw-consent-change'
export const OPEN_SETTINGS_EVENT = 'sw-open-cookie-settings'

export function readConsent(): Consent | null {
  if (typeof window === 'undefined') return null
  try {
    const v = window.localStorage.getItem(CONSENT_KEY)
    return v === 'accepted' || v === 'declined' ? v : null
  } catch {
    return null
  }
}

export function writeConsent(v: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, v)
  } catch {
    // storage blocked: the choice still applies for this page view
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }))
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
