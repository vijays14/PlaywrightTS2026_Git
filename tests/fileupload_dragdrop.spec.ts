import{test,expect} from '@playwright/test';
import path from 'path';

test('Drag and dropping file for upload',async({page})=>{

    await page.goto('https://www.dropzone.dev');

    //locate file input
    const fileInput = page.locator('input[type="file"]');

    //upload an existing file from windows

    await fileInput.setInputFiles()

})

