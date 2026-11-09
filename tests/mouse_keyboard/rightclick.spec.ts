/*
The Context menu option should be available in the DOM eventlistener for specific buttons or elements designed or coded
*/

import { test, expect } from '@playwright/test';

test("Right Click mouse Action", async ({ page }) => {

    await page.goto("https://www.playwrightautomation.com/practice.html");

    let contextmenu: string[] = ['Edit', 'Copy', 'Delete', 'Properties'];

    for (const menu of contextmenu) {
        await page.getByRole('button', { name: "Right Click Me", exact: true }).click({ button: 'right' });
        await page.locator('.ctx-menu-item').filter({ hasText: menu }).click();

        const result = page.getByTestId('context-menu-result');

        await expect(result).toHaveText(menu);
    }

});
