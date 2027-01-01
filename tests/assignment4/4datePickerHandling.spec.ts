/*
Task 4: Date Picker Handling
Practice URL: https://www.playwrightautomation.com/practice.html
Tasks:
1. Open the practice page and locate the date picker section.
2. Inspect the DOM to identify whether the date picker is a standard HTML date input or a
custom calendar.
3. Select a date using the appropriate approach.
4. For a custom calendar, navigate between months using the next and previous buttons.
5. Select a specific day, such as the 15th.
6. Verify that the selected date appears in the input field.
7. Select a date in a different month and verify the result.
8. Handle any disabled dates, if available.
Expected outcome: Demonstrate the difference between selecting a date in a standard date
input and interacting with a custom calendar.
*/
import{test,expect}from'@playwright/test';

test('Date Picker Handling',async({page})=>{

    //1. Open the practice page and locate the date picker section.
    await page.goto('https://www.playwrightautomation.com/practice.html#section-datepicker-native');

   // 2. Inspect the DOM to identify whether the date picker is a standard HTML date input or a custom calendar.
   //Standard HTML date picker  will have tag <input type='date'
   //Custom calendar will have the input tag with type text <input type='text'

   //identifying the standard HTML Date input
   const ppIssuedDt = page.locator('.dp-native-issued');

   await expect(ppIssuedDt).toHaveJSProperty('tagName','INPUT');
  await expect(ppIssuedDt).toHaveJSProperty('type','date');

   //Identifying the Custom Calender - by verifying the input type as text
   const datePicker = page.getByTestId('dp-arrow-input');
   await expect(datePicker).toHaveJSProperty('tagName','INPUT');
   await expect(datePicker).toHaveJSProperty('type','text');



})
