/*Task 3 – CSS Selectors
Using any of the above websites:
Create 5 CSS selectors.
Include examples using:
ID
Class
Attribute
Attribute value
Parent/child relationship
*/
import {test,expect}from '@playwright/test';
test("Task-3-CSS Selectors TestCase",async({page}) =>{

    await page.goto('https://vinothqaacademy.com');

    //select healthcare demo page
    await page.getByText('Demo Sites',{exact:true}).last().hover();
    await page.getByRole('link',{name:'Healthcare Demo Page'}).click();
    await page.locator('h2',{hasText:'Patient Details Form'}).isVisible();

    //1.getting CSS Selector ID
    await page.locator('#patient-name').fill('Josh Craig');    

     //3.getting CSS Selector Attribute
     //await page.locator('input[name="patient-id"]').fill('45678');

     //4.getting CSS Selector Attribute value
     await page.locator('input[value="female"]').check();

      //5.getting CSS Selector Parent/Child Relationship
      await page.locator('.options').locator('input[value="cough"]').check();

     //2.getting CSS Selector Class
    await page.locator('.submit-btn').click()
   
    //Verify the success-message appears

    await expect (page.locator('#success-message')).toHaveText('Patient data is updated successfully');
    
   


})