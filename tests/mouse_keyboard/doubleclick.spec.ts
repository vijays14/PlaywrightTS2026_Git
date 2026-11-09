import{test,expect} from '@playwright/test';

test('Double click action test',async({page}) =>{

    await page.goto('https://demoqa.com/buttons');

    await page.getByRole('button',{name:'Double Click Me'}).dblclick();

    const resultmsg = await page.locator('#doubleClickMessage').textContent();
    console.log(resultmsg);
    await expect(page.locator('#doubleClickMessage')).toContainText(resultmsg);
})