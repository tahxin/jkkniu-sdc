import { test, expect } from '@playwright/test';

test.describe('JKKNIU-SDC Institutional Rebrand Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Assuming the dev server runs on 3000
    await page.goto('http://localhost:3000');
  });

  test('Navbar is stable and accessible', async ({ page }) => {
    const nav = page.locator('header');
    await expect(nav).toBeVisible();
    
    // Test for branding within navbar
    await expect(page.locator('header').getByRole('link', { name: /JKKNIU-SDC/i })).toBeVisible();
    
    // Check main navigation links in header
    const navLinks = ['About', 'Committee', 'Events', 'Partners', 'Membership', 'Gallery', 'Blog', 'Contact'];
    for (const link of navLinks) {
      await expect(page.locator('header').getByRole('link', { name: link })).toBeVisible();
    }
  });

  test('Homepage hero institutional tone', async ({ page }) => {
    await expect(page.locator('h1')).toContainText(/Bridge To Excellence/i);
    await expect(page.getByRole('link', { name: /Partner Inquiries/i })).toBeVisible();
  });

  test('Partners page is reachable and conversion-focused', async ({ page }) => {
    await page.getByRole('link', { name: /Partners/i }).click();
    await expect(page).toHaveURL(/.*partners/);
    await expect(page.getByRole('heading', { name: /Corporate Alliances/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Inquire for MoU/i })).toBeVisible();
  });
});