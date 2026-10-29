import { test, expect } from '@playwright/test';

test.beforeEach('Open the website',async ({page}) =>{
    await page.goto(
        'https://www.playwrightautomation.com/practice.html#section-table-static'
     );
})
test('Gold Medal Calculations',async({page})=>{

    const table1 = page.locator('table').filter(
{has : page.getByRole('columnheader',{
name: 'Gold',
exact:true
})
});

const Goldcell = table1.locator('tbody tr td:nth-child(3)');
console.log("GOLD CELL - ", await Goldcell.count());

const GoldValue = await Goldcell.allTextContents();

let total = 0;

for (const value of GoldValue)
{
total += Number(value.trim()); // total = total +value
}
console.log('Total Gold Medals', total);
console.log('Gold values:', GoldValue);
expect(total).toBe(36);

});
//Calculating the Total Medal Calculations using GetByTestID
test('Total Medal Calculations using TestID',async({page}) =>{
            
    const totalMedalColumn = page.getByTestId('static-table').filter({
        has:  page.getByTestId('static-th-total')      
    });
const totalMedalrows = totalMedalColumn.locator('tbody tr td:nth-child(6)');
const medalValues = await totalMedalrows.allTextContents();
let totalMedals =0;

for (const value of medalValues){

    let medal = Number(value.trim());

    if(!isNaN(medal))
    {
totalMedals += medal;
    }
}
console.log("Total Medals given : ",totalMedals);

    
})