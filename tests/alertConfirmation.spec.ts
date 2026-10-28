import { test, expect } from '@playwright/test';
test('Accept Confirmation Alert', async ({ page }) => {
	await page.goto(
        'https://www.playwrightautomation.com/practice.html#section-dialogs'
	);
	page.on('dialog', async dialog => {
    	console.log('Type:', dialog.type());
    	console.log('Message:', dialog.message());
    	expect(dialog.type()).toBe('confirm');
        
// Wait for 3 seconds so the dialog is visible
        await new Promise(resolve => setTimeout(resolve, 3000));
    	await dialog.accept();
	});
	await page.getByRole('button', {
    	name: 'Confirmation Alert'
	}).click();
	await expect(
    	page.getByText('Confirmation result:')
	).toBeVisible(); 
});
