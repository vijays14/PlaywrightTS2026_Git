import { test, expect } from '@playwright/test';
test('Use getByLabel', async ({ page }) => {

await page.goto('https://elementalselenium.com/tips');
await page.locator
('//h3[contains(normalize-space(),"69 - Safari Driver")]/ancestor::div[contains(@class,"card")]//button[normalize-space()="BEGINNER"]')
.click();

});