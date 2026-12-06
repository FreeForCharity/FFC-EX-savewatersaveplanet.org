import React from 'react'
import { DONATE_URL } from '@/lib/donate'

// The original had a WordPress contact form here. A static site cannot run that form,
// so the same card now opens an email to the project's published address.
const GetInTouch: React.FC = () => {
  return (
    <section
      id="contact"
      className="pt-6 pb-40"
      style={{ background: 'linear-gradient(rgb(255, 255, 255) 50%, rgb(21, 31, 51) 50%)' }}
    >
      <div className="sw-container">
        <div className="bg-white rounded-md shadow-2xl px-6 py-14 md:px-28 text-center">
          <h2 className="text-4xl mb-6">Get In Touch</h2>
          <div className="w-20 h-[3px] bg-[color:var(--sw-orange)] mx-auto mb-10" />
          <p className="text-lg mb-8">
            Have a question or concern? Email us at{' '}
            <a
              className="text-[color:var(--sw-primary)] hover:underline break-all"
              href="mailto:savewatersavethearth@gmail.com"
            >
              savewatersavethearth@gmail.com
            </a>
            .
          </p>
          <a
            href="mailto:savewatersavethearth@gmail.com"
            className="inline-block bg-[color:var(--sw-slate)] hover:bg-[color:var(--sw-navy)] text-white font-bold uppercase tracking-[0.3em] text-sm px-8 py-4 transition-colors"
          >
            Email Us
          </a>
          <p className="text-base mt-12 mb-6">
            Want to help? This website is supported by Free For Charity, a 501(c)(3) nonprofit that
            builds free websites for charities and community projects like this one.
          </p>
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[color:var(--sw-orange)] hover:brightness-95 text-[color:var(--sw-navy)] font-bold uppercase tracking-[0.3em] text-sm px-8 py-4 transition"
          >
            Donate
          </a>
        </div>
      </div>
    </section>
  )
}

export default GetInTouch
