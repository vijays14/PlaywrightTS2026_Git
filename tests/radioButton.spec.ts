import { test, expect } from '@playwright/test';
test('Wait for success message', async ({ page }) => {
 await page.goto('https://www.playwrightautomation.com/practice.html');
await page.getByLabel('Male',{exact:true}).check();
});
