import{test,expect} from '@playwright/test';
/* Task 10 – Real-Time Automation Scenario
Imagine you are testing a Login page.
Your requirements are:
Requirement
Assertion
Email field should be displayed - toBeVisible()
Password field should be displayed - toBeVisible()
Login button should be displayed - toBeVisible()
Email should contain entered email-toHaveValue()
Password should contain entered password-toHaveValue()
Login button should say Login-toHaveText()
Create a complete Playwright test implementing all six validations.
*/

test('Task 10 - Complete Assertion of Login Page',async({page})=>{

    //Navigating to the website
await page.goto('https://www.qapractice.com/practice-login-form')
//Verify that email,password and Login button are visible
await expect(page.getByTestId('login-email')).toBeVisible();
await expect(page.getByTestId('login-password')).toBeVisible();
await expect(page.getByTestId('login-submit')).toBeVisible();

//fill the Emailid, password and verify the entered value using toHaveValue()
await page.getByTestId('login-email').fill('user@premiumbank.com');
await expect(page.getByTestId('login-email')).toHaveValue('user@premiumbank.com');
await page.getByTestId('login-password').fill('Bank@123');
await expect(page.getByTestId('login-password')).toHaveValue('Bank@123');
//check the remember me check box and validate whether its checked
await page.getByTestId('login-remember').check();
await expect(page.getByTestId('login-remember')).toBeChecked();
//Verify forgot Password option visible
await expect(page.getByTestId('login-forgot-password')).toBeVisible();
//Verify the sign in button shows the correct text
await expect(page.getByTestId('login-submit')).toHaveText('Sign in');

//click sign in and confirm the login message
await page.getByTestId('login-submit').click();

//Verify the login success message
await expect(page.getByTestId('login-success')).toHaveText('Login Successful! Welcome to Premium Banking.');


})