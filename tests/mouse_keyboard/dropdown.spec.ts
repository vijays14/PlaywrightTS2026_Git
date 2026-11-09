import { test, expect } from '@playwright/test';

test('Use SelectOption', async ({ page }) => {
await page.goto('https://vinothqaacademy.com/demo-site/');

//Finding the total number of countries in the drop down

//1. First Method to find the total number of dropdowns in the given webpage
const dropdowncount = await page.locator('select').filter({has:page.locator('option')}).count();
console.log("Total Dropdowns in the Webpage - ",dropdowncount);

//2. Second method to find the total number of dropdowns in the given page
const selectdropdown = page.locator('select');
const totalselectdropdown = await selectdropdown.count();
console.log("Total Select dropdowns from the Page : ",totalselectdropdown);

// finding the number of countries from the dropdown
const countriesdropdown =  selectdropdown.nth(0).locator('option'); //nth(0) - this picks the first select drop down.
const totalCountries = await countriesdropdown.count();
console.log("Total Countries in drop down: ",totalCountries)

//3. Gemini AI option to find the total countries
const countries_List = await page.locator('#vfb-13-country option').allTextContents();
//console.log(countries_List);

//here the CSS selector is using the id(#vfb-13-country), then a space - indicates the descendant and the tag - option to locate
// the countries in the dropdown
const countries_dropdown = await page.locator('#vfb-13-country option').count();

console.log(countries_dropdown);

//getting each country with its index
//0th index is the empty selection for the country
for(let i = 0; i<countries_dropdown;i++){
    console.log(`Country name & index : ${countries_List[i]}` + ` - ${i}`);
}

// country counting code by the instructor
const dropdowns  = await page.locator('select').count();
console.log('total countries:',dropdowns);
const countries = page.locator('select').nth(0).locator('option');
const totalcountries = await countries.count();
console.log(totalcountries);
for(let i =0; i< totalcountries; i++)
{
    const countryName =await countries.nth(i).textContent();
    //console.log(countryName);

    // the ? is used as optional Parameter. the trim () is to cut off the extra spaces. the optional parameter helps when there is a undefined
    // or empty or null value, the trim will not act upon these values.
    console.log(`Index ${i}: ${countryName?.trim()}`);
}

//There are three ways to select the value from the drop down. either by value or label or index as explained below
//Select By Value
await page.locator('#vfb-13-country').selectOption('India');
await expect(page.locator('#vfb-13-country')).toHaveValue('India');

//Select By Label
await page.locator('#vfb-13-country').selectOption({label:'India'});
await expect(page.locator('#vfb-13-country')).toHaveValue('India');

//Select By index
await page.locator('#vfb-13-country').selectOption({index : 49});
await expect(page.locator('#vfb-13-country')).toHaveValue('Dominica');

});
