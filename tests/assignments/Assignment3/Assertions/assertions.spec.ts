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
test('Task 6 -Negative Assertion',async({page})=>{
    /*
    Task 6 – Negative Assertion
Verify that an element is not visible.
Use:
await expect(locator).not.toBeVisible();
Find an element that is hidden on the page and verify that it is not visible.
Example
await expect(page.getByText('Some Hidden Message'))
.not.toBeVisible();
*/

await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-showhide');

//Verify the Target Field is visible
await expect(page.getByTestId('showhide-textbox')).toBeVisible();
await expect(page.getByTestId('showhide-state')).toHaveText('visible');

//hide the Target Field
await page.getByTestId('btn-hide-element').click();

//verify the Target field is hidden and the status changed to hidden
await expect(page.getByTestId('showhide-textbox')).not.toBeVisible();
await expect(page.getByTestId('showhide-state')).toHaveText('hidden');

})
test('Task 7 - wrong value assertion',async({page})=>{
/* Task 7 – Wrong Value Challenge
Fill:
student@test.com
into an email field.
Then intentionally verify:
await expect(emailField)
.toHaveValue('admin@test.com');
Observe the failure message.
Question
Why did the assertion fail?
Change it back to the correct expected value.
*/
//Navigating to the website
await page.goto('https://www.qapractice.com/register');

// fill the email id
await page.getByTestId('register-email').fill('student@test.com');

//verify the email field with different email id input and verify the error message
//await expect(page.getByTestId('register-email')).toHaveValue('admin@test.com');

/* Getting the following error
Locator:  getByTestId('register-email')
Expected: "admin@test.com"
Received: "student@test.com"
Timeout:  5000ms
*/
//Now validate the email field with correct value
await expect(page.getByTestId('register-email')).toHaveValue('student@test.com');

})
test('Task 8 - Wrong Text Challenge',async({page})=>{
/* Task 8 – Wrong Text Challenge
Find a button whose text is:
Login
Write:
await expect(loginButton).toHaveText('Submit');
Run the test.
Observe the error.
Then correct the assertion.
*/
//Navigating to the website
await page.goto('https://www.qapractice.com/register');

const registerButton =  page.getByTestId('register-submit');

//We have the Register button - but we will verify it as 'Submit' and see what error occurs
//await expect(registerButton).toHaveText('Submit');
/*
Getting the following error

Error: expect(locator).toHaveText(expected) failed
Locator:  getByTestId('register-submit')
Expected: "Submit"
Received: "Register"
Timeout:  5000ms

*/
//now asserting with the correct field text 'Register'
await expect(registerButton).toHaveText('Register')
})
test('Task 9 - Combining all 3 Assertions',async({page})=>{
/*
Create one complete test that uses all three assertions:
toBeVisible()
=============
Verify the email field is visible.
toHaveValue()
=============
Enter:
student@test.com
and verify the value.
toHaveText()
=============
Verify the Login button contains:
Login
*/
//Navigating to the website
await page.goto('https://www.qapractice.com/register');
//Verify the email field is visible - toBeVisible()
await expect(page.getByTestId('register-email')).toBeVisible()
//Fill the Email id
await page.getByTestId('register-email').fill('student@test.com');
//verify Email field has the entered value - toHaveValue()
await expect(page.getByTestId('register-email')).toHaveValue('student@test.com');
//Fill the password
await page.getByTestId('register-password').fill('Password@12');
//Verify password field has the entered value - toHaveValue()
await expect(page.getByTestId('register-password')).toHaveValue('Password@12');
await page.getByTestId('register-confirm-password').fill('Password@12');
//Verify the Register button has 'Register' text - using toHaveText()
await expect(page.getByTestId('register-submit')).toHaveText('Register');
await page.getByTestId('register-submit').click();

})
