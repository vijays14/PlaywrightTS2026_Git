/*Task 1 – getByRole() 
Using the Playwright Automation practice site: 
1.  Locate a button using getByRole(). 
2.  Click the button. 
3.  Verify that the expected result is displayed. 
4.  Locate a checkbox using an appropriate role. 
5.  Verify its state using toBeChecked().
*/

import {test,expect} from '@playwright/test';

test("Testcase for getByRole() method", async({page}) => {

    await page.goto('https://www.playwrightautomation.com/practice.html')

    //getbyRole - Button
    await page.getByRole('button',{name:"Show Element",exact:true}).click();
    //verify clicking show element button results in Target state: visible, a text box visible and show element clicked msg
     // checking texxt box
     await expect(page.getByPlaceholder('I disappear when you click Hide')).toBeVisible();

     //Asserting Target state: visible message appears
     await expect(page.getByText('Target state:')).toHaveValue('visible');
     
     //Asserting confirmation message - Show Element clicked — the target is now visible.
        await expect(page.getByRole('paragraph', { name: 'Show Element clicked — the target is now visible.' })).toBeVisible();


})