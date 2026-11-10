import { test, expect } from '@playwright/test';

test('Handle a new browser tab', async ({ page, context }) => {

  // Open the main website
  await page.goto('https://the-internet.herokuapp.com/windows', {
    waitUntil: 'domcontentloaded',
    timeout: 40000
  });

  // Wait for the new tab before clicking
  const newPagePromise = context.waitForEvent('page');

  await page.getByText('Click Here').click();

  // Get the newly opened tab
  const newPage = await newPagePromise;

  // Validate the new tab
  await expect(
    newPage.getByRole('heading', { name: 'New Window' })
  ).toBeVisible();

  console.log('Main page URL:', page.url());
  console.log('New page URL:', newPage.url());
  // Verify heading text
  await expect(newPage.locator('h3')).toHaveText('New Window');

  // Return to the original tab
  await page.bringToFront();
  console.log('Returned to main page');
});
