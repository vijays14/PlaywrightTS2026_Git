import { test, expect } from '@playwright/test';
test('Handle native date fields', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html');
    // Date of Birth
    const dob = page.locator('input[type="date"]').nth(0);
    await dob.fill('1995-06-15');
    // Passport Issued Date
    const issuedDate = page.locator('input[type="date"]').nth(1);
    await issuedDate.fill('2024-01-10');
    // Passport Expiry Date
    const expiryDate = page.locator('input[type="date"]').nth(2);
    await expiryDate.fill('2030-01-10');

     // Verify entered dates
    await expect(dob).toHaveValue('1995-06-15');
    await expect(issuedDate).toHaveValue('2024-01-10');
    await expect(expiryDate).toHaveValue('2030-01-10');
    console.log('All date fields were populated'); 
});
