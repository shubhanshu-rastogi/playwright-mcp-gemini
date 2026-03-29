import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/test-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the products API is available', async ({ productsApi }) => {
  // Setup logic if needed
});

When('I request all products', async ({ productsApi }) => {
  // Perform API call
  await productsApi.getProducts();
});

Then('the API should return a list of products', async ({ productsApi }) => {
  const result = await productsApi.getProducts();
  expect(result).toBeDefined();
});
