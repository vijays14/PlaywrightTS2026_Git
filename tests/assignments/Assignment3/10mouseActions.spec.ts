/* Task 10 - Mouse Actions
Using a suitable practice page, demonstrate:
1. Mouse click
2. Double click
3. Right click
4. Hover
5. Mouse down
6. Mouse move
7. Mouse up
Example:
await page.mouse.move(200, 200);
await page.mouse.down();
await page.mouse.move(400, 200);
await page.mouse.up();
understand :
What is the difference between mouse.down() and mouse.up()?
*/
import {test,expect} from '@playwright/test';
import { log } from 'node:console';
test('Task 10 - Mouse Actions',async({page})=>{
await page.goto('https://playwrightautomation.com/practice.html#section-mouse');

await page.getByRole('heading',{name:'🖱️ Mouse Actions'}).scrollIntoViewIfNeeded();

//right click
await page.getByTestId('btn-context-target').click({button:"right"});
await page.getByTestId('context-menu-delete').click();
await expect(page.locator('p.text-xs.text-slate-500.mt-2').getByTestId('context-menu-result')).toHaveText('Delete');

//Hover

await page.getByText('Hover Dropdown').scrollIntoViewIfNeeded();
await page.getByTestId('btn-hover').hover();
await expect(page.getByTestId('hover-item-mobiles',)).toHaveText('Mobiles');
await expect(page.getByTestId('hover-item-laptops')).toHaveText('Laptops');
await expect(page.getByTestId('hover-item-tablets')).toHaveText('Tablets');

//Double click
await page.getByText('Double Click Copy').scrollIntoViewIfNeeded();
await page.getByTestId('btn-dblclick-copy').dblclick();
const sourceField = await page.getByTestId('dblclick-source').inputValue();
console.log(sourceField);
await expect(page.getByTestId('dblclick-target')).toHaveValue(sourceField);

//Mouse Move
await page.getByText('Single Value Slider').scrollIntoViewIfNeeded();
await page.getByTestId('slider-price').press('ArrowRight');
await page.getByTestId('slider-price').press('ArrowRight');
await page.getByTestId('slider-price').press('ArrowRight');
const slidePrice = await page.getByTestId('slider-value').textContent();
console.log(slidePrice);

//Mouse Up and Down
await page.mouse.move(200, 200);
// 2. Press the left mouse button down
await page.mouse.down({clickCount: 10});
// 3. Move the mouse to the target coordinates while holding the button
await page.mouse.move(400, 400, { steps: 10 }); // 'steps' makes the movement smooth
// 4. Release the mouse button
await page.mouse.up({clickCount: 14});

})