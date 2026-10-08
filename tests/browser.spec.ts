import {test,expect, chromium} from "@playwright/test";


test.describe("Login scenarios with browser, context and page",()=>{

    //using the browser fixture
test("Login with browser",async({})=>{

    const browser = await chromium.launch();
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();

    await page1.goto("http://google.com/");
    await page1.locator("#logo").isVisible();
   console.log(
    await page1.locator("#logo").inputValue()
   );

})    
//using context fixture

test('Login context',async({context})=>{

    const pg = await context.newPage();

    await pg.goto("https://www.saucedemo.com/");
    await pg.locator('#user-name').fill('standard_user');
    await pg.locator('#password').fill('secret_sauce');
    await pg.locator('#login-button').click();

    await expect(pg).toHaveURL(/inventory/);
    await expect(pg).toHaveTitle('Swag Labs');
   
})

//using the page fixture
test('Login page',async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page).toHaveTitle('Swag Labs');
   
})

})