import {test,expect} from "@playwright/test";

test('Login Test',async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page).toHaveTitle('Swag Labs');
    
    // we can try to get the total number of images so that , we can ensure capturing some of the input from the main page
//Location or path of an element used to identify its location.
})