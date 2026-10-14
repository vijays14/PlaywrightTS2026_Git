import {test,expect} from  '@playwright/test';

test('Demonstrate Multiple Locator matches',async({page})=>{

    //Open ToDoMVC Demo site
    await page.goto('https://demo.playwright.dev/todomvc/');
    

});