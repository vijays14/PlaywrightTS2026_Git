import { test, expect } from '@playwright/test';
test('Assertion tohaveText', async ({ page }) => {

     await page.goto('https://www.playwrightautomation.com/practice.html');
   
    // Assertion to verify element contain exact text
    await expect(page.locator('#btn-submit-text-inputs')).toHaveText('Submit');
   // Assertion to verify element contain partial text
    await expect(page.locator('#btn-reset-text-inputs')).toHaveText(/Res/); // this regex -- /Res/ to find using the partial text
    await expect(page.locator('#btn-reset-text-inputs')).toHaveText(/reset/i); // this regex - i-> to ignore the case sensitivity-case insensitivity
});
