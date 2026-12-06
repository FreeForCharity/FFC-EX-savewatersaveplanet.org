'use client'

import React from 'react'
import Link from 'next/link'
import { Heart, Mail } from 'lucide-react'
import {
  DONATION_POLICY_URL,
  DONATION_URL,
  FFC_URL,
  VULNERABILITY_DISCLOSURE_URL,
} from '@/lib/donation'

const policyLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Cookie Policy', href: '/cookie-policy' },
  { name: 'Terms of Service', href: '/terms-of-service' },
  { name: 'Free For Charity Donation Policy', href: DONATION_POLICY_URL, external: true },
  { name: 'Vulnerability Disclosure Policy', href: VULNERABILITY_DISCLOSURE_URL, external: true },
]

const Footer: React.FC = () => {
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="bg-[color:var(--sw-primary-dark)] text-white">
      <div className="sw-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_0.8fr_1fr_1.25fr] gap-10 py-12">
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

        {/* Policies */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">Policies</h3>
          <ul className="space-y-1 text-sm">
            {policyLinks.map((link) => (
              <li key={link.name}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[color:var(--sw-sand)] transition-colors"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="hover:text-[color:var(--sw-sand)] transition-colors"
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => window.openCookiePreferences?.()}
                className="hover:text-[color:var(--sw-sand)] transition-colors underline-offset-2 hover:underline"
              >
                Cookie Preferences
              </button>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
          <a
            href="mailto:savewatersavethearth@gmail.com"
            className="inline-flex items-center gap-2 text-sm hover:text-[color:var(--sw-sand)] transition-colors break-all"
          >
            <Mail className="w-5 h-5 flex-shrink-0" />
            savewatersavethearth@gmail.com
          </a>
          <div className="space-y-2 pt-2">
            <a
              href={DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[color:var(--sw-sand)] px-4 py-2 text-sm font-semibold text-[color:var(--sw-primary-dark)] transition-colors hover:bg-white"
            >
              <Heart className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              Donate to Free For Charity
            </a>
            <p className="text-xs text-white/75 leading-relaxed">
              Free For Charity builds and hosts this website at no cost. Gifts go to Free For
              Charity, not to this project.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/80">
        <p>
          &copy; {currentYear} Saving Water Saves the Planet. Website supported by{' '}
          <a
            href={FFC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[color:var(--sw-sand)]"
          >
            Free For Charity
          </a>
          .
        </p>
      </div>
    </footer>
  )
}

export default Footer
