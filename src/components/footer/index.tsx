'use client'

import React from 'react'
import Link from 'next/link'
import { Mail, Heart } from 'lucide-react'
import { DONATE_URL, CONTACT_EMAIL } from '@/lib/donate'
import { openCookieSettings } from '@/lib/consent'
import { MANAGE_THIS_SITE_TEXT, manageThisSiteHref } from '@/lib/manage-this-site'

const policyLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Cookie Policy', href: '/cookie-policy' },
  { name: 'Terms of Service', href: '/terms-of-service' },
  { name: 'Donation Policy', href: '/donation-policy' },
  { name: 'Vulnerability Disclosure', href: '/vulnerability-disclosure-policy' },
  { name: 'Security Acknowledgements', href: '/security-acknowledgements' },
]

const Footer: React.FC = () => {
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="bg-[color:var(--sw-primary-dark)] text-white">
      <div className="sw-container grid grid-cols-1 md:grid-cols-3 gap-10 py-12">
        {/* About blurb */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">Saving Water Saves the Planet</h3>
          <p className="text-sm text-white/85 leading-relaxed">
            A Girl Scout Gold Award project teaching homeowners how to save up to 50% of their
            irrigation water with a simple DIY deep-watering pipe.
          </p>
        </div>

        {/* Quick links */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">Explore</h3>
          <ul className="space-y-1 text-sm">
            {[
              { name: 'Home', href: '/' },
              { name: 'About', href: '/about' },
              { name: 'How to Make Your Own', href: '/how-to-make-your-own' },
              { name: 'Watering Your Tree', href: '/watering-your-tree' },
              { name: 'Contact', href: '/contact' },
            ].map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-[color:var(--sw-sand)] transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm hover:text-[color:var(--sw-sand)] transition-colors break-all"
          >
            <Mail className="w-5 h-5 flex-shrink-0" />
            savewatersavethearth@gmail.com
          </a>
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm hover:text-[color:var(--sw-sand)] transition-colors"
          >
            <Heart className="w-5 h-5 flex-shrink-0" />
            Donate to Free For Charity
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/80 space-y-3">
        <nav aria-label="Policies">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {policyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-[color:var(--sw-sand)] underline-offset-2 hover:underline"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="hover:text-[color:var(--sw-sand)] hover:underline underline-offset-2"
              >
                Cookie Settings
              </button>
            </li>
          </ul>
        </nav>
        <p>
          &copy; {currentYear} Saving Water Saves the Planet. Website supported by{' '}
          <Link
            href="https://freeforcharity.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[color:var(--sw-sand)]"
          >
            Free For Charity
          </Link>
          {manageThisSiteHref() && (
            <>
              {' | '}
              {/* FFC footer standard: "Manage this site" goes to this site's own
                  repository README, which explains how the charity's team edits
                  the site. Keep it when customizing. */}
              <a
                href={manageThisSiteHref() ?? undefined}
                rel="noopener"
                className="underline hover:text-[color:var(--sw-sand)]"
              >
                {MANAGE_THIS_SITE_TEXT}
              </a>
            </>
          )}
          .
        </p>
      </div>
    </footer>
  )
}

export default Footer
