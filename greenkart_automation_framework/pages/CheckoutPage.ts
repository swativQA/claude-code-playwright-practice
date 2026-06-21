import { Page, Locator, expect } from '@playwright/test';
import { BasePage }              from './BasePage';

export class CheckoutPage extends BasePage {
  readonly countryInput:       Locator;
  readonly placeOrderBtn:      Locator;
  readonly confirmationMsg:    Locator;

  constructor(page: Page) {
    super(page);
    // Custom AngularJS searchable dropdown — NOT a native <select>
    this.countryInput    = page.locator('input.country, input[placeholder*="country" i]');
    this.placeOrderBtn   = page.getByRole('button', { name: /place order/i });
    this.confirmationMsg = page.locator('.confirmation-msg, .orderPlaced, [class*="confirm"], [class*="order"]');
  }

  // ── Private helpers ────────────────────────────────────────────────────────

  private countryOption(optionText: string): Locator {
    // Dropdown options rendered as <li> items once typing starts
    return this.page.locator('.suggestions li, .country-dropdown li').filter({ hasText: optionText });
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  async selectCountry(partial: string, fullName: string): Promise<void> {
    await this.countryInput.fill(partial);
    const option = this.countryOption(fullName);
    await expect(option).toBeVisible();
    await option.click();
    await expect(this.countryInput).toHaveValue(fullName);
  }

  async placeOrder(): Promise<void> {
    await this.scrollAndClick(this.placeOrderBtn);
    await expect(this.confirmationMsg).toBeVisible();
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  async getConfirmationMessage(): Promise<string> {
    return (await this.confirmationMsg.textContent()) ?? '';
  }

  async isOrderConfirmed(): Promise<boolean> {
    const text = await this.getConfirmationMessage();
    return /thank you|placed successfully|order confirmed/i.test(text);
  }
}
