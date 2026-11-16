/* Task 7 – Checkbox
Using a practice website:
1. Locate a checkbox.
2. Check it.
3. Verify it using toBeChecked().
4. Uncheck it.
5. Verify that it is no longer checked.
Expected flow:
await checkbox.check();
await expect(checkbox).toBeChecked();
await checkbox.uncheck();
await expect(checkbox).not.toBeChecked();
*/
import {test,expect} from '@playwright/test';

test('Task7-Checkbox checked-toBeChecked-uncheck',async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html#section-checkboxes');

    //Get the Checkbox location
    const daysCheckBox = page.locator('label.inline-flex.items-center.gap-2.text-sm.text-slate-600');

    //Check the Checkbox of 'Monday'
    await daysCheckBox.getByText('Monday').check();

    //Assert whether the Checkbox of Monday is checked
    await expect(daysCheckBox.getByText('Monday')).toBeChecked();

    //Uncheck the checkbox of Monday
    await daysCheckBox.getByText('Monday').uncheck();

    //Assert whether the checkbox of Monday is unchecked
    await expect(daysCheckBox.getByText('Monday')).not.toBeChecked();
})