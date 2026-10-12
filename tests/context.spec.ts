import { test, expect } from '@playwright/test';

test('Multiple contexts and multiple pages', async ({ browser }) => {
    // -----------------------------
    // CONTEXT 1 - User 1
    // -----------------------------
    const context1 = await browser.newContext();

    const page1 = await context1.newPage();
    const page2 = await context1.newPage();

    // Page 1 - Login
    await page1.goto('https://www.saucedemo.com/');

    await page1.locator('#user-name').fill('standard_user');
    await page1.locator('#password').fill('secret_sauce');
    await page1.locator('#login-button').click();
 await expect(page1).toHaveURL(/inventory/);

    console.log('User 1 logged in');

    // Page 2 belongs to the SAME context
    await page2.goto('https://www.saucedemo.com/inventory.html');

    console.log('User 1 Page 2 title:',
        await page2.title()
    );
 // -----------------------------
    // CONTEXT 2 - User 2
    // -----------------------------
    const context2 = await browser.newContext();

    const page3 = await context2.newPage();
    const page4 = await context2.newPage();
     // Page 3 - Login
    await page3.goto('https://www.saucedemo.com/');

    await page3.locator('#user-name').fill('problem_user');
    await page3.locator('#password').fill('secret_sauce');
    await page3.locator('#login-button').click();

    await expect(page3).toHaveURL(/inventory/);

    console.log('User 2 logged in');

    // Page 4 belongs to Context 2
    await page4.goto('https://www.saucedemo.com/inventory.html');

    console.log('User 2 Page 4 title:',
        await page4.title()
    );


    // Close contexts
    await context1.close();
    await context2.close();
});

