/* Task 12 – Combined Real-World Scenario
Create one complete test that combines multiple concepts.
Scenario
Using a registration/practice website:
1. Open the website.
2. Locate a field using getByRole() or getByLabel().
3. Enter the user's name.
4. Locate another field using CSS.
5. Enter data.
6. Select a radio button.
7. Select a checkbox.
8. Select an option from a dropdown.
9. Use a keyboard action.
10. Use a mouse action.
11. Handle a locator that matches multiple elements using .first(), .last(), or .nth().
12. Add at least 5 assertions.
    1.toBeVisible()
    2.toHaveText()
    3.toHaveValue()
    4.Fill + Assertion
    5.Button Assertion
*/
import { test, expect } from '@playwright/test';
import path from 'node:path';
test('Task 12 - RealScenario - Combined actions', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');
    await page.getByRole('heading', { name: 'Practice Form' }).isVisible();
    await expect(page.getByRole('heading', { name: 'Student Registration Form' })).toBeVisible();

    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Miller');
    await page.locator('#userEmail').fill('johnmiller@mail.com');
    await page.locator('#gender-radio-2').click();
    await page.locator('#userNumber').fill('7049302456');
    //Picking a date 
    //date field
    const datepicker = page.locator('input[id="dateOfBirthInput"]');
    const month = 'May';
    const year = '2014';
    const date = '22'
    await datepicker.click();

    //selecting from the month drop down

    await page.getByRole('combobox').first().selectOption(month);
    //selecting the year
    await page.locator('.react-datepicker__year-select').selectOption(year);
    //Selecting the date
    await page.getByRole('gridcell').filter({ hasText: date }).click();

    //entering the subject details
    const subjectField = page.locator('.subjects-auto-complete__input');
    await subjectField.fill('Commerce');
    await subjectField.press('ArrowDown');
    await subjectField.press('Enter');
    await subjectField.pressSequentially('Arts');
    await subjectField.press('ArrowDown');
    // await subjectField.press('Enter'); 
    // await subjectField.pressSequentially('Maths');
    //  await subjectField.press('ArrowDown');
    // await subjectField.press('Enter');
    // await subjectField.pressSequentially('Computer Science');
    // await subjectField.press('ArrowDown');
    await subjectField.click();
    await subjectField.press('Tab');
    //pick the Hobby
    await page.getByText('Sports').check();

    //Uploading a picture
    const fileinput = page.locator('#uploadPicture');

    const filePath = path.resolve('test-data/upload/photo234.png')

    await fileinput.setInputFiles(filePath);

    await expect(page.locator('#uploadPicture')).toHaveValue("C:\\fakepath\\photo234.png");
    //C:\\fakepath\\photo234.png

    //Current Address
    await page.getByPlaceholder('Current Address').fill('456,Broad street,NY - 56782');

    //Choose the state from drop down
    await page.locator('#state').click();
    await page.getByText('Rajasthan', { exact: true }).click();
    //Verify the state is selected
    await expect(page.locator('#state')).toContainText('Rajasthan');
    await page.locator('#state').press('Tab');
    
   //stateCity-wrapper
    
    //Choose the City from the list
    await expect(page.locator('div#react-select-4-placeholder')).toBeEnabled();
    await page.locator('#city').click();
    await page.getByText('Jaipur', { exact: true }).click();
    await expect(page.locator('#city')).toContainText('Jaipur');
    
    
    //submit the form
    await page.getByRole('button', { name: 'Submit' }).click();

    //Verify the Thanks note window
    await page.locator('div.modal-content').isVisible();
    await page.locator('div').filter({ hasText: 'Thanks for submitting the form' }).nth(3).isVisible();
    await page.getByRole('button', { name: 'Close' }).click();

})
