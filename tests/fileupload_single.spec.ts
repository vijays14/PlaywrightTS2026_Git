import { test, expect } from '@playwright/test';

test('Upload a single file', async ({ page }) => {
  await page.goto(
    'https://www.playwrightautomation.com/practice.html#section-file-handling'
  );

  // First file input: Single File Upload
  const fileInput = page.locator('input[type="file"]').nth(0);

  await fileInput.setInputFiles({
    name: 'sample.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('This is a sample file for testing.')
  });

  // Verify that the selected filename appears on the page
  await expect(page.getByText(/Selected File:/))
    .toContainText('sample.txt');

    const controller = new AbortController();
    const uploadPromise = page.locator('#upload').setInputFiles('test-data/sample.txt',{signal:controller.signal});

    const filepath = p2D.resolve
});

