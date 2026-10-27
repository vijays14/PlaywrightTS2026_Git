/*
Objective : 
1. Navigate to the website 'https://vinothqaacademy.com/demo-site/'
2. Mouse hover to the menu 
3. Select an option after hovering to the menu
4. when the selected option opens just assert the opened page with is visible option
*/
import { test, expect } from '@playwright/test';
test('Mouse Hover and selecting an element from the menu example', async ({ page }) => {
    //1. Navigating to the page
    await page.goto('https://vinothqaacademy.com/demo-site/');

    // Hovering to the demo sites menu by hovering
await page.getByText('Demo Sites', { exact: true }).last().hover();

//selecting the practice automation option and asserting that the option it visible and printing the same
await expect(page.getByText('Practice Automation').last()).toBeVisible();
 console.log(await page.getByText('Practice Automation').last().textContent());
    
//Repeating steps 2 to 4 for Cucumber BDD framework option

await page.getByText('Free Complete QA Video Courses').last().hover();
await expect(page.getByRole('link', { name: 'Cucumber BDD Framework' })).toBeVisible();
await page.getByRole('link', { name: 'Cucumber BDD Framework' }).click();
await expect(page.getByRole('heading',{name:'🥒 Cucumber BDD Framework Full Course for Beginners'})).toBeVisible();
const Subtitle = await page.locator('header .subtitle').textContent(); // or page.locator('p.subtitle')
console.log(Subtitle);

//trying a different option from the demo sites menu and picking xpath demo page, then picking a table column data and its respective value
await page.getByText('Demo Sites', { exact: true }).last().hover();
await expect(page.getByRole('link',{name:'XPath Demo Page'}).last()).toBeVisible();
await page.getByRole('link',{name:'XPath Demo Page',exact:true}).last().hover();
await page.getByRole('link',{name:'XPath Demo Page',exact:true}).last().click({force:true});

//Navigating to the x-path demo page and validating the title on the page
await expect(page.getByRole('heading',{name:'XPath Axes Practice Lab'})).toBeVisible();

//Now verify a value in the table - Recent Transactions
await page.locator('#txnTable').isVisible();
const row1 = page.locator('tr:has-text("T1001")');
//getting all the values of the row of transaction id 1
const row1Values = row1.locator('td').allTextContents();
console.log(row1Values);

});