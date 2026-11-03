import{test,expect} from '@playwright/test';

test.beforeEach('Opening the webform page',async({page})=>{
     await page.goto('https://www.qapractice.com/practice-forms');

})
//1.Field validation for all the fields in the webform  - by submitting no values
test('Submit the webform Empty and validate the fields',async({page}) =>{
   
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
})
    
//2. Entering incorrect date format in Date of Joining , invalid email format and asserting the validation messages
test('Validating Date of Joining date format',async({page})=>{
//selecting a country from the drop down

await page.locator('[data-testid="forms-country"]').selectOption('Australia');
await expect(page.locator('[data-testid="forms-country"]')).toHaveValue('Australia');

//Selecting Title from the drop down
await page.locator('[data-testid="forms-title"]').selectOption('Prof.');
await expect(page.locator('[data-testid="forms-title"]')).toHaveValue('Prof.');

//Filling first name, Last Name
await page.locator('[data-testid="forms-first-name"]').fill('OZ');
await expect(page.locator('[data-testid="forms-first-name"]')).toHaveValue('OZ');

await page.locator('[data-testid="forms-last-name"]').fill('G');
await expect(page.locator('[data-testid="forms-last-name"]')).toHaveValue('G');

//Choose the date of Birth 
await page.locator('[data-testid="forms-dob"]').fill('1978-02-25');
await expect(page.locator('[data-testid="forms-dob"]')).toHaveValue('1978-02-25');

//fill the email address - invalid format
await page.locator('[data-testid="forms-email"]').fill('ozg@mailin');
await expect(page.locator('[data-testid="forms-email"]')).toHaveValue('ozg@mailin');

//Enter Phone number
await page.locator('[data-testid="forms-phone-code"]').selectOption('+86');
await expect(page.locator('[data-testid="forms-phone-code"]')).toHaveValue('+86');
await page.locator('[data-testid="forms-phone-number"]').fill('923929002');
await expect(page.locator('[data-testid="forms-phone-number"]')).toHaveValue('923929002');

//picking the preferred communication - radio button
await page.locator('[data-testid="forms-comm-phone"]').check();
await expect(page.locator('[data-testid="forms-comm-phone"]')).toBeChecked();

//Date of Joining - entering invalid format and validate the message
await page.locator('[data-testid="forms-doj"]').fill('1978-02-25');
await expect(page.locator('[data-testid="forms-doj"]')).toHaveValue('1978-02-25');

await page.getByRole('button',{name:'Submit'}).click();

const DOJMsg = page.locator('div.mb-3')
   .filter({hasText:'Date of Joining (dd/mm/yyyy)'})
    .locator('small.text-danger.form-text');
    await expect(DOJMsg).toHaveText('Date of Joining format should be dd/mm/yyyy');

    const emailMsg = page.locator('div.mb-3')
   .filter({hasText:'Email Address'})
    .locator('small.text-danger.form-text');
    await expect(emailMsg).toHaveText('Invalid Email Address');

})


