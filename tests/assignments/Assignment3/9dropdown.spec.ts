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
// Getting the Bootstarp dropdown menu
    await page.getByTestId('bootstrap-dropdown-menu').
})