import { test, expect } from '@playwright/test';

test('Wait for URL example', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.locator('#user-name').fill('standard_user');
	await page.locator('#password').fill('secret_sauce');
	await page.locator('#login-button').click();
	// Wait until inventory page is reached
	await page.waitForURL('**/inventory.html');
	console.log('Current URL:', page.url());
});
