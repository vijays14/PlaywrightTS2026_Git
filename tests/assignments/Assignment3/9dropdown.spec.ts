/*Task 9 – Dropdown
Using a dropdown from the practice site:
Perform:
1. Select by visible text.
2. Verify the selected value.
3. Select another option.
4. Verify the new value.
Example:
await page.locator('select').selectOption({
label: 'India'
});
Then:
await expect(page.locator('select'))
.toHaveValue('India');
Also try selectOption() using the value.
*/