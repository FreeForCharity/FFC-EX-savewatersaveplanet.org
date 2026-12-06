'use client'

export default function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.openCookiePreferences?.()}
      className="rounded-lg bg-[color:var(--sw-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[color:var(--sw-primary-dark)]"
    >
      Change cookie preferences
    </button>
  )
}
