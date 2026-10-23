import { test, expect } from '@playwright/test';
test('Handle dynamic content', async ({ page }) => {
	await page.goto(
        'https://the-internet.herokuapp.com/dynamic_content'
	);
	// Verify that dynamic content is present
	await expect(page.locator('.large-10 columns')).toBeVisible();
});
