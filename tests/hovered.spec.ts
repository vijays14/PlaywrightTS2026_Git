import { test, expect } from '@playwright/test';
test('Hover-Mouse Hover example', async ({ page }) => {

    await page.goto('https://vinothqaacademy.com/demo-site/');

    await page.getByText('Demo Sites',{exact:true}).last().hover();

    //clicking on an option from the Hover menu
    


});