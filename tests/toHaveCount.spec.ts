import { test, expect } from '@playwright/test';
test('toHaveCount example', async ({ page }) => {

     await page.goto('https://www.playwrightautomation.com/practice.html');

     let checkboxCount = await page.locator('input[type="checkbox"]').count();
     console.log("Total checkboxes : ",checkboxCount);
     
     await expect(
        page.locator('input[type="checkbox"]')
    ).toHaveCount(checkboxCount);

 });
