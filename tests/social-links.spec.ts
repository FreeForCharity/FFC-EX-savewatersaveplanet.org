import { test, expect } from '@playwright/test'

/**
 * Social Links Tests
 *
 * The original savewatersaveplanet.org (WordPress) footer showed Facebook, X and
 * Instagram icons that linked to "#": the project never published social accounts.
 * The footer must not link to accounts that are not verifiably the project's.
 */

test.describe('Footer Social Links', () => {
  test('should not contain Google+ social link', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('footer a[href*="plus.google.com"]')).toHaveCount(0)
  })

  test('should not link to unverified social media accounts', async ({ page }) => {
    await page.goto('/')
    const socialLinks = page.locator(
      'footer a[href*="facebook.com"], footer a[href*="x.com"], footer a[href*="twitter.com"], footer a[href*="instagram.com"]'
    )
    await expect(socialLinks).toHaveCount(0)
  })
})
