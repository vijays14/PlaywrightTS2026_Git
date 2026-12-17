import{test,expect}from '@playwright/test';
test('My first test', async ({ page }) => {

await page.goto('https://www.saucedemo.com/', { waitUntil: 'load'});

await page.waitForTimeout(2000); // Wait for 2 seconds
await page.waitForLoadState('networkidle'); // Wait for network to be idle

await page.locator('#user-name').waitFor({ state: 'visible' });
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').waitFor({ state: 'visible' });
await page.locator('#password') .fill('secret_sauce');

await page.locator('#login-button').screenshot({
path: 'screenshots/login-button.png'
});
await page.locator('#login-button').click();

await expect(page).toHaveURL(/inventory/);
await page.screenshot({
path: 'screenshots/inventory.png',
fullPage: false,


});

const testinfo = test.info();
console.log(`Running test: ${testinfo.title}`);
console.log(`Test file: ${testinfo.file}`);
console.log(`Test project: ${testinfo.project.name}`);
console.log(`Test retry count: ${testinfo.retry}`);
console.log(`Test status: ${testinfo.status}`);

if (testinfo.status === 'failed') {
await testinfo.attach('screenshot', {
path: 'screenshots/failed.png'
});
}
})
