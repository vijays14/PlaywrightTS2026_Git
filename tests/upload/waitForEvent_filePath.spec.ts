//choosing file from a given path and upload using waitForEvent(filechooser) method
import {test,expect} from '@playwright/test';
import path from 'path';

test('Upload file from a folder and use WaitForEvent()method',async({page})=>{
    //navigate to the website
    await page.goto('http://playwrightautomation.com/practice.html#section-upload-challenges');

    //before clicking on the browse button we need to get the waitForEvent
        const fileChooserEvent = page.waitForEvent('filechooser');
        //finding the browse button
        await page.getByRole('button',{name:'Browse Files',exact:true}).click();
        const uploadPromise = await fileChooserEvent;

 const filepath1 = path.resolve('test-data/upload/photo234.png')
 const filepath2 = path.resolve('C:\\Users\\vijay\\Downloads\\beautifulsea.jpg')
 const filepath3 = path.resolve('C:\\Users\\vijay\\Documents\\browsefile.txt')
    await uploadPromise.setFiles(
        [filepath1,filepath2,filepath3]);

await expect(page.getByText('File Count: 3')).toBeVisible();
})