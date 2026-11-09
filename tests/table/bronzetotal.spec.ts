import {test,expect} from '@playwright/test';

test('Bronze medal Calculations',async({page}) => {

await page.goto('https://www.playwrightautomation.com/practice.html#section-table-static');

const table1 = page.locator('table').filter({
has : page.getByRole('columnheader',{
name: 'Bronze',
exact:true
})
}).first();

const bronzecell = table1.locator('tbody tr td:nth-child(5)');
console.log(await bronzecell.count());

const bronzevalue = (await bronzecell.allTextContents());

let total = 0;

for (const value of bronzevalue)
{
total += Number(value.trim()); // total = total +value
}
console.log('Total Bronze Medals', total);
console.log('Bronze values:', bronzevalue);
expect(total).toBe(15);

});