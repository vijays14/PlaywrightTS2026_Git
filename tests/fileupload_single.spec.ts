import { test, expect } from '@playwright/test';
import path from 'path';

test('Upload a single file', async ({ page }) => {
  await page.goto(
    'https://www.playwrightautomation.com/practice.html#section-file-handling'
  );

  // First file input: Single File Upload
  const fileInput = page.locator('input[type="file"]').nth(0);

  await fileInput.setInputFiles({
    name: 'samplefileupload.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('This is a sample file for testing. Its created on the fly and uploaded to the website')
  });

  // Verify that the selected filename appears on the page
  await page.getByText(/Selected File:/).screenshot({path: 'screenshots/upload.png'});
  await expect(page.getByText(/Selected File:/)).toContainText('samplefileupload.txt');

  

    const filepath = path.resolve()

});

