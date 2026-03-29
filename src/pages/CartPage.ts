import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly totalAmount: Locator;
  private readonly placeOrderBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = this.page.locator('.cartTable tbody tr');
    this.totalAmount = this.page.locator('.totAmt');
    this.placeOrderBtn = this.page.locator('button:has-text("Place Order")');
  }

  async getCartItemNames(): Promise<string[]> {
    await this.cartItems.first().waitFor({ state: 'visible' });
    const count = await this.cartItems.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
        const text = await this.cartItems.nth(i).locator('td').nth(1).textContent();
        if (text) names.push(text.trim());
    }
    return names;
  }

  async getTotalAmount(): Promise<number> {
    const text = await this.totalAmount.textContent();
    return text ? parseFloat(text) : 0;
  }

  async proceedToPlaceOrder() {
    await this.clickElement(this.placeOrderBtn);
  }
}
