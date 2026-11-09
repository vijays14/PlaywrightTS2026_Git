import { test, expect } from '@playwright/test';

test('Handle Simple Alert', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html#section-dialogs'
    );

    // Listen for browser dialog
    page.on('dialog', async dialog => {

        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());
 expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am an alert box!');

        await dialog.accept();
    });

    // Trigger alert
    await page.getByRole('button', { name: 'Simple Alert' }).click();
});