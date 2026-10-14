//Locator chaining is useful when the same element is appearing multiple times inside the specific section or container

//given example of form may not be a good example.

import { test, expect } from '@playwright/test';
test('Locator chaining example', async ({ page }) => {

    await page.goto('https://vinothqaacademy.com/demo-site/');

    // First locate the form
    //const form = page.locator('form'); -- This is using the css selector
    const form = page.locator('#item-vfb-1');

    // Then locate the First Name input inside that form
    //const firstName = form.locator('input');
    const firstName = form.locator('#vfb-5');

    await firstName.fill('John');

});
