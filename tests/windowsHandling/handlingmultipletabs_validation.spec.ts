import { test, expect } from '@playwright/test';

test('Handle multiple tabs', async ({ page, context }) => {

await page.goto(
'https://playwrightautomation.com/practice.html#section-browser-context-handling'
);

const newPagePromise = context.waitForEvent('page');

await page.locator('#browser-multi-tabs-btn').click();

const newPage = await newPagePromise;

await newPage.waitForLoadState('domcontentloaded');

const allPages = context.pages();
const firstpage = allPages[0]?.url();

console.log('Total pages:', allPages.length);


// Find WebdriverIO page using URL
const webdriverPage = allPages.find(p =>
p.url().toLowerCase().includes('webdriver.io')
);

// Verify page exists
expect(webdriverPage).toBeDefined();

if (!webdriverPage) {
throw new Error('WebdriverIO page was not opened');
}

// Switch to WebdriverIO tab
await webdriverPage.bringToFront();

console.log('WebdriverIO URL:', webdriverPage.url());

// Validate heading
await expect(webdriverPage.locator('h1'))
.toContainText(
'One framework to test every platform your users are on'
);

// Find Selenium page
const seleniumPage = allPages.find(p =>
p.url().toLowerCase().includes('selenium')
);

if (seleniumPage) {
await seleniumPage.bringToFront();
console.log('Selenium URL:', seleniumPage.url());
await expect(seleniumPage.locator('h1'))
.toContainText(
'Automate any browser, from any language.'
);
}

// Close newly opened page
await newPage.close();

console.log('Remaining pages:',
context.pages().length);

});