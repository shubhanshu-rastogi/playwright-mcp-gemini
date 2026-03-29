import { expect } from '@playwright/test';

// Add any specialized repeatable domain assertions here
export async function expectCartToContainProduct(actualItems: string[], expectedProduct: string) {
  expect(actualItems.some(i => i.includes(expectedProduct)), 
    `Expected cart to contain ${expectedProduct}, but it did not.`).toBeTruthy();
}
