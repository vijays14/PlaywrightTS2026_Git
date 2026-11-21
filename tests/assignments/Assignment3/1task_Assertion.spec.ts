/*
Task 1. toBeVisible()
Use a practice login page.
Open:
https://www.qapractice.com/practice-login-form
Write a test that:
1. Verifies the login form is visible.
2. Verifies the username/email field is visible.
3. Verifies the password field is visible.
4. Verifies the Login button is visible.
Requirement
Use:
await expect(locator).toBeVisible();
Do not use isVisible() for this task.
*/
import {test,expect}from '@playwright/test';
test('toBeVisible_task1',async({page})=>{
    await page.goto('https://www.qapractice.com/practice-login-form');
    //Verifies the login form is visible
    await expect (page.locator('div.shadow-lg.rounded-lg')).toBeVisible();
    //Verifies the username/email field is visible
    await expect(page.getByPlaceholder('Enter your email')).toBeVisible();
    //Verifies the password field is visible.
    await expect(page.getByTestId('login-forgot-password')).toBeVisible();
    //Verifies the Login button is visible.
    await expect(page.getByRole('button',{name:'Sign in'})).toBeVisible();

})