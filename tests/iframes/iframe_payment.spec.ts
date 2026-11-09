import { test, expect } from '@playwright/test';

test('Fill payment details inside an iframe', async ({ page }) => {
  await page.goto(
    'https://playwrightautomation.com/practice.html#section-frame-advanced'
  );

  const paymentFrame = page.frameLocator(
    'iframe[name^="payment-gateway-"]'
  );

  await paymentFrame.getByLabel('Card Holder').fill('JOHN SMITH');
  await paymentFrame.getByLabel('Card Number').fill('4111111111111111');
  await paymentFrame.getByLabel('Expiry').fill('12/29');
  await paymentFrame.getByLabel('CVV').fill('123');

  // Verify a field inside the iframe
  await expect(
    paymentFrame.getByLabel('Card Holder')
  ).toHaveValue('JOHN SMITH');
});
