import { Page, Locator } from '@playwright/test';
import { BasePage }              from './BasePage';

export class CartPage extends BasePage {
  readonly promoInput:       Locator;
  readonly applyPromoBtn:    Locator;
  readonly promoStatusMsg:   Locator;
  readonly subTotal:         Locator;
  readonly totalAmount:      Locator;
  readonly proceedBtn:       Locator;
  readonly cartTable:        Locator;

  constructor(page: Page) {
    super(page);
    this.promoInput     = page.locator('input.promoCode');
    this.applyPromoBtn  = page.getByRole('button', { name: /apply/i });
    this.promoStatusMsg = page.locator('.promoInfo, .promo-status, [class*="promo"]').last();
    this.subTotal       = page.locator('span.totAmt');
    this.totalAmount    = page.locator('span.discountAmt');
    this.proceedBtn     = page.getByRole('button', { name: /proceed to checkout/i });
    this.cartTable      = page.locator('table.cartTable');
  }

  // ── Private helpers ────────────────────────────────────────────────────────

  private cartRow(productName: string): Locator {
    return this.cartTable.locator('tr').filter({ hasText: productName });
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  async applyPromoCode(code: string): Promise<void> {
    await this.promoInput.fill(code);
    await this.applyPromoBtn.click();
  }

  async increaseQuantity(productName: string): Promise<void> {
    await this.cartRow(productName).locator('a.increment').click();
  }

  async decreaseQuantity(productName: string): Promise<void> {
    await this.cartRow(productName).locator('a.decrement').click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.scrollAndClick(this.proceedBtn);
    await this.page.waitForURL('**/checkout');
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  async getItemCount(): Promise<number> {
    return this.cartTable.locator('tbody tr').count();
  }

  async getItemNames(): Promise<string[]> {
    return this.cartTable
      .locator('tbody tr p.product-name')
      .allTextContents();
  }

  async getItemTotal(productName: string): Promise<number> {
    const text = await this.cartRow(productName)
      .locator('td').last()
      .textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getSubTotal(): Promise<number> {
    const text = await this.subTotal.textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getTotalAmount(): Promise<number> {
    const text = await this.totalAmount.textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getPromoStatusMessage(): Promise<string> {
    return (await this.promoStatusMsg.textContent()) ?? '';
  }

  async isProductInCart(productName: string): Promise<boolean> {
    return this.cartRow(productName).isVisible();
  }
}
