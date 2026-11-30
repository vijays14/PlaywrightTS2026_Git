/*Task 2 – toHaveText()
Navigate to a page containing visible text.
Verify that an element contains the expected text.
For example:
await expect(page.getByText('Login')).toHaveText('Login');
Create 3 assertions:
1. Verify a heading has the expected text.
2. Verify a button has the expected text.
3. Verify a message has the expected text.
Challenge
Try both:
await expect(locator).toHaveText('Login');
and:
await expect(locator).toContainText('Log');
Observe the difference.
*/
import {test,expect} from '@playwright/test';
test('Task 2 - toHaveText()',async({page})=>{
    

})