//Suppose an application has three tabs open and you want to access a particular one.

import { test, expect } from '@playwright/test';

test('Handle multiple tabs', async ({ page, context }) => {

 await page.goto('https://playwrightautomation.com/practice.html#section-browser-context-handling', {
 waitUntil: 'domcontentloaded',
timeout: 40000
});

const newPagePromise = context.waitForEvent('page');

await page.getByTestId('browser-multi-tabs-btn').click()

const newPage = await newPagePromise;
await newPage.waitForLoadState('domcontentloaded');

//count all the pages opened
const allPages = context.pages();
console.log('Number of Pages opened ', allPages.length);

const firstpage =  allPages[0];

//Access the first page
await firstpage!.bringToFront();
console.log('First Page URL : ',allPages[0]?.url())

//Access the Second page
await allPages[1]!.bringToFront();
console.log('Second Page URL : ', allPages[1]?.url())

//Asserting the title in the second page
await allPages[1]?.waitForLoadState('domcontentloaded');
const SeleniumTitle = await allPages[1]?.locator('h1.d-1').allTextContents();
console.log(SeleniumTitle);
 expect(await allPages[1]?.locator('h1.d-1.fw-bold').allTextContents()).toEqual(SeleniumTitle)

//Access the third page
await allPages[2]?.bringToFront();
console.log('Third Page URL : ',allPages[2]?.url())

//Access the fourth page
await allPages[3]?.bringToFront();
console.log('fourth Page URL : ',allPages[3]?.url())

})
