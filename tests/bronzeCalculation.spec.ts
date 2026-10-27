import { test, expect } from '@playwright/test';

test('Calculate Total Bronze medal', async ({ page }) => {

    await page.goto(
        'https://www.playwrightautomation.com/practice.html#section-table-static'
    );

    const table = page.locator('#section-table-static');

    const bronzeColumn =await table.locator('tbody tr td:nth-child(5)').allTextContents();

    console.log(bronzeColumn);
    let bronzeTotal = 0;
for (const value of bronzeColumn){

    bronzeTotal +=Number(value.trim());

}

console.log(bronzeTotal);

 

});

//     const rows = table.locator('tbody tr');

//     console.log('Number of rows:', await rows.count());

//     for (let i = 0; i < await rows.count(); i++) {
//         console.log(await rows.nth(i).innerText());

//     }
// const headers = table.locator('th');


//     await expect(headers).toHaveText([
//         'Country',
//         'Sport',
//         'Gold',
//         'Silver',
//         'Bronze',
//         'Total Medals'
//     ]);


