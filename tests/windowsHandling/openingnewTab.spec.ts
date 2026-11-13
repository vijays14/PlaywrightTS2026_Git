import {test,expect} from '@playwright/test';

test('Opening new tab',async({context,page})=>{

    await page.goto('https://www.wikipedia.org/');

    //create another tab

    const newtab = await context.newPage();

    await newtab.goto('https://www.microsoft.com/en-us');

    const title = await newtab.locator('h1').first().textContent();
    console.log(title?.trim());

})