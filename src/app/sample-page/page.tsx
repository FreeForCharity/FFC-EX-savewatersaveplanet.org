import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

// The original WordPress site published this guide at /sample-page/. Keep that address working.
export const metadata: Metadata = {
  title: 'Watering Your Tree',
  robots: { index: false, follow: true },
  alternates: { canonical: '/watering-your-tree' },
}

const RedirectPage = () => (
  <article className="pt-32 pb-24 bg-white">
    <meta httpEquiv="refresh" content="0;url=/watering-your-tree" />
    <div className="sw-container text-lg">
      <p>
        This page has moved to{' '}
        <Link href="/watering-your-tree" className="text-[color:var(--sw-primary)] underline">
          Watering Your Tree
        </Link>
        .
      </p>
    </div>
  </article>
)

export default RedirectPage
