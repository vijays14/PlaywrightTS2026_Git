import { test, expect } from '@playwright/test';

test('Use SelectOption', async ({ page }) => {
await page.goto('https://vinothqaacademy.com/demo-site/');

//Finding the total number of countries in the drop down

const countrycount = await page.locator('select').filter({has:page.locator('option')}).count();
console.log(countrycount);


const selectdropdown = page.locator('select');
const totalselectdropdown = await selectdropdown.count();
console.log("Total Select dropdowns from the Page : ",totalselectdropdown);

const countriesdropdown =  page.locator('select').nth(0).locator('option');
const totalCountries = await countriesdropdown.count();
console.log("Total Countries in drop down: ",totalCountries)

//Gemini option
const totalOptions = await page.locator('#vfb-13-country option').count();
console.log(totalOptions);

//There are three ways to select the value from the drop down. either by value or label or index as explained below
//Select By Value
await page.locator('#vfb-13-country').selectOption('India');
await expect(page.locator('#vfb-13-country')).toHaveValue('India');

//Select By Label
await page.locator('#vfb-13-country').selectOption({label:'India'});
await expect(page.locator('#vfb-13-country')).toHaveValue('India');

//Select By index
await page.locator('#vfb-13-country').selectOption({index : 2});
await expect(page.locator('#vfb-13-country')).toHaveValue('Albania');


// const countrydropdown = page.locator('select').filter({
//     has:page.locator('option')
// });

// const dropdown  = await page.locator('select').count();
// console.log('total countries:',dropdowns);
// const country = page.locator('select').nth(0).locator('option');
// const totalcountries = await countries.count();
// console.log(totalcountries);
// for(let i =0; i< totalcountries; i++)
// {
//     const countryName =await countries.nth(i).textContent();
//     console.log(countryName);
//     console.log(`Index ${i}: ${countryName?.trim()}`);
// }


});
