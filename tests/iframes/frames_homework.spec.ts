/*Student practice assignment
Using the same Frames & Embedded Content practice page, 
complete these tasks:
1)Print the total number of frames on the page.
2)Print each frame's URL and name.
3)Identify the payment gateway iframe.
4)Fill in the cardholder name and verify its value.
5)Fill in the card number and expiry fields.
6)Locate the nested iframe inside its parent frame.
7)Interact with the travel preference dropdown inside the nested iframe.
8)Find the dynamically loaded complaint form and verify its success message after submission.*/

import {test,expect} from '@playwright/test';
import { log } from 'node:console';

test('iframe -Student Practice Assignment',async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-frame-counting');

    //2.printing total number of frames on the page

    const totalFrames = page.frames();

    console.log("Total number of frames on the page - ",totalFrames.length);

    //2. Printing each frames URL and Name

    for(const frame of totalFrames){
    
        console.log("Name of the Frames - ", frame.name());

        console.log("URL of the Frame -",frame.url());

    }

    //3.Finding the Payment Iframe and fill the cardholdername and details

    const paymentform = page.frameLocator('#frame-payment-82');
    await page.getByRole('heading', { name: 'Payment Gateway Frame' }).scrollIntoViewIfNeeded();

    //4 & 5 Enter the card holdername and card number details
    await paymentform.getByTestId('card-holder').fill("ALEX JOHNSON");
    await paymentform.locator('#card-number').fill('5555 5555 5555 4444');
    await paymentform.getByTestId('expiry-date').fill('08/28');
    await paymentform.getByLabel('cvv').fill('456');

    await paymentform.getByTestId('btn-pay-now').click();

    //asserting the cardholder name
    await expect(paymentform.getByTestId('card-holder')).toHaveValue('ALEX JOHNSON');

    //Verify the payment status
    await page.getByText('Payment Result',{exact:true}).isVisible();
     expect(await page.locator('span#payment-status-display').textContent()).toEqual(await page.locator('p.font-medium text-pw-red').textContent());
    await expect(page.locator('span#payment-status-display')).toHaveText('Insufficient Balance');
    await expect(page.locator('span#payment-balance-display')).toHaveText('₹120');
    await expect(page.locator('span#payment-result-display')).toHaveText('Payment Failed');

    //6.finding the  Parent iframe and child iframe assigning the name

    const parentIframe = page.frameLocator('iframe[name^="feedback-portal"]');
//getting the elements inside the iframe and applying actions on them
    await parentIframe.getByTestId('feedback-name').fill('Braxton Doe');
    await parentIframe.getByPlaceholder('email@example.com').fill('brax@mail.us.en');

    //7.finding a iframe inside the parent iframe (nested iframe inside a parent iframe)
    const childFrame = parentIframe.frameLocator('iframe[id^="frame-travel-prefs"]');
    //choosing the travel preference
    await childFrame.getByLabel(' Business').check();

    //submit the form by going back to the parent frame
   await parentIframe.locator('#btn-submit-enquiry').click();

    //Asserting the Thankyou note

    await expect(parentIframe.getByTestId('enquiry-success')).toContainText('✅ Thank you for your enquiry.')
    //printing the entire thanksnote
    const confirmationmsg = await parentIframe.getByTestId('enquiry-success').allTextContents();
    console.log(confirmationmsg);

    //8. Find the dynamically loaded complaint form and verify its success message after submission

    await page.getByText('Dynamic Frame',{exact:true}).scrollIntoViewIfNeeded();
    await page.getByRole('button',{name:'Load Complaint Form',exact:true}).click()
    await page.getByRole('button',{name:'Reload Complaint Form',exact:true}).isEnabled();

    const complaintform = page.frameLocator('#frame-support');
    await expect(complaintform.locator('.wh',{hasText:'Complaint Form'})).toBeVisible()
    //interacting with the complaint form

    await complaintform.getByLabel('Phone Number *').fill('+17069034567');
    await complaintform.getByLabel('Issue Type').selectOption('Cancellation');
    await complaintform
    .getByLabel('Message (optional)')
    .fill('This is to request a cancellation of the Travel booking done for a business Purpose.Send the refund details along with the cancellation confirmation.');
    await complaintform.getByTestId('btn-send').click();

    //Verify the confirmation message from the complaintform
  await expect (complaintform.getByTestId('support-confirmation')).toContainText('✓ Complaint Submitted Successfully')

    const complaintsuccessmsg = await complaintform.getByTestId('support-confirmation').textContent();
    console.log(complaintsuccessmsg);
    

})