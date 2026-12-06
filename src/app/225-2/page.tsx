import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

// The original WordPress site published this guide at /225-2/. Keep that address working.
export const metadata: Metadata = {
  title: 'How to Make Your Own',
  robots: { index: false, follow: true },
  alternates: { canonical: '/how-to-make-your-own' },
}

const RedirectPage = () => (
  <article className="pt-32 pb-24 bg-white">
    <meta httpEquiv="refresh" content="0;url=/how-to-make-your-own" />
    <div className="sw-container text-lg">
      <p>
        This page has moved to{' '}
        <Link href="/how-to-make-your-own" className="text-[color:var(--sw-primary)] underline">
          How to Make Your Own
        </Link>
        .
      </p>
    </div>
  </article>
)

export default RedirectPage
