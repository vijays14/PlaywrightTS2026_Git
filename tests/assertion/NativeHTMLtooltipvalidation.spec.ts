import { test, expect } from '@playwright/test';

test('Capture email validation message', async ({ page }) => {

  await page.goto('https://www.qapractice.com/practice-forms');
  const email = page.getByTestId('forms-email');

  // Enter an invalid email
  await email.fill('abc');

    // The below steps are for the Application validation messages
  const errorMessages = page.locator('#email-error');

  //await page.getByTestId('forms-submit').click();
  
   // Trigger validation by moving focus away
  //await email.press('Tab');

//await expect(errorMessages).toHaveText('Email must contain an @ symbol.');
  // The  below steps are to find the "Native Browser validaiton messages"
  // Inspect the field's native HTML validation
  const validationMessage = await email.evaluate(
    (element: HTMLInputElement) => element.validationMessage);
/*If the message is a browser-native validation tooltip, it may not exist as a regular DOM element. 
In that case, element.validationMessage is the appropriate way to read it. The exact wording can vary by browser.*/

  console.log('Validation message:', validationMessage);await page.getByTestId('forms-email').click();
  await page.getByTestId('forms-submit').click();
  await page.getByText('Phone Number+1+44+91+61+86+').click();

  // Check whether the browser considers the input invalid
  const isInvalid = await email.evaluate(
    (element: HTMLInputElement) => !element.validity.valid
  );

  expect(isInvalid).toBe(true);
});
