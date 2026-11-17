/*Task 9 – Dropdown
Using a dropdown from the practice site:
Perform:
1. Select by visible text.
2. Verify the selected value.
3. Select another option.
4. Verify the new value.
Example:
await page.locator('select').selectOption({
label: 'India'
});
Then:
await expect(page.locator('select'))
.toHaveValue('India');
Also try selectOption() using the value.
*/
import{test,expect} from '@playwright/test';
test.beforeEach("Open the website and navigate to dropdown section",async({page})=>{
    await page.goto('https://playwrightautomation.com/practice.html#section-dropdowns');

    await page.getByRole('heading',{name:"Dropdowns",exact: true }).isVisible();

})
test('Task 9 - Dropdown selection',async({page})=>{
    
    //static Dropdown
    await page.getByTestId('dropdown-country').selectOption({
        label:'Australia'
    });
    await expect(page.locator('select#country')).toHaveValue('australia');
})
test('Task 9 - Bootstrap Dropdown',async({page})=>{
// Getting the Bootstarp dropdown menu and pick the value
    await page.locator('div.bd-select-trigger').click();
    await page.getByRole('option', {name: 'Network Administrator'}).click();
//assert the dropdown value is available the dropdown box
    await page.locator('p.mt-2.text-sm.text-slate-600').isVisible();
    await expect(page.getByTestId('bootstrap-selected-value')).toHaveText('Network Administrator');
})
test('Task 9 -Searchable Custom Dropdown',async({page})=>{
    await expect(page.getByRole('heading', { name: 'Searchable Custom Dropdown' })).toBeInViewport();
// Getting the Searchable Custom Dropdown
    await page.getByPlaceholder('Type to search skills…').click()
    const customDropdown = page.locator('ul.sd-menu');
    await customDropdown.getByRole('option',{name:'Playwright TypeScript'}).click();
    //Selecting the dropdown options using only the keyboard actions
    await page.getByPlaceholder('Type to search skills…').fill('API Automation');
    await page.getByPlaceholder('Type to search skills…').press('ArrowDown');
    await page.getByPlaceholder('Type to search skills…').press('Enter');
    await page.getByPlaceholder('Type to search skills…').press('Escape');
    await expect(page.getByTestId('searchable-selected-value')).toContainText('Playwright TypeScript, API Automation');
})