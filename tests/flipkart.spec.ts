import { test, expect } from '@playwright/test';

test('Search product without login on Flipkart', async ({ page }) => {
    await page.goto('https://www.flipkart.com/');
    // Step 1: Wait briefly for the login popup
    await page.waitForTimeout(2000);

     // Step 2: Locate and close the popup
    const closeButton = page.getByRole('button', {
        name: '✕'
    });
    if (await closeButton.isVisible()) {
        await closeButton.click();
        console.log('Login popup closed');
    } else {
        console.log('Close button not found or popup not displayed');
    }
});