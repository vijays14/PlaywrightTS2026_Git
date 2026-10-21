import { test, expect } from '@playwright/test';
test('Element state assertions', async ({ page }) => {
    await page.goto(
        'https://www.playwrightautomation.com/practice.html'
    );
    // 1. Enabled
    await expect(page.locator('#btn-reset-text-inputs')).toBeEnabled();
    // 2. Disabled
    await expect(page.locator('#dep-state').first()).toBeDisabled();

    // 3. Checked
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    
    // 4. Editable
    const input = page.locator('input[type="text"]').first();
    await expect(input).toBeEditable();
});
