import { test, expect } from '@playwright/test';

test.describe('JKKNIU-SDC Full Site E2E Verification', () => {
  const routes = [
    { path: '/', heading: /The Bridge To Excellence/i },
    { path: '/about', heading: /Our Institution/i },
    { path: '/events', heading: /Events & programs/i },
    { path: '/partners', heading: /Corporate Alliances/i },
    { path: '/membership', heading: /Membership Entry/i },
    { path: '/gallery', heading: /Visual Registry/i },
    { path: '/blog', heading: /Dispatches & Insights/i },
    { path: '/committee', heading: /Executive Committee/i },
    { path: '/contact', heading: /Contact Us/i },
    { path: '/login', heading: /Welcome back/i },
  ];

  for (const route of routes) {
    test(`Route ${route.path} loads and displays correct institutional heading`, async ({ page }) => {
      await page.goto(`http://localhost:3000${route.path}`);
      await expect(page.locator('h1')).toContainText(route.heading);
    });
  }
});