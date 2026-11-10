import {test,expect} from '@playwright/test';

test('Playwrightlab-github.io - nested iframes',async({page})=>{

    await page.goto('https://playwrightlab.github.io/');

    //scroll to the frames and windows section

    const parentFrame = page.frameLocator('');
    const childFrame = parentFrame.frameLocator('')

})