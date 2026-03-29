import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/test-fixtures';
import { expect } from '@playwright/test';

const { When, Then } = createBdd(test);

When('I proceed to checkout', async ({ cartPage }) => {
  await cartPage.proceedToPlaceOrder();
});

Then('I should be able to select country {string} and place order', async ({ checkoutPage }, country: string) => {
  await checkoutPage.selectCountry(country);
  await checkoutPage.agreeToTerms();
  await checkoutPage.submitOrder();
});

When('I proceed from cart to final checkout', async ({ cartPage }) => {
  await cartPage.proceedToPlaceOrder();
});

When('I select country {string}, agree to terms and place my order', async ({ checkoutPage }, country: string) => {
  await checkoutPage.selectCountry(country);
  await checkoutPage.agreeToTerms();
  await checkoutPage.submitOrder();
});

Then('the order should be placed successfully with a confirmation message', async ({ checkoutPage }) => {
  const msg = await checkoutPage.getSuccessMessage();
  expect(msg).toContain('Thank you, your order has been placed successfully');
});
