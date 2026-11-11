import{test,expect} from '@playwright/test';
import { log } from 'node:console';

test('Count frames on the page',async({page})=>{

    await page.goto('https://playwrightautomation.com/practice.html#section-frame-counting');

    //Get all the frames, including the main page
    const allFrames = page.frames();

    //console.log('Total Frames:', allFrames);
    console.log('Count of the Frames : ',allFrames.length);

    //printing each name and url of the frames
    for(const frame of allFrames){
        console.log('Frame URL : ',frame.url());
        console.log('Frame name : ',frame.name());
        
    }
    
    
})