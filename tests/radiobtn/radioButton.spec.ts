import { test, expect } from '@playwright/test';
test('Wait for success message', async ({ page }) => {
 await page.goto('https://www.playwrightautomation.com/practice.html');
await page.getByLabel('Male',{exact:true}).check();
});

/*
what is the diff between using check() and click() for the input type= radio

In Playwright, both check() and click() can be used to select a radio button, but they behave a bit differently under the hood.

Here is the difference and when you should use each:

1. check() (Recommended for Radio Buttons)
What it does: Specifically designed for checkable elements (<input type="checkbox"> and <input type="radio">).

Idempotent: If the radio button is already checked, calling check() will do nothing and won't re-trigger unnecessary events.

Validation: It automatically verifies that the element is actually a checkbox or radio input before performing the action.

TypeScript
// Best practice for selecting a radio button
await page.getByRole('radio', { name: 'Option 1' }).check();
2. click() (General Purpose)
What it does: A general-purpose action that simulates a physical mouse click on the center of the element.

Not Idempotent: If you call click() on a radio button that is already selected, it will still click it again. (Note: Unlike checkboxes, clicking an already-selected radio button usually keeps it selected, but it will re-trigger click/change event listeners).

Usage: Used for buttons, links, dropdowns, or any generic clickable element where check() isn't supported.

TypeScript
// Also works, but is less specific for radio inputs
await page.getByRole('radio', { name: 'Option 1' }).click();

Summary / Best Practice
Always use check() for radio buttons and checkboxes in Playwright. It is more semantically accurate, ensures cleaner test intent, and safely handles elements that might already be selected.
*/