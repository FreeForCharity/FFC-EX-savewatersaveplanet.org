/**
 * Test Configuration for savewatersaveplanet.org
 *
 * Centralized expected values for Playwright tests. Update here when site
 * content changes -- no need to touch each spec.
 */

export const testConfig = {
  /**
   * Copyright Configuration
   * Used in: tests/copyright.spec.ts
   */
  copyright: {
    text: 'Saving Water Saves the Planet',
    searchText: 'Saving Water Saves the Planet',
    linkUrl: 'https://freeforcharity.org',
    linkText: 'Free For Charity',
  },

  /**
   * Logo Configuration
   * Used in: tests/logo.spec.ts and tests/image-loading.spec.ts
   */
  logo: {
    headerAlt: 'Saving Water Saves the Planet',
    navBarAriaLabel: 'Saving Water Saves the Planet home',
  },
}
