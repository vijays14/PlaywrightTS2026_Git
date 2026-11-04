import{test} from '@playwright/test';

test('Using bounding box method',async({page})=>{

    await page.goto('https://playwright.dev/');

    const element = page.getByRole('link',{name:'Get started'});
    const box = await element.boundingBox();
    console.log(box);

    if(box){
        const x = box.x + box.width/2;
        const y = box.y + box.height/2;
        console.log('X : ',x);
        console.log('Y : ',y);
        await page.mouse.click(x,y);
    }
})