import{test,expect} from '@playwright/test';

test('Mouse Scroll',async({page}) =>{

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //1.Mouse Scroll using mouse wheel

    //scroll down
    await page.mouse.wheel(0,700);

    //scroll up
    await page.mouse.wheel(0,-500)

})