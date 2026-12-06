import type { Metadata } from 'next'
import PolicyPage from '@/components/policy-page'
import { CONTACT_EMAIL, DONATE_URL } from '@/lib/donate'

export const metadata: Metadata = {
  alternates: { canonical: '/donation-policy' },
  title: 'Donation Policy',
  description: 'Where donations made from the Saving Water Saves the Planet website go.',
}

export default function DonationPolicy() {
  return (
    <PolicyPage title="Donation Policy">
      <h2>Who receives your donation</h2>
      <p>
        Saving Water Saves the Planet is a Girl Scout Gold Award project, not a separately
        registered charity, and it does not accept donations itself. The Donate links on this site
        go to{' '}
        <a href="https://freeforcharity.org" target="_blank" rel="noopener noreferrer">
          Free For Charity
        </a>
        , the 501(c)(3) nonprofit (EIN 46-2471893) that provides this website free of charge.
      </p>

      <h2>How donations are used</h2>
      <p>
        Donations go to Free For Charity&apos;s general fund, which pays for free websites, domains
        and technical support for nonprofits and community projects like this one.
      </p>

      <h2>Processing and receipts</h2>
      <p>
        Donations are processed by{' '}
        <a href={DONATE_URL} target="_blank" rel="noopener noreferrer">
          Zeffy
        </a>
        , a donation platform for nonprofits. Zeffy emails you a receipt. Donations to Free For
        Charity are tax-deductible to the extent allowed by law.
      </p>

      <h2>Refunds and questions</h2>
      <p>
        Questions about a donation, including refund requests, are handled by Free For Charity under
        its{' '}
        <a
          href="https://freeforcharity.org/donation-policy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          donation policy
        </a>
        . For questions about this project, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </PolicyPage>
  )
}
