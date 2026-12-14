import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
//Start Trace
await page.context().tracing.start({
screenshots: true,
snapshots: true,
sources: true
});
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').click();
await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').click();
await page.locator('[data-test="password"]').fill('secret_sauce');
await page.locator('[data-test="login-button"]').click();
await expect(page.locator('[data-test="item-4-title-link"] [data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
//Stop Trace  
await page.context().tracing.stop({
path: 'trace.zip'
});

});