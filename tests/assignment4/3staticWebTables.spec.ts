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

import { test, expect } from '@playwright/test'

test('Static Web Tables', async ({ page }) => {

    //1.Navigate to the website with Static tables
    await page.goto('https://the-internet.herokuapp.com/tables')

    //2.Locate the first table using a CSS locator
    const table1 = page.locator('#table1');

    //3.Counting all the Table Header in Table 1
    const tableHeader = table1.locator('thead th');
    console.log("Total Number of Columns in Table1 : ", await tableHeader.count());

    //count all the rows in Table1
    const tableRows = table1.locator('tbody tr');
    console.log('Total no of Rows in Table1:', await tableRows.count());

    //4.Retrieve the names of all employees from the table1
    const rowsCount = await tableRows.count();
    let cells;
    for (let i = 0; i < rowsCount; i++) {

        cells = tableRows.nth(i).locator('td');
        const lastName = (await cells.nth(0).textContent())?.trim();
        const firstName = (await cells.nth(1).textContent())?.trim();
        console.log('Employee Names from Table1 :', `${firstName} ${lastName}`);
    }


    const Employees = await tableRows.evaluateAll((rows) =>
        rows.map((row) => {
            const cell = row.querySelectorAll('td');
            return {
                lastname: cell[0]?.textContent.trim(),
                firstname: cell[1]?.textContent.trim(),

            };

        }

        )
    )
    console.log(Employees);

    //5. Retrieve the email address of a specific employee.
    //Go to the specific employee first name
    for (let i = 0; i < rowsCount; i++) {
        const rows = tableRows.nth(i);
        const empName = await rows.locator('td').nth(1).textContent();
        console.log(empName);

        if (empName === 'Frank') {

            const empEmail = await rows.locator('td').nth(2).textContent();

            console.log(`Email of the Employee ${empName} : `, empEmail?.trim());

            break;

        }
    }

    //6. Locate the row belonging to a specified employee and print all its cell values.
    //Go to specific employee

    for (let i = 0; i < rowsCount; i++) {
        const rows = tableRows.nth(i);
        const empName = await rows.locator('td').nth(1).textContent();
        console.log(empName);

        if (empName === 'Jason') {

            const empRow = await rows.textContent();

            console.log(`Details of Employee ${empName} : `, empRow?.trim());

            break;

        }
    }

    //7.Verify the email address of a selected employee
    const eId = 'jdoe@hotmail.com';
    for (let i = 0; i < rowsCount; i++) {
        const rows = tableRows.nth(i);
        const empName = await rows.locator('td').nth(1).textContent();
        if (empName === 'Jason') {

            const empEmailID = await rows.locator('td').nth(2).textContent();

            console.log(`Details of Employee ${empName} : `, empEmailID?.trim());

            expect(empEmailID).toEqual(eId);

            break;

        }
    }

    //8. Identify the employee with the highest due amount.
    let maxDue = 0;
    let maxDueEmp = '';
    const headers = (await tableHeader.allTextContents()).map((h) => h.trim());
    const dueIndex = headers.indexOf('Due');
    const firstNameIndex = headers.indexOf('First Name');

    console.log('Due index:', dueIndex);

    for (let n = 0; n < rowsCount; n++) {
        const cell = (await tableRows.nth(n).locator('td').allTextContents()).map((h) => h.trim());
        const dues_no_$ = Number(cell[dueIndex]?.replace('$', ''));

        if (dues_no_$ > maxDue) {
            maxDue = dues_no_$;
            maxDueEmp = cell[firstNameIndex] ?? '';
        }
    }
    console.log('Max due value is : ', maxDue);
    console.log('Employee with max due : ', maxDueEmp);

}
)
