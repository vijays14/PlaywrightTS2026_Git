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
test('Task 10 - Mouse Actions',async({page})=>{
await page.goto('https://playwrightautomation.com/practice.html#section-mouse');

await page.getByRole('heading',{name:'🖱️ Mouse Actions'}).scrollIntoViewIfNeeded();

//right click
await page.getByTestId('btn-context-target').click({button:"right"});
await page.getByTestId('context-menu-delete').click();
await expect(page.)

})