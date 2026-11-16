/*
Task 2 – getByText()
Using the Vinoth QA Academy site:
Find the Registration Form text using getByText().
Verify that it is visible.
Check what happens if the same text appears more than once.
Resolve the strict-mode violation by making the locator more specific.
page.getByText('Registration Form')
and then a more specific locator such as:
page.getByRole('heading', { name: 'Registration Form' })
*/
import{test,expect} from '@playwright/test';

test('Task2-GetbyText - testcase',async({page}) => {

    await page.goto('https://vinothqaacademy.com');
    
    //using mouse hover finding the registration form page and navigating into it

    await page.getByText('Demo Sites',{exact:true}).last().hover();
    await page.getByText('Practice Automation',{exact:true}).last().hover();
    const registrationform = page.getByText('Registration Form',{exact:true}).last()
    await expect(registrationform).toBeVisible();
    await registrationform.click({force:true});
    //validate the 'Registration form' text
    await expect(page.getByRole('heading',{name: 'Registration Form'})).toBeVisible();
    await expect(page).toHaveURL('https://vinothqaacademy.com/demo-site/');
    
})