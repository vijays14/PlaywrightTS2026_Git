import{test,expect} from '@playwright/test';

test('Drag and drop action example',async({page}) =>{

await page.goto('https://www.playwrightautomation.com/practice.html#section-mouse');

//drag and drop mouse action

await page.getByText('Drag & Drop').isVisible();

const location =[
    {city:'rome',country :'italy'},
    {city:'washington',country :'usa'},    
    {city:'paris',country :'france'}
]
for(const item of location){
const source = page.getByTestId(`drag-${item.city}`);
const target = page.getByTestId(`drop-${item.country}`)

await source.dragTo(target);
}

await expect(page.getByTestId('drag-drop-result')).toHaveText('3 / 3');
})