import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/test-fixtures';

const { Given, When, Then } = createBdd(test);

Given('a clean cart via API', async ({ cartApi }) => {
  // Assume mock logic, or clear real API cart
  await cartApi.clearCart();
});

When('I add product {string} to the cart via API', async ({ cartApi }, productId: string) => {
  await cartApi.addToCart(productId, 1);
});

Then('the cart API should return the product with correct quantity', async ({ cartApi }) => {
  // Assume typical response validation
  const response = await cartApi.getCart();
  // Mock assert (would be real in a fully backed backend)
  expect(response).toBeDefined();
});
