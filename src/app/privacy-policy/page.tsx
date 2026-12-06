import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: 'Privacy Policy',
  description: 'Privacy Policy for the Saving Water Saves the Planet website.',
}

export default function PrivacyPolicy() {
  return (
    <article className="pt-24 md:pt-28 pb-16">
      <header className="sw-wave-bg py-12 md:py-16">
        <div className="mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[color:var(--sw-primary-dark)] mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-[color:var(--sw-muted)]">
            <em>Last updated: December 2026</em>
          </p>
        </div>
      </header>
      <div className="mx-auto px-4 max-w-3xl mt-10 sw-prose">
        <p>
          Saving Water Saves the Planet is a small nonprofit project. This site is a static
          informational website -- we don&apos;t run a database, we don&apos;t sell anything, and we
          don&apos;t track you beyond the basic logs that come with web hosting.
        </p>

        <h2>Information we collect</h2>
        <p>
          We do not collect personal information from visitors to this site. If you choose to email
          us at <a href="mailto:savewatersavethearth@gmail.com">savewatersavethearth@gmail.com</a>,
          we receive your email address and any content you send -- and we only use that to reply to
          you.
        </p>

        <h2>Cookies</h2>
        <p>
          This site does not set tracking cookies. The YouTube video on the home page loads only if
          you accept cookies in the banner, because YouTube may set its own cookies. Your choice is
          remembered in your browser&apos;s local storage. Links you click through may also set
          cookies on the destination site. See our <Link href="/cookie-policy">Cookie Policy</Link>{' '}
          for details.
        </p>

        <h2>Donations</h2>
        <p>
          Donate links go to a Zeffy donation form for Free For Charity, which supports this
          website. We don&apos;t receive or store your payment details. Zeffy and Free For Charity
          handle your donation under their own privacy policies; see our{' '}
          <Link href="/donation-policy">Donation Policy</Link>.
        </p>

        <h2>Hosting and analytics</h2>
        <p>
          This site is hosted as static files. Our hosting provider may keep standard server logs
          (IP address, time of request, user agent) for security and reliability. We do not use
          analytics products like Google Analytics.
        </p>

        <h2>Children&apos;s privacy</h2>
        <p>
          Our site is welcoming to readers of all ages. We do not knowingly collect personal
          information from children. If you have any concerns, please email us.
        </p>

        <h2>Questions</h2>
        <p>
          Email us at{' '}
          <a href="mailto:savewatersavethearth@gmail.com">savewatersavethearth@gmail.com</a>{' '}
          anytime.
        </p>
      </div>
    </article>
  )
}
