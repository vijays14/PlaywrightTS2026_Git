/* Task 1: Alerts and Dialog Handling
Practice URL: https://the-internet.herokuapp.com/javascript_alerts
Tasks:
1. Open the website using Playwright.
2. Handle the JavaScript alert by accepting it.
3. Handle the confirmation dialog by accepting it.
4. Handle another confirmation dialog by dismissing it.
5. Handle the prompt dialog and enter the text "Playwright Student".
6. Verify the displayed result after each interaction.
7. Use the page.on('dialog') event to handle dialogs.
Expected outcome: Successfully handle alert, confirm, and prompt dialogs and validate their results.
*/

import { test, expect } from '@playwright/test';

test('Task 1 - Alerts and Dialog Handling', async ({ page }) => {

    //Navigating to the website
    await page.goto('https://demoqa.com/alerts');
    //verify the Title Alerts
    await expect(page.getByRole('heading', { name: 'Alerts' })).toBeVisible();

    //Handle the JS alert by Accepting it
    await expect(page.getByText('Click Button to see alert')).toBeVisible();

    //Prepare the Listener for the alert event - to Accept the dialog
    page.once('dialog',
        async alert => {
            //Capturing the Alert type - it can be prompt, alert, or confirmation
            console.log('Dialog Type :', alert.type());
        expect(alert.type()).toBe('alert')
            //Capturing the message inside the alert
            console.log('Dialog Message :', alert.message());
            expect(alert.message()).toBe('You clicked a button')
            // Accepting the alert 
            await alert.accept();
            
        })
//click the button which triggers the alert
    await page.locator('#alertButton').click();
    


//Handle the confirmation dialog by accepting it.
await expect(page.getByText('On button click, confirm box will appear')).toBeVisible();

//Starting the listener for the event

page.once('dialog',async confirm =>{

    console.log('Confirmation Message:',confirm.message());
    console.log('Confirmation Type:',confirm.type());

    //Accepting the Confirmation message
    await confirm.accept();
}) 
 //Click the confirm box button
    await page.locator('#confirmButton').click();

    //Validate the OK message 
    await expect(page.locator('#confirmResult')).toHaveText('You selected Ok');

//Using the same Confirmation box  to reject the alert
page.once('dialog',async confirm =>{

    console.log('Dismiss Message:',confirm.message());
    console.log('Dismiss Type:',confirm.type());

    //dismiss the Confirmation message
    await confirm.dismiss();
}) 
 //Click the confirm box button
    await page.locator('#confirmButton').click();

    await expect(page.locator('#confirmResult')).toHaveText('You selected Cancel');

//Handle the prompt dialog and enter the text "Playwright Student
await expect(page.getByText('On button click, prompt box will appear')).toBeVisible();

page.once('dialog',async prompt =>{

    console.log('Prompt Message:',prompt.message());
    expect(prompt.message()).toBe("Please enter your name");
    console.log('Prompt Type:',prompt.type());
    expect(prompt.type()).toBe("prompt");

    //Accept the Prompt with a  message
    await prompt.accept("Playwright Student");
}) 
 //Click the Prompt button
    await page.locator('#promtButton').click();

    await expect(page.locator('#promptResult')).toHaveText('You entered Playwright Student');


//Handle the delayed alert
await expect(page.getByText('On button click, alert will appear after 5 seconds')).toBeVisible();

await page.locator('#timerAlertButton').click();

//As the dialog box takes few secs to load, the dialog should be called using waitForEvent()
const delayedAlert = await page.waitForEvent('dialog')

    
    //Checking the Alert message and validate its as given below
    console.log('Alert Message:', delayedAlert.message());
    expect(delayedAlert.message()).toBe('This alert appeared after 5 seconds');

    //Checking the Alert type and validating its an Alert
    console.log('Alert Type:', delayedAlert.type());
    expect(delayedAlert.type()).toBe('alert');
    //Accepting the dialog by accepting it
    await delayedAlert.accept();

    


})