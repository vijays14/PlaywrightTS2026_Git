/*Task 2 – toHaveText()
Navigate to a page containing visible text.
Verify that an element contains the expected text.
For example:
await expect(page.getByText('Login')).toHaveText('Login');
Create 3 assertions:
1. Verify a heading has the expected text.
2. Verify a button has the expected text.
3. Verify a message has the expected text.
Challenge
Try both:
await expect(locator).toHaveText('Login');
and:
await expect(locator).toContainText('Log');
Observe the difference.
*/
import {test,expect} from '@playwright/test';
test('Task 2 - toHaveText()',async({page})=>{

await page.goto('https://www.qapractice.com/register');

//Verify a heading has the expected Text
await expect(page.getByRole('heading').last()).toHaveText('Create a New Account');

//verify a button has the expect text

await expect(page.getByRole('button').first()).toHaveText('Register');

//Verify a message has the expected text
await page.getByTestId('register-email').fill('test@mail.com');
await page.getByTestId('register-password').fill('Password@12');
await page.getByTestId('register-confirm-password').fill('Password@12');
await page.getByTestId('register-submit').click();
await expect(page.locator('.card-text')).toHaveText('Your account has been created successfully.');

})
test('Task 3 & 4 - toHaveValue(),Fill + Assertion',async({page})=>{
// Task 3 – toHaveValue()
// Navigate to a page containing input fields.
// Fill an input:
// await page.getByLabel('Email').fill('student@test.com');
// Then verify the value:
// await expect(page.getByLabel('Email'))
// .toHaveValue('student@test.com');
// Requirements
// Verify:
// 1. Email field has the expected value.
// 2. Password field has the expected value.
// 3. Another text field has the expected value.

await page.goto('https://www.qapractice.com/register');
await page.getByTestId('register-email').fill('test@mail.com');
//verify Email field has the expected value.
await expect(page.getByTestId('register-email')).toHaveValue('test@mail.com');
await page.getByTestId('register-password').fill('Password@12');
//Verify password field has the expected value
await expect(page.getByTestId('register-password')).toHaveValue('Password@12');
await page.getByTestId('register-confirm-password').fill('Password@12');
await page.getByTestId('register-submit').click();

})
test('Task 5 -Button Assertion',async({page})=>{
// Task 5 – Button Assertion
// Find a button using a Playwright locator.
// For example:
// const loginButton = page.getByRole('button', { name: 'Login' });
// Verify:
// await expect(loginButton).toBeVisible();
// Then verify its text:
// await expect(loginButton).toHaveText('Login');
// Identify and Analyse:
// What is the difference between:
// toBeVisible()
// and
// toHaveText()

await page.goto('https://www.qapractice.com/practice-login-form');
//finding button using playwright locator
const loginButton = page.getByRole('button',{name:'Sign in'});
//verify its visible
await expect(loginButton).toBeVisible();
//verify its text
await expect(loginButton).toHaveText('Sign in');
//Notes
/*
toBeVisible() - checks whether the element is visible
toHaveText() - checks the element/button has the required text.
*/

})
test('Task 6 - ')
