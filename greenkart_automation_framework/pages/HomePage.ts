import { Page, Locator, expect } from '@playwright/test';
import { BasePage }              from './BasePage';
import { HeaderComponent }       from './components/HeaderComponent';

export class HomePage extends BasePage {
  readonly header:       HeaderComponent;
  readonly searchInput:  Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.header       = new HeaderComponent(page);
    this.searchInput  = page.locator('input.search-keyword');
    this.productCards = page.locator('.products .product');
  }

  // ── Private helpers ────────────────────────────────────────────────────────

  private card(productName: string): Locator {
    return this.page.locator('.product').filter({ hasText: productName });
  }

  private qtyIncrement(productName: string): Locator {
    return this.card(productName).locator('a.increment');
  }

  private qtyDecrement(productName: string): Locator {
    return this.card(productName).locator('a.decrement');
  }

  private qtyInput(productName: string): Locator {
    return this.card(productName).locator('input[type="number"], .quantity');
  }

  private addToCartBtn(productName: string): Locator {
    return this.card(productName).getByRole('button', { name: /add to cart/i });
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  async search(term: string): Promise<void> {
    await this.searchInput.clear();
    // pressSequentially avoids the fill()-atomicity race (DOM never passes through 0)
    await this.searchInput.pressSequentially(term, { delay: 50 });
  }

  async searchExpectEmpty(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await expect(this.productCards).toHaveCount(0);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.fill('');
  }

  async setQuantity(productName: string, qty: number): Promise<void> {
    const increment = this.qtyIncrement(productName);
    for (let i = 1; i < qty; i++) {
      await increment.click();
    }
  }

  async clickIncrement(productName: string): Promise<void> {
    await this.qtyIncrement(productName).click();
  }

  async clickDecrement(productName: string): Promise<void> {
    await this.qtyDecrement(productName).click();
  }

  async addToCart(productName: string): Promise<void> {
    await this.addToCartBtn(productName).click();
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getQuantityFor(productName: string): Promise<number> {
    const text = await this.qtyInput(productName).inputValue();
    return parseInt(text, 10);
  }

  async getProductPrice(productName: string): Promise<number> {
    const priceText = await this.card(productName)
      .locator('.product-price, [class*="price"]')
      .textContent() ?? '0';
    return parseFloat(priceText.replace(/[^0-9.]/g, ''));
  }

  async getAllProductNames(): Promise<string[]> {
    return this.productCards
      .locator('.product-name, h4, [class*="name"]')
      .allTextContents();
  }
}
