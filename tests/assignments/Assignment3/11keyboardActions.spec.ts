/*Task 11 – Keyboard Actions
Demonstrate the following:
A. Enter
await input.press('Enter');
B. Tab
await input.press('Tab');
C. Escape
await page.keyboard.press('Escape');
D. Control + A
await page.keyboard.press('Control+A');
E. Backspace
await page.keyboard.press('Backspace');
Create a small scenario where at least three keyboard actions are used.
*/
import{test,expect} from '@playwright/test';
test('Task 11 - Keyboard Actions',async({page})=>{
    await page.goto('https://playwrightautomation.com/practice.html#section-keyboard');

    //1.arrow down and Enter - verify the Text is selected and verify Keyboard action progress
    await page.getByText('Step 1 — Department Selector').isVisible();
    //await page.getByTestId('keyboard-department-selector').focus();
    await page.getByTestId('keyboard-department-selector').press('ArrowDown');
    await page.getByTestId('keyboard-department-selector').press('ArrowDown');
    await page.getByTestId('keyboard-department-selector').press('ArrowDown');
    await page.getByTestId('keyboard-option-datascience').press('Enter');
    //Verify the selected text is visible on the Website
    const department = 'Data Science';
    await expect(page.getByTestId('keyboard-selected-department')).toHaveText(department);
    //Assert Keyboard action Process by validating the Check box tick for Department
    const checkMark = page.locator('li.flex.items-center.gap-2');
    await expect(checkMark.getByTestId('keyboard-progress-department')).toHaveText('☑');

    //2.Press sequentially
    await page.getByText('Step 2 — Secret Key Challenge').scrollIntoViewIfNeeded();
    const key = 'PLAYWRIGHT';
    await page.getByTestId('keyboard-secret-input').pressSequentially(key);
    //validate the success message appears
    await expect(page.getByTestId('keyboard-secret-status')).toHaveText('✓ Secret Key Accepted');
    //Assert Keyboard action Process by validating the Check box tick for Secret key
    await expect(checkMark.getByTestId('keyboard-progress-secret')).toHaveText('☑');

    //3.Copy/Paste Challenge - Ctrl+A --> Ctrl+C --> Tab --> Ctrl+V
    await page.getByText('Step 3 — Copy/Paste Challenge').scrollIntoViewIfNeeded();
    await page.getByTestId('keyboard-copy-source').press('Control+A');
    await page.getByTestId('keyboard-copy-source').press('Control+C');
    await page.getByTestId('keyboard-copy-source').press('Tab');
    await expect(page.getByTestId('keyboard-copy-destination')).toBeFocused();
    await page.getByTestId('keyboard-copy-destination').press('Control+V');
    //validate the text copied success message
    await expect(page.getByTestId('keyboard-copy-status')).toHaveText('✓ Text Copied Successfully');
    //Assert Keyboard action Process by validating the Check box tick for Text copied
    await expect(checkMark.getByTestId('keyboard-progress-copy')).toHaveText('☑');

    //4.Generate Summary
    await page.getByTestId('keyboard-summary-button').click();
    await expect(checkMark.getByTestId('keyboard-progress-summary')).toHaveText('☑');

    //confirm the mission complete message
    await expect(page.getByTestId('keyboard-mission-complete')).toHaveText('🎉 All Keyboard Challenges Completed');

    //Validte the Workflow Result
    await page.getByText('Workflow Result').scrollIntoViewIfNeeded();
    const resultPanel = page.getByTestId('keyboard-summary-panel');
    await expect(resultPanel.locator('#keyboard-summary-department')).toHaveText(department);
await expect(resultPanel.locator('#keyboard-summary-secret')).toHaveText(key);
await expect(resultPanel.locator('#keyboard-summary-copy')).toHaveText('Success');
await expect(page.locator('.font-sans.text-pw-green.font-semibold.text-center.mt-1')).toHaveText('🎉 Keyboard Mission Completed');

})

