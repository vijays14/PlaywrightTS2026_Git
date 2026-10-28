import { test, expect } from '@playwright/test';
test('Gold Medal Calculations',async({page})=>{

     await page.goto(
        'https://www.playwrightautomation.com/practice.html#section-table-static'
    );

const table1 = page.locator('table').filter({
has : page.getByRole('columnheader',{
name: 'GOLD',
exact:true
})
}).first()


const Goldcell = table1.locator('tbody tr td:nth-child(3)').allTextContents();
console.log("GOLD CELL - ",  Goldcell.count());

const GoldValue = await Goldcell.allTextContents();

let total = 0;

for (const value of GoldValue)
{
total += Number(value.trim()); // total = total +value
}
console.log('Total Gold Medals', total);
console.log('Gold values:', GoldValue);
//expect(total).toBe(1);

});