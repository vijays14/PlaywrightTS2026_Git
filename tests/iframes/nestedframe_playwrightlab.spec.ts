import {test,expect} from '@playwright/test';
import { log } from 'console';

test('Playwrightlab-github.io - nested iframes',async({page})=>{

    await page.goto('https://playwrightlab.github.io/');


    //scroll to the frames and windows section

    await page.locator('#framesTitle').scrollIntoViewIfNeeded();

    const parentFrame = page.frameLocator('iframe[data-testid="nested-frames-iframe"]');
    
    const childFrame = parentFrame.frameLocator('iframe[data-testid="inner-frame"]')
const name= 'Hendrick Ford';
const priority = 'High'
const msg ="This message box is inside the child frame and it can be used to write Description.";
    await  expect(childFrame.getByTestId('iframe-title')).toHaveText('iFrame Form');
    await childFrame.getByPlaceholder('Enter your name').fill(name);
    await childFrame.locator('textarea#iframeMessage')
    .fill(msg);
    await childFrame.getByLabel('Priority').selectOption(priority);
    await childFrame.getByLabel('Mark as urgent').check();

    await expect(childFrame.getByTestId('iframe-checkbox')).toBeChecked();

    await childFrame.getByRole('button',{name:'Submit',exact:true}).click();

    const successmsg = `Submitted! Name: ${name}, Priority: ${priority.toLocaleLowerCase()}, Urgent: true, Message:${msg} `;

const recdmsg = await childFrame.getByTestId('iframe-result').allTextContents();
console.log(recdmsg);
})