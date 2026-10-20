import { test, expect } from '@playwright/test';

test('Keyboard actions', async ({ page }) => {

await page.goto('https://www.playwrightautomation.com/practice.html');

  //-----------KEYBOARD actions Ctrl+A,Ctrl+C & Ctrl+V, Tab ,Enter
  // Find a textbox
  const textinput = page.getByRole('textbox').first();

  // Type text
  await textinput.fill('Playwright');

  // Select all text
  await textinput.press('Control+A');

  // Copy
  await textinput.press('Control+C');

  // Move to another textbox
  const secondInput = page.getByRole('textbox').nth(1);

    // Paste
  await secondInput.press('Control+V');
  await secondInput.type('@mail.com');

  //pasting the copied value to another field
  await page.locator('#address').press('Control+V');
  

  // Verify
  await expect(textinput).toHaveValue('Playwright');

  //-----------KEYBOARD actions Enter and press

  const enterinput = page.getByRole('textbox').first();
  await enterinput.fill('Hello');
  
// Move focus using keyboard - press Tab
  await enterinput.press('Tab');
  await page.keyboard.press('Tab');
  await page.getByTestId('input-address').pressSequentially('A B C D E DD  EE');
  await page.keyboard.press('Enter');
  // the keyboard keyword is used when certain functions are to be applied on the the webpage rather than specific location on the page.

  await page.getByRole('button', { name: 'Submit' }).press('Enter');

  //----Keyboard type-----
  // to take control of the page and get the focus we ll use this focus method
  const input = page.getByRole('textbox').first();
  await input.focus();
  await input.clear();
  await page.keyboard.type('Playwright');

});
