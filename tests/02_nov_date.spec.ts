import { test, expect } from '@playwright/test';

test('Select a date from the custom datepicker', async ({ page }) => {
  await page.goto(
    'https://www.playwrightautomation.com/practice.html#section-calendars'
  );

  // TODO: Replace this with the actual input locator
  // that opens the dp-arrow-popup calendar.
  const dateInput = page.getByTestId('dp-arrow-input');

  await dateInput.click();

  const calendarTitle = page.getByTestId('dp-arrow-month-label');
  const nextButton = page.getByTestId('dp-arrow-next');
  const previousButton = page.getByTestId('dp-arrow-prev');

  const targetMonth = 'December 2026';

  // Wait until the calendar heading is visible
  await expect(calendarTitle).toBeVisible();  //october2026

  // Navigate to December 2026
  // 24 is for max allowed iteration..here 2 is also suffice condition but if target date is dec 2027 then in that case it allows max iteration..it will loop till that date n then breaks
  for (let i = 0; i < 24; i++) {
    const monthYear = (await calendarTitle.innerText()).trim();
    console.log(monthYear);//  output eg. October 2026  

    if (monthYear === targetMonth) {
      break;
    }

    const [month, year] = monthYear.split(' ');
    const currentDate = new Date(`${month} 1, ${year}`);
    console.log(currentDate);  
    //new Date('November 1, 2026');  
    /*Why October 1?
We only want to compare months and years, so we use the first day of each month.
The console may display something like: Thu Oct 01 2026 ...*/

    const targetDate = new Date('December 1, 2026');
    const today = new Date();
    console.log(today);
    const day = today.getDate();
    console.log('day:', day);
   // console.log(`CurrentDate: ${day}/${month}/ ${year}`);
   
    if (currentDate < targetDate) {
      await nextButton.click();
      const datetable= page.locator('#dp-arrow-cal-body');
       await datetable.getByText(String(day), {exact: true}).click();

    } else {
      await previousButton.click();
    }

    await expect(calendarTitle).not.toHaveText(monthYear);
  }

  await expect(calendarTitle).toHaveText(targetMonth);

  // Select December 25, 2026
 // await page.getByTestId('dp-arrow-date-2026-12-25').click();
    const today = new Date();
    console.log(today);
    const day = today.getDate();

 //await page.getByText(String(day), {exact: true}).click();
});

