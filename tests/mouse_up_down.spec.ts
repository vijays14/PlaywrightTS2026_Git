import {test,expect} from '@playwright/test';
test('Mouse up and down',async({page})=>{

await page.goto('https://paint.js.org');

//Getting a starting point by moving the mouse to a point
await page.mouse.move(250,250);

//press and hold the mouse to start drawing
await page.mouse.down();

//moving the mouse in the given direction
await page.mouse.move(250,500);
await page.mouse.move(500,600);
await page.mouse.move(600,550);
await page.mouse.move(550,250);
})