import { test, expect } from '@playwright/test';

test('Open Google Chrome and navigate to Google', async ({ page }) => {
  // Navigate to Google
  await page.goto('https://www.google.com');

  // Wait for the page to load
  await page.waitForLoadState('networkidle');

  // Verify we're on Google by checking the title
  await expect(page).toHaveTitle(/Google/);

  // Check if the search box is visible
  const searchBox = page.locator('textarea[name="q"]');
  await expect(searchBox).toBeVisible();

  // Take a screenshot
  await page.screenshot({ path: 'google-chrome-homepage.png', fullPage: true });

  console.log('Successfully opened Google Chrome and navigated to Google!');
});