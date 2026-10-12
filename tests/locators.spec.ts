import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link',{name:'Get started'}).click();
  await page.getByRole('button',{name:'Search'}).click();


//getByText
await page.goto('https://vinothqaacademy.com/demo-site/');
await expect(page.getByText('Registration Form').nth(2)).toBeVisible();


//Get by Label

await page.goto('https://vinothqaacademy.com/demo-site/');



})