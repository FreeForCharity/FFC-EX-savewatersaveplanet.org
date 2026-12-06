import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us',
  description:
    'About the Saving Water Saves the Planet project -- a Girl Scout Gold Award initiative teaching homeowners to save water with DIY deep-watering pipes.',
}

// Text carried over verbatim from the original WordPress "About Us" page.
const AboutPage = () => {
  return (
    <article className="pt-32 md:pt-40 pb-24 bg-white">
      <div className="sw-container max-w-3xl">
        <h1 className="sw-heading mb-10">About Us</h1>
        <p className="text-lg leading-relaxed">
          I&rsquo;m a girl scout senior who started this non-profit project as my Gold Award.
          It&rsquo;s purpose is to help homeowners save their backyard water up to 50% by creating a
          simple homemade irrigation system.
        </p>
      </div>
    </article>
  )
}

export default AboutPage
