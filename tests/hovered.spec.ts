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
    
//Repeating steps 2 to 4 for different menu options

await page.getByText('Free Complete QA Video Courses').last().hover();
await expect(page.getByRole('link', { name: 'Cucumber BDD Framework' })).toBeVisible();
await page.getByRole('link', { name: 'Cucumber BDD Framework' }).click();

await expect(page.getByRole('heading',{name:'🥒 Cucumber BDD Framework Full Course for Beginners'})).toBeVisible();
const Subtitle = await page.getByText('.header p.subtitle').textContent();
console.log(Subtitle);


});