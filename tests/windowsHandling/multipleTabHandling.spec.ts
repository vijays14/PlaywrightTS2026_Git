/* Automate the following scenario:
Open the Multiple Windows practice website.
Verify the main page heading.
Click Here.
Capture the new tab.
Verify that the new tab heading is New Window.
Print the URLs of both pages.
Count the total open pages.
Bring the original page to the foreground.
Close the new tab and verify that only one page remains.
*/
import {test,expect} from '@playwright/test';
test('Multiple Window Handling',async({page,context})=>{

    await page.goto('https://the-internet.herokuapp.com/windows');
    await expect (page.locator('h3')).toHaveText('Opening a new window');

    //Opening the new tab using waitForEvent
    const newTabEvent = context.waitForEvent('page');

    //now clicking the new Tab link
    await page.getByRole('link',{name:'Click Here'}).click();
    const newTab = await newTabEvent;

    //Verify the new tab url
    console.log('Printing the new Tab URL - ', newTab.url());

    //Verify the new tab heading is new window
    await expect(newTab.locator('div.example')).toHaveText('New Window');

    //Printing URL of both the Pages
    console.log('Printing main page URL - ',page.url());
    console.log('Printing new page URL -',newTab.url());

    //Printing total number of pages
    const allPages = context.pages();
    console.log("Total Number of Pages -",allPages.length);

    //Bringing the original page to the front
    await allPages[0]?.bringToFront();
    //close the new page
    await allPages[1]?.close();

    //Update the open pages
    const openpages = context.pages();
    //counting the open page 
    console.log("Printing open pages -",openpages.length);

})