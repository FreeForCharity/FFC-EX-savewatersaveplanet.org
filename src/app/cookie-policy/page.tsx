import type { Metadata } from 'next'
import Link from 'next/link'
import CookiePreferencesButton from './CookiePreferencesButton'

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy' },
  title: 'Cookie Policy',
  description: 'How the Saving Water Saves the Planet website uses cookies and similar storage.',
}

export default function CookiePolicy() {
  return (
    <article className="pt-24 md:pt-28 pb-16">
      <header className="sw-wave-bg py-12 md:py-16">
        <div className="mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[color:var(--sw-primary-dark)] mb-3">
            Cookie Policy
          </h1>
          <p className="text-sm text-[color:var(--sw-muted)]">
            <em>Last updated: December 2026</em>
          </p>
        </div>
      </header>
      <div className="mx-auto px-4 max-w-3xl mt-10 sw-prose">
        <p>
          Cookies are small files a website stores in your browser. This page explains what this
          site stores, what the services we link to may store, and how to change your choice.
        </p>

        <h2>What this site stores</h2>
        <p>
          This site does not use analytics, advertising or tracking cookies. The only thing it
          stores is your answer to the cookie notice, kept in your browser&apos;s local storage
          under the name <code>cookie-consent</code>, so the notice doesn&apos;t appear on every
          page. It never leaves your device and expires only when you clear your browser data.
        </p>

        <h2>Third-party services</h2>
        <p>These services may set their own cookies, but only when you use them:</p>
        <ul>
          <li>
            <strong>Zeffy (donations).</strong> The &ldquo;Donate&rdquo; links open a{' '}
            <a href="https://freeforcharity.org" target="_blank" rel="noopener noreferrer">
              Free For Charity
            </a>{' '}
            donation form on zeffy.com. Zeffy uses cookies to process your gift securely.
          </li>
          <li>
            <strong>YouTube.</strong> The video on the home page uses YouTube&apos;s
            privacy-enhanced mode (youtube-nocookie.com). YouTube may set cookies once you press
            play.
          </li>
          <li>
            <strong>Sites we link to.</strong> Any other site you visit from here is governed by its
            own cookie and privacy policies.
          </li>
        </ul>

        <h2>Your choices</h2>
        <p>
          You can change your answer to the cookie notice at any time. You can also block or delete
          cookies in your browser&apos;s settings; this site works without them.
        </p>
        <p>
          <CookiePreferencesButton />
        </p>

        <h2>More information</h2>
        <p>
          See our <Link href="/privacy-policy">Privacy Policy</Link>, or email us at{' '}
          <a href="mailto:savewatersavethearth@gmail.com">savewatersavethearth@gmail.com</a> with
          any questions.
        </p>
      </div>
    </article>
  )
}
