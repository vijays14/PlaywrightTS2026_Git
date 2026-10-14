import { test, expect } from '@playwright/test';

test('Use checkboxes', async ({ page }) => {

    await page.goto('https://vinothqaacademy.com/demo-site/');

    // ----------Find input using its associated label---------------
    await page.getByRole('textbox', {name: 'First Name  '}).fill('abc');
    await page.getByTestId('vfb-7').fill('lname');
    await page.getByRole('checkbox' , {name: 'Java'}).check(); 
    await page.getByLabel('TestNG').check();
    await page.locator("//input[@type='checkbox' and @value='Functional Testing']").check();
    await page.getByLabel('DevOps').uncheck();
    await expect(page.getByRole('checkbox' , {name: 'DevOps'})).not.toBeChecked();
});
