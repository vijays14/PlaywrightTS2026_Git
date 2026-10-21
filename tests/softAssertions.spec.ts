import { test, expect } from '@playwright/test';

test('soft assertions', async ({ page }) => {
await page.goto(
'https://www.saucedemo.com/'
);

await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();

//validate page heading - incorrect assertion to make it fail
//As we have soft Assertion the failed assertion will be recorded and move on to the rest of the line of Code.
await expect.soft(page.locator('.title')).toHaveText('Productssss');

//validate product name - correct assertion to make it pass.
await expect.soft(page.locator('.inventory_item_name ').first()).toHaveText('Sauce Labs Backpack');

});