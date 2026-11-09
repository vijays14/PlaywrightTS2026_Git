import { test, expect } from '@playwright/test';

test('Read static table', async ({ page }) => {

    await page.goto(
        'https://www.playwrightautomation.com/practice.html#section-table-static'
    );

    const table = page.locator('#section-table-static');

    const rows = table.locator('tbody tr');

    console.log('Number of rows:', await rows.count());

    for (let i = 0; i < await rows.count(); i++) {
        console.log(await rows.nth(i).innerText());

    }
const headers = table.locator('th');


    await expect(headers).toHaveText([
        'Country',
        'Sport',
        'Gold',
        'Silver',
        'Bronze',
        'Total Medals'
    ]);

    // find row containing india

    const indiaRow= rows.filter({hasText: 'India'});
    await expect(indiaRow).toBeVisible();

    // assert data inside country 
    await expect(indiaRow.locator('td').nth(1)).toHaveText('Shooting');
});
