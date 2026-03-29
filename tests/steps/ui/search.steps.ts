import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/test-fixtures';
import { expect } from '@playwright/test';

const { When, Then } = createBdd(test);

When('I search for {string}', async ({ homePage }, term: string) => {
  // Utilizing the existing method for search
  await homePage.searchForProduct(term);
});

Then('the product list should contain {string}', async ({ page }, term: string) => {
  // Added a small mock assertion directly on page for demonstration
  const productCards = page.locator('.product:visible');
  await expect(productCards.first()).toBeVisible();
  const text = await productCards.first().textContent();
  expect(text).toContain(term);
});
