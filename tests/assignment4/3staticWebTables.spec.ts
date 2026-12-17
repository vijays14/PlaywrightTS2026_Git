/* Task 3: Static Web Tables
Practice URL: https://the-internet.herokuapp.com/tables
Tasks:
1. Navigate to the website.
2. Locate the first table using a CSS locator.
3. Print the total number of rows and columns.
4. Retrieve the names of all employees from the table.
5. Retrieve the email address of a specific employee.
6. Locate the row belonging to a specified employee and print all its cell values.
7. Verify the email address of a selected employee.
8. Identify the employee with the highest due amount.
Expected outcome: Read and validate table data using locators, count(), allTextContents(), and row-specific locators.
*/

import{test,expect} from '@playwright/test'

test('Static Web Tables',async({page})=>{

    //Navigate to the website with Static tables
    await page.goto('https://the-internet.herokuapp.com/tables')

    //Locate the first table using a CSS locator
    const table1 = page.locator('#table1');

    //Counting all the Table Header in Table 1
    const tab1Header = table1.locator('th.header');
    console.log("Total Number of Columns in Table1 : ", await tab1Header.count());
    
    //count all the rows in Table1
    const tab1Rows = table1.locator('tbody tr');
    console.log('Total no of Rows in Table1:',await tab1Rows.count());

    //Retrieve the names of all employees from the table1
console.log (await table1.locator('th.header').allTextContents());



})