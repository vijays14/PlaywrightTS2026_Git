import{test,expect} from '@playwright/test';

test('Mouse Scrollinto View if Needed',async({page}) =>{

    await page.goto('https://www.playwrightautomation.com/practice.html');

    /*Steps to follow for Scroll in to view if needed
    1. Locate the element
    2. Scroll into the element if needed
    3. Verify if the element is visible
*/
    //Locate the element
    const element =  page.getByText('Single Random Window',{exact:true});

    //scroll to the element if needed
    await element.scrollIntoViewIfNeeded();

    //verify if the element is visible
    await expect(element).toBeVisible();

})