import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Footer from '../../src/components/footer'

expect.extend(toHaveNoViolations)

describe('Footer component', () => {
  it('should render the footer', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('should display the project title heading', () => {
    render(<Footer />)
    expect(
      screen.getByRole('heading', { name: /Saving Water Saves the Planet/i })
    ).toBeInTheDocument()
  })

  it('should display the Explore links section', () => {
    render(<Footer />)
    expect(screen.getByText('Explore')).toBeInTheDocument()
  })

  it('should display the Get in Touch section', () => {
    render(<Footer />)
    expect(screen.getByText('Get in Touch')).toBeInTheDocument()
  })

  it('should have links', () => {
    render(<Footer />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
  })

  it('should display the current year in copyright', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(new RegExp(currentYear.toString()))).toBeInTheDocument()
  })

  it('should have an email contact link', () => {
    render(<Footer />)
    const links = screen.getAllByRole('link')
    const emailLink = links.find((link) => link.getAttribute('href')?.includes('mailto:'))
    expect(emailLink).toBeDefined()
  })

  it('should link every policy page', () => {
    render(<Footer />)
    const hrefs = screen.getAllByRole('link').map((l) => l.getAttribute('href') || '')
    for (const path of ['/privacy-policy', '/cookie-policy', '/terms-of-service']) {
      expect(hrefs).toContain(path)
    }
    expect(hrefs.some((h) => h.includes('free-for-charity-donation-policy'))).toBe(true)
  })

  it('should link to the Free For Charity donation form', () => {
    render(<Footer />)
    const donate = screen.getByRole('link', { name: /Donate to Free For Charity/i })
    expect(donate.getAttribute('href')).toContain('zeffy.com')
  })

  it('should offer a Cookie Preferences button', () => {
    render(<Footer />)
    expect(screen.getByRole('button', { name: /Cookie Preferences/i })).toBeInTheDocument()
  })

  it('should not have accessibility violations', async () => {
    const { container } = render(<Footer />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
