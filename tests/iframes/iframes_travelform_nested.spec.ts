import {test,expect} from '@playwright/test';

test('Travel form - an iframe inside iframe - nested iframes',async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html#section-frame-single');

    //finding the iframe and assigning the name

    const travelform = page.frameLocator('iframe[name^="feedback-portal"]');
//gettig the elements inside the iframe and applying actions on them
    await travelform.getByTestId('feedback-name').fill('Braxton Doe');
    await travelform.getByPlaceholder('email@example.com').fill('brax@mail.us.en');

    //finding a iframe inside the parent iframe (nested iframe inside a parent iframe)
    const travelpreferences = travelform.frameLocator('iframe[id^="frame-travel-prefs"]');
    //choosing the travel preference
    await travelpreferences.getByLabel(' Adventure').check();

    //submit the form by going back to the parent frame
   await travelform.locator('#btn-submit-enquiry').click();

    //Asserting the Thankyou note

    await expect(travelform.getByTestId('enquiry-success')).toContainText('✅ Thank you for your enquiry.')
    //printing the entire thanksnote
    const confirmationmsg = await travelform.getByTestId('enquiry-success').allTextContents();
    console.log(confirmationmsg);
})