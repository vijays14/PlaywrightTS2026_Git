/* Task 1: Alerts and Dialog Handling
Practice URL: https://the-internet.herokuapp.com/javascript_alerts
Tasks:
1. Open the website using Playwright.
2. Handle the JavaScript alert by accepting it.
3. Handle the confirmation dialog by accepting it.
4. Handle another confirmation dialog by dismissing it.
5. Handle the prompt dialog and enter the text "Playwright Student".
6. Verify the displayed result after each interaction.
7. Use the page.on('dialog') event to handle dialogs.
Expected outcome: Successfully handle alert, confirm, and prompt dialogs and validate their results.
*/

import{test,expect} from '@playwright/test';

test('Task 1 - Alerts and Dialog Handling' ,async({page})=>{

//Navigating to the website
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

})