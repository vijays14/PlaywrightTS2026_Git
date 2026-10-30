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
  await expect(calendarTitle).toBeVisible();

  // Navigate to December 2026
  for (let i = 0; i < 24; i++) {
    const monthYear = (await calendarTitle.innerText()).trim();

    if (monthYear === targetMonth) {
      break;
    }

    const [month, year] = monthYear.split(' ');
    const currentDate = new Date(`${month} 1, ${year}`);
    const targetDate = new Date('December 1, 2026');

    if (currentDate < targetDate) {
      await nextButton.click();
    } else {
      await previousButton.click();
    }

    await expect(calendarTitle).not.toHaveText(monthYear);
  }

  await expect(calendarTitle).toHaveText(targetMonth);

  // Select December 25, 2026
  await page.getByTestId('dp-arrow-date-2026-12-25').click();
});
