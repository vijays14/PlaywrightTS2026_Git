//This example demonstrate how the multiple matching elements can be handled; How the complex xpath or css selectors can be avoided
import {test,expect} from  '@playwright/test';

test('Demonstrate Multiple Locator matches',async({page})=>{

    //Open ToDoMVC Demo site
    await page.goto('https://demo.playwright.dev/todomvc/');

    // get the location 
    const todobox = page.getByPlaceholder('What needs to be done?');

    let items:string[]= ["WorkOut","Playwright Coding","Practice Typescript","Playwright Locators"];
    //Now add the to-do items
const itemCount = 4;
    // adding todo item 1
   
    await todobox.fill(items[0]);
    await todobox.press('Enter');

    // adding todo item 2
    
     await todobox.fill(items[1]);
    await todobox.press('Enter');

     // adding todo item 3
     
     await todobox.fill(items[2]);
    await todobox.press('Enter');

     // adding todo item 4
     
     await todobox.fill(items[3]);
    await todobox.press('Enter');

    //Multiple Locator Result Example

    //1. Locator Matching multiple Elements
     const todoInput = page.locator('.todo-list li');
     console.log("Number of Matching to-do items : ", await todoInput.count());

    // --------------------------------------------------
    // 2. COUNT()
    // --------------------------------------------------
const todo_count = await todoInput.count()
expect(todo_count).toBe(itemCount);
console.log("Total to-dos : ",todo_count);

//-------------------------------------------------------
// 3. nth() - finding the locator matching elements and retrieving its content to assert with input
// Printing First to-do item and asserting the value
console.log(await todoInput.nth(0).textContent());
//Writing like the below will throw "Error: strict mode violation: getByTestId('todo-title') resolved to 4 elements:"
// ---- await expect(page.getByTestId('todo-title')).toContainText(item1)---

// correcting the Strict mode violation by calling the locator using the nth() option

await expect(page.getByTestId('todo-title').nth(0)).toContainText(items[0])

//Printing each to-do item and asserting the value
for (let i=0;i< todo_count;i++){
console.log(await todoInput.nth(i).textContent());
await expect(page.getByTestId('todo-title').nth(i)).toContainText(items[i])
}


//------4. Learning First() and Last() options to locate the elements which are appearing many times
console.log(
await expect(page.getByTestId('todo-title').first()).toContainText(items[0])
);

console.log(
await expect(page.getByTestId('todo-title').last()).toContainText(items[3]));


//--- 5. Strict Mode Demonstration
const multipleLocators = page.getByTestId('todo-title');

//await expect(multipleLocators).toContainText(items[1]);

//--6. Solution to Multiple Locators
await expect(multipleLocators.nth(1)).toContainText(items[1]);

await expect(multipleLocators.last()).toContainText(items[3]);

});