import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private readonly countryDropdown: Locator;
  private readonly termsCheckbox: Locator;
  private readonly proceedBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.countryDropdown = this.page.locator('select');
    this.termsCheckbox = this.page.locator('.chkAgree');
    this.proceedBtn = this.page.locator('button:has-text("Proceed")');
  }

  async selectCountry(country: string) {
    await this.countryDropdown.waitFor({ state: 'visible' });
    await this.countryDropdown.selectOption({ label: country });
  }

  async agreeToTerms() {
    await this.clickElement(this.termsCheckbox);
  }

  async submitOrder() {
    await this.clickElement(this.proceedBtn);
  }

  async getSuccessMessage(): Promise<string> {
    const msg = this.page.getByText('Thank you, your order has been placed successfully');
    await msg.waitFor({ state: 'visible', timeout: 10000 });
    return (await msg.textContent()) || '';
  }
}
