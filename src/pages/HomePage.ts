import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly searchInput: Locator;
  private readonly searchBtn: Locator;
  private readonly productCards: Locator;
  private readonly cartIcon: Locator;
  private readonly proceedToCheckoutBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = this.page.locator('.search-keyword');
    this.searchBtn = this.page.locator('.search-button');
    this.productCards = this.page.locator('.product');
    this.cartIcon = this.page.locator('.cart-icon');
    this.proceedToCheckoutBtn = this.page.locator('button:has-text("PROCEED TO CHECKOUT")');
  }

  async searchForProduct(name: string) {
    await this.fillText(this.searchInput, name);
    await this.clickElement(this.searchBtn);
    // Allow React app to update
    await this.page.waitForTimeout(500); 
  }

  async addProductToCartByName(productName: string) {
    const product = this.productCards.filter({ hasText: productName }).first();
    const addToCartBtn = product.locator('button', { hasText: 'ADD TO CART' });
    await this.clickElement(addToCartBtn);
  }

  async goToCart() {
    await this.clickElement(this.cartIcon);
    await this.clickElement(this.proceedToCheckoutBtn);
  }
}
