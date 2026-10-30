import{test,expect} from '@playwright/test';

//1.Field validation for all the fields in the webform  - by submitting no values
test('Submit the webform Empty and validate the fields',async({page}) =>{
    await page.goto('https://www.qapractice.com/practice-forms');

    // Click submit on the form without entering any values
    await page.getByTestId('forms-submit').click();

    //validating each field on the form for the validation messages
   const countryMsg = page.locator('div.mb-3')
   .filter({hasText:'Country of Residence'})
    .locator('small.text-danger.form-text');
    await expect(countryMsg).toHaveText('Country of Residence is required');
    

})