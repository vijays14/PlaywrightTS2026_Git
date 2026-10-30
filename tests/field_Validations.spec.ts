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
     //making it as Data Driven loop to test many fields
     const fieldValidations = [
        {label : 'Country of Residence',error:'Country of Residence is required'},
        {label : 'Title',error:'Title is required'},
        {label : 'First Name',error:'First Name is required'},
        {label : 'Last Name',error:'Last Name is required'},
        {label : 'Date of Birth',error:'Date of Birth is required'},
        {label : 'Date of Joining (dd/mm/yyyy)',error:'Date of Joining is required (dd/mm/yyyy)'},
        {label : 'Email Address',error:'Email Address is required'},
        {label : 'Phone Number',error:'Phone Number is required'},
        {label : 'Preferred Communication Method',error:'Please select a Communication Preference'}
     ]
    
for(const field of fieldValidations){
    console.log("Label - ",field.label);    
    const errorValidation = page.locator('div.mb-3')
   .filter({hasText:field.label})
    .locator('small.text-danger.form-text');
    await expect(errorValidation).toHaveText(field.error);
}
    
//2. Entering incorrect values in each field and Asserting the validation messages

})