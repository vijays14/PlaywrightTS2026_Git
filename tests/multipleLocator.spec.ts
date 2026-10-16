//This example demonstrate how the multiple matching elements can be handled; How the complex xpath or css selectors can be avoided
import {test,expect} from  '@playwright/test';

test('Demonstrate Multiple Locator matches',async({page})=>{

    //Open ToDoMVC Demo site
    await page.goto('https://demo.playwright.dev/todomvc/');

    // get the location 
    const todobox = page.getByPlaceholder('What needs to be done?');

    //Now add the to do items
    // adding todo item 1
    await todobox.fill('WorkOut');
    await todobox.press('Enter');

    // adding todo item 2
     await todobox.fill('Playwright Coding');
    await todobox.press('Enter');

     // adding todo item 3
     await todobox.fill('Practice Typescript');
    await todobox.press('Enter');

     // adding todo item 4
     await todobox.fill('Playwright Locators');
    await todobox.press('Enter');

    //Multiple Locator Result Example

    //1. Locator Matching multiple Elements
     const todoInput = page.locator('.todo-list li');
     console.log("Number of Matching to-do items : ", await todoInput.count());

    // --------------------------------------------------
    // 2. COUNT()
    // --------------------------------------------------
const todo_count = await todoInput.count()
expect(todo_count).toBe(4);
console.log("Total to-dos : ",todo_count);

});