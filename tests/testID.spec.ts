import { test, expect } from '@playwright/test';
test('Use getByTestID', async ({ page }) => {

await page.goto('https://www.playwrightautomation.com/practice.html');
await page.getByTestId('input-name').fill('abc'); 
await page.locator('#email').fill('abc@mail.com');
await expect(page.getByTestId('input-name')).toBeVisible();
await page.getByTestId('btn-submit-text-inputs').click();
});
