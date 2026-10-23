import { test, expect } from '@playwright/test';
test('Handle dynamic content', async ({ page }) => {
	await page.goto(
        'https://the-internet.herokuapp.com/dynamic_content'
	);
	// Verify that dynamic content is present
	const dynamicText = page.locator('.large-10');
	await expect(dynamicText.last()).toBeVisible();
	//Each time this text will be different as this is a dynamic element
	console.log("Print the dynamic text :",await (dynamicText.last()).textContent());


});
