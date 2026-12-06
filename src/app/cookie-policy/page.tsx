import type { Metadata } from 'next'
import Link from 'next/link'
import PolicyPage from '@/components/policy-page'
import { CONTACT_EMAIL } from '@/lib/donate'

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy' },
  title: 'Cookie Policy',
  description: 'How the Saving Water Saves the Planet website uses cookies.',
}

export default function CookiePolicy() {
  return (
    <PolicyPage title="Cookie Policy">
      <p>
        Cookies are small files a website stores in your browser. This page explains which ones this
        site uses and how you can control them.
      </p>

      <h2>What this site stores</h2>
      <p>
        This site does not set advertising or analytics cookies. When you answer the cookie banner,
        your browser&apos;s local storage remembers your choice (Accept or Decline) so the banner
        does not appear on every page. That record stays on your device and is never sent to us.
      </p>

      <h2>YouTube video</h2>
      <p>
        The home page includes a video hosted by YouTube, embedded in its privacy-enhanced mode
        (youtube-nocookie.com). YouTube may set cookies when the video loads or plays, so the video
        only loads if you choose Accept. If you decline, you can still watch it on YouTube using the
        link shown in its place. YouTube&apos;s cookies are covered by{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2>Links to other sites</h2>
      <p>
        Links to Lowe&apos;s, Google Slides, Unsplash, Free For Charity and the Zeffy donation form
        open those sites, which may set their own cookies under their own policies.
      </p>

      <h2>Changing your choice</h2>
      <p>
        Use the <strong>Cookie Settings</strong> button at the bottom of any page to change your
        choice at any time. You can also clear this site&apos;s data in your browser settings.
      </p>

      <h2>More information</h2>
      <p>
        See our <Link href="/privacy-policy">Privacy Policy</Link>, or email us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </PolicyPage>
  )
}
