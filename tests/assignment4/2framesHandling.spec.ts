/*
Task 2: Frames Handling
Practice URL: https://the-internet.herokuapp.com/iframe
Tasks:
1. Navigate to the website.
2. Identify the iframe containing the text editor.
3. Use frameLocator() to locate the editor.
4. Clear the existing text inside the editor.
5. Enter "Welcome to Playwright TypeScript".
6. Verify that the entered text is displayed correctly.
7. Locate and validate the heading An iFrame containing the TinyMCE WYSIWYG Editor.
Expected outcome: Interact with elements inside an iframe using Playwright's frame locators.
*/

import {test,expect } from "@playwright/test";

test('2.Frames Handling',async({page})=>{

    //Navigate to the Website
    await page.goto('https://the-internet.herokuapp.com/iframe')

    // find the iframe containing the text editor

    const framePage = page.frameLocator('.tox-edit-area__iframe');

    //Clear the existing text inside the editor

    await framePage.locator('#tinymce').clear();

    const newText = 'Welcome to Playwright TypeScript';

    //Change the text format to Heading 1

    await page.locator('.tox-tbtn__select-label').click();
    await page.getByText('Headings').hover();
    await page.getByTitle('Heading 1').click()

    

    //Enter the new text inside the text area in the iframe

    await framePage.locator('#tinymce').fill(newText);
    
    //Verify the newText is entered in the text area

    await expect(framePage.locator('#tinymce')).toHaveText(newText);

    //Locate and validate the heading 'An iFrame containing the TinyMCE WYSIWYG Editor'

    const expectedTitle = 'An iFrame containing the TinyMCE WYSIWYG Editor';
    const frameTitle = page.getByRole('heading',{level:3});

    await expect(frameTitle).toHaveText(expectedTitle);

    //Add horizontal line inside the frame
    await page.locator('span.tox-mbtn__select-label').nth(3).click()
    await page.getByTitle('Horizontal line').hover();
    await page.getByTitle('Horizontal line').click();

    

    
    




})