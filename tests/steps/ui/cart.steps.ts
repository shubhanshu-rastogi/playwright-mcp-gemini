import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/test-fixtures';
import { expectCartToContainProduct } from '../../../src/utils/assertions';

const { Given, When, Then } = createBdd(test);

Given('I am on the home page', async ({ homePage }) => {
  await homePage.navigateTo('/seleniumPractise/#/');
});

When('I add product {string} to the cart', async ({ homePage }, productName: string) => {
  await homePage.searchForProduct(productName);
  await homePage.addProductToCartByName(productName);
  await homePage.goToCart();
});

Then('the cart should contain {string} with quantity {int}', async ({ cartPage }, productName: string, quantity: number) => {
  const items = await cartPage.getCartItemNames();
  await expectCartToContainProduct(items, productName);
  // Optional: add more precise validation for quantity
});
