import { test, expect } from '@playwright/test';
test('Assertion toHaveURL', async ({ page }) => {

     await page.goto('https://playwright.dev/');

await page.getByRole('link',{name:'Get Started'}).click();

     await expect(page).toHaveURL(
        'https://playwright.dev/docs/intro'
    );

    await expect(page.getByRole('heading', { name: 'HTML Test ReportsDirect link' })).toBeVisible();
    
// If you don't want to verify the complete URL, use a regular expression:
// its not working, redo it
await expect(page).toHaveURL(/\/docs\/intro/); 
        
}
);
