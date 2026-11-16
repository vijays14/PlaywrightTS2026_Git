/*Task 1 – getByRole() 
Using the Playwright Automation practice site: 
1.  Locate a button using getByRole(). 
2.  Click the button. 
3.  Verify that the expected result is displayed. 
4.  Locate a checkbox using an appropriate role. 
5.  Verify its state using toBeChecked().
*/

import {test,expect} from '@playwright/test';

test("1Task - Testcase for getByRole() method", async({page}) => {

    await page.goto('https://www.playwrightautomation.com/practice.html')

    //1. getbyRole - Button
    await page.getByRole('button',{name:"Show Element",exact:true}).click();
    //verify clicking show element button results in Target state: visible, a text box visible and show element clicked msg
     // checking text box
     await expect(page.getByPlaceholder('I disappear when you click Hide')).toBeVisible();

     //Asserting Target state: visible message appears
     await expect(page.getByTestId('showhide-state')).toHaveText('visible');
     
     //Asserting confirmation message - Show Element clicked — the target is now visible.
        await expect(page.locator('#showhide-log')).toHaveText('Show Element clicked — the target is already visible, so nothing changed.');

    //2.getByRole - checkbox
    const SundayCheck = page.getByRole('checkbox',{name:'Sunday',exact:true});
    await SundayCheck.check();

    await expect(SundayCheck).toBeChecked();

    //Trying another checkbox is checked,unchecked and a
    const tableCheckbox = page.getByTestId('music-row-6').getByRole('checkbox')
    await expect(tableCheckbox).not.toBeChecked();

    //now check the check box inside the table with value Shakira and validate whether its checked now
    await tableCheckbox.check();

    await expect(tableCheckbox).toBeChecked();

})