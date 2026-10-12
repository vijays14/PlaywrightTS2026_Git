import { test, expect } from '@playwright/test';
test('Use getByTestID', async ({ page }) => {

await page.goto('https://www.playwrightautomation.com/practice.html');
await page.getByTestId('input-name').fill('abc'); 
await page.locator('#email').fill('abc@mail.com'); //id
await page.locator('button').click() //tag
await page.locator('[name="email"]') //attributes
await page.locator('[id="email"]') //attributes
await page.locator('[id*="user"]') //id containing text bankuser
await page.locator('[id^="user"]')  // id starting wtih userdetails
await page.locator('[id$="user"]') // id ending with fdgdguser
await page.locator('.user') //using the class

await expect(page.getByTestId('input-name')).toBeVisible();
await page.getByTestId('btn-submit-text-inputs').click();
});
