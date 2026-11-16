/* Task 8 – Radio Button
1. Locate two radio buttons.
2. Select one.
3. Verify it is checked.
4. Verify the other radio button is not checked.
Example:
await maleRadio.check();
await expect(maleRadio).toBeChecked();
await expect(femaleRadio).not.toBeChecked();
*/
import{test,expect} from '@playwright/test';

test('Task8-Radio button check',async({page})=>{

    await page.goto("https://playwrightautomation.com/practice.html#section-radios");

    await page.getByRole('heading', { name: 'Radio Buttons' }).scrollIntoViewIfNeeded();

    //select the female radio button
    await page.getByTestId('radio-female').check();

    //Verify that the female radio button is checked
    await expect(page.getByTestId('radio-female')).toBeChecked();

    //Verify that the male and non binary radio buttons are not checked
    await expect(page.getByTestId('radio-nonbinary')).not.toBeChecked();
    await expect(page.getByTestId('radio-male')).not.toBeChecked();
})