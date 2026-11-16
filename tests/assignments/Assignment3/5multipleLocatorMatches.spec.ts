/* Task 5 – Multiple Locator Matches
Using the Vinoth QA Academy website:
Find:
page.getByText('Registration Form')
Run an assertion and observe the strict mode violation.
Then solve it using:
.first()
.last()
.nth()
Example:
await page.getByText('Registration Form').first();
await page.getByText('Registration Form').last();
await page.getByText('Registration Form').nth(1);
Question: What is the difference between .first(), .last(), and .nth()?
*/
import {test,expect} from '@playwright/test';

test('Task5-Multiple Locator Matches-using first(), last() and nth()',async({page})=>{

    await page.goto('https://vinothqaacademy.com/demo-site/');
    //accessing the demo site using hover function

    await page.getByText('Demo Sites').nth(1).hover();
    await page.getByText('Practice Automation').last().hover();

    //in the application the Registration form text appears 3 times. we need to click the 2 of 3 link. so we need to use nth(1)
    //to resolve the strict mode violation
    await page.getByText('Registration Form').nth(1).click();

    //Verify the Registration form opens by asserting the Heading
await expect(page.getByRole('heading',{name:'Registration Form',exact:true})).toBeVisible();
    //Assert any checkbox on the Registration form  to confirm the loading of Registration page
    await expect(page.locator('label.vfb-desc').getByText('Course Interested ')).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Selenium WebDriver' })).not.toBeChecked();

    
})

/*The difference between, first() , last() and nth()
first() - gets the first element from the array of matching dom elements
last() - gets the last element from the array of matching dom elements
nth() - helps to get the specific element, by mentioning its position in the array of Matching dom elements

*/
