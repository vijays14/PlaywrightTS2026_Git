/* Task 6 – Locator Chaining
Using the registration form:
1. Locate the parent form/container.
2. Locate an input inside that container.
3. Locate a button inside that container.
4. Perform an action on the child element.
Example structure:
const form = page.locator('form');
await form.locator('input').first().fill('John');
demonstrate at least two chained locators.
*/
import {test,expect} from '@playwright/test';
test('Task6-Locator Chaining',async({page})=>{
    //Open the website
     await page.goto('https://vinothqaacademy.com/demo-site/');
    //accessing the demo site using hover function
    await page.getByText('Demo Sites').nth(1).hover();
    await page.getByText('Practice Automation').last().hover();
    //open the Registration Form
     await page.getByText('Registration Form').nth(1).hover();
    await page.getByText('Registration Form').nth(1).click({force:true});
    //confirm the opening of the registration form by Asserting the Heading
    await expect(page.getByRole('heading',{name:'Registration Form',exact:true})).toBeVisible();

    //Locate the Parent form/Container
    const parentForm = page.locator('ul.vfb-section.vfb-section-1');
    //Enter first name, Last name - Locate input inside the container
    await parentForm.locator('input[id="vfb-5"]').fill('Derik');
    await parentForm.locator('input[name="vfb-7"]').fill('wood');

    //using type=radio
    await parentForm.locator('input[type="radio"][value="Male"]').check();

    //entering email id
    await parentForm.locator('#vfb-14').fill('derik@mail.com');

    const verificationsection = page.locator('.vfb-section.vfb-section-2');

    const extracteddigit= await verificationsection.locator('.vfb-span').locator('label').textContent();
    console.log(extracteddigit);
    //Extracting the number from the value got from website
    const numberValue = extracteddigit?.match(/\d+/);
    console.log(numberValue[0]);
  
//Filling the verification code
    await verificationsection.locator('#vfb-3').fill(numberValue[0]);

    //click submit to finish the form
    await verificationsection.locator('input[type="submit"]').click();

    await expect(page.locator('div#messageContainer')).toContainText('Registration Form is Successfully Submitted. The Transaction ID :');
    

})