import { test, expect } from '@playwright/test';
test('Scroll page using keyboard', async ({ page }) => {
  // Open practice page
  await page.goto('https://www.playwrightautomation.com/practice.html');
  // Verify page is loaded
  await expect(page).toHaveTitle(/Practice/i);
  // Scroll down using keyboard
  await page.keyboard.press('PageDown');
// Wait briefly so we can observe the scrolling
  await page.waitForTimeout(1000);
  // Scroll down again
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(1000);
  // Scroll back up
  await page.keyboard.press('PageUp');
  await page.waitForTimeout(1000);
  // Scroll to the top
  await page.keyboard.press('Home');
  await page.waitForTimeout(1000);
  // Scroll to the bottom
  await page.keyboard.press('End');
});
 
