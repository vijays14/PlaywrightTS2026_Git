import {test,expect} from '@playwright/test';

test('Page Scrolling using Keyboard',async ({page}) =>{
    //Open the practice page
await page.goto('https://www.playwrightautomation.com/practice.html');

//Verify the page is loaded
await expect(page).toHaveTitle(/Practice/i); //Practice Playground · Playwright Automation Practice
// /Practice/i is the regex to find the title contain practice word instead of searching for the entire title.

//scroll down - 3 times

await page.keyboard.down('PageDown');
await page.keyboard.down('PageDown');
await page.keyboard.down('PageDown');


//Assert an element after page down

await expect(page.getByTestId('btn-load-ajax')).toHaveText(/Load AJAX Content/i);

//scroll up - using Page UP
await page.keyboard.down('PageUp');

//Scroll up to End using end keyword
await page.keyboard.press('End');

//Asserting an element from the bottom of the page
await expect(page.getByRole('link',{name:'Terms & Conditions'})).toBeVisible();

//scroll up to Home 
await page.keyboard.press('Home');

//Assert an element at the top of the page
await expect(page.locator('p.pp-module-badge').first()).toHaveText('Module 1');


})