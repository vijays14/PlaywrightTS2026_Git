import { test, expect } from '@playwright/test';

test('Upload files using FileChooser', async ({ page }) => {
  await page.goto(
    'https://www.playwrightautomation.com/practice.html#section-file-handling'
  );

  // Start waiting for the file chooser BEFORE clicking
  const fileChooserPromise = page.waitForEvent('filechooser');
  
 await page.getByRole('button', { name: 'Browse Files' }).click();
 const fileChooser = await fileChooserPromise;

  await fileChooser.setFiles([
    {
      name: 'notes.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Playwright file upload notes')
    },
   
   {  
      name: 'image.png',
      mimeType: 'image/png',
      buffer: Buffer.from('sample image content')
    },

    {  
      name: 'work.pdf',
      mimeType: 'work/pdf',
      buffer: Buffer.from('sample PDF file to test')
    }
  ]);

// using the file path will allow us to send only one file.
   //await fileChooser.setFiles("C:\\Users\\vijay\\Documents\\filechooserupload.txt");


  await expect(page.getByText('File Count: 3')).toBeVisible();

  await expect(page.getByText(/Selected Files:/).nth(1))
    .toContainText('notes.txt');

  await expect(page.getByText(/Selected Files:/).nth(1))
    .toContainText('image.png');
    
await expect(page.getByText(/Selected Files:/).nth(1))
    .toContainText('work.pdf');
});
