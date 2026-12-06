import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us',
  description: 'Get in touch with the Saving Water Saves the Planet project.',
}

const CONTACT_EMAIL = 'savewatersavethearth@gmail.com'

// The original page had a WordPress contact form, which a static site cannot run.
// The same wording now points to the project's published email address.
const ContactPage = () => {
  return (
    <article className="pt-32 md:pt-40 pb-24 bg-white">
      <div className="sw-container max-w-3xl text-lg leading-relaxed">
        <h1 className="sw-heading mb-10">Contact Us</h1>
        <p className="mb-8">
          Have a question or concern? Email us at{' '}
          <a
            className="text-[color:var(--sw-primary)] hover:underline break-all"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-block bg-[color:var(--sw-slate)] hover:bg-[color:var(--sw-navy)] text-white font-bold uppercase tracking-[0.3em] text-sm px-8 py-4 transition-colors"
        >
          Send Message
        </a>
      </div>
    </article>
  )
}

export default ContactPage
