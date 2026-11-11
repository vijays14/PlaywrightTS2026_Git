//Use page.waitForEvent('popup') when the new page is opened by the current page.

import { test, expect } from '@playwright/test';

test('Handle separate popup page', async ({ page }) => {
  await page.goto('https://demoqa.com/browser-windows');

  // Listen for popup BEFORE clicking
  const popupPromise = page.waitForEvent('popup');

  // Click the New Window button
await page.getByRole('button', {
  name: 'New Window',
  exact: true
}).click();

  // Capture the new page
  const popup = await popupPromise;

  await popup.waitForLoadState('domcontentloaded');

  await popup.setViewportSize( {width: 640,
  height: 480,})

console.log('Parent URL:', page.url());
  console.log('Popup URL:', popup.url());


  // Verify popup content
  await expect(popup.locator('#sampleHeading'))
    .toHaveText('This is a sample page');

  console.log('Popup heading:',
    await popup.locator('#sampleHeading').innerText());

  // Close popup and return to parent
  await popup.close();

  await expect(page).toHaveURL(/browser-windows/);

  console.log('Popup closed; parent page remains open.');
});
