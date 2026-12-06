import React from 'react'

// Shared layout for the policy pages, matching the existing Privacy Policy and
// Terms of Service pages.
export default function PolicyPage({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="pt-24 md:pt-28 pb-16">
      <header className="sw-wave-bg py-12 md:py-16">
        <div className="mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[color:var(--sw-primary-dark)] mb-3">
            {title}
          </h1>
          <p className="text-sm text-[color:var(--sw-muted)]">
            <em>Last updated: December 2026</em>
          </p>
        </div>
      </header>
      <div className="mx-auto px-4 max-w-3xl mt-10 sw-prose">{children}</div>
    </article>
  )
}
