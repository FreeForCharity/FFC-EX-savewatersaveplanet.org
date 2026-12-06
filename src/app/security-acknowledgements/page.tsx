import type { Metadata } from 'next'
import Link from 'next/link'
import PolicyPage from '@/components/policy-page'

export const metadata: Metadata = {
  alternates: { canonical: '/security-acknowledgements' },
  title: 'Security Acknowledgements',
  description: 'People who have reported security problems with this website.',
}

export default function SecurityAcknowledgements() {
  return (
    <PolicyPage title="Security Acknowledgements">
      <p>
        Thank you to everyone who helps keep this website safe. People who report a valid security
        problem under our{' '}
        <Link href="/vulnerability-disclosure-policy">Vulnerability Disclosure Policy</Link> are
        listed here, with their permission.
      </p>
      <h2>Acknowledgements</h2>
      <p>No reports have been received yet.</p>
    </PolicyPage>
  )
}
