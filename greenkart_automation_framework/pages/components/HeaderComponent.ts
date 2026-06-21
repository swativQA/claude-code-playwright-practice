import { Page, Locator } from '@playwright/test';

export class HeaderComponent {
  readonly cartIcon:     Locator;
  readonly cartCount:    Locator;
  readonly topDealsLink: Locator;
  readonly signInLink:   Locator;

  constructor(private readonly page: Page) {
    this.cartIcon     = page.locator('a.cart-icon');
    this.cartCount    = page.locator('span.total-item');
    this.topDealsLink = page.getByRole('link', { name: /top deals/i });
    this.signInLink   = page.getByRole('link', { name: /sign in/i });
  }

  async getCartItemCount(): Promise<number> {
    const text = await this.cartCount.textContent() ?? '0';
    return parseInt(text.replace(/\D/g, ''), 10);
  }

  async navigateToCart(): Promise<void> {
    // a.cart-icon href="#" goes to home, not /cart. Click first so the SPA
    // router processes pending state, then set the hash directly.
    await this.cartIcon.click();
    await this.page.evaluate(() => { window.location.hash = '/cart'; });
    await this.page.waitForURL('**/cart');
  }

  async navigateToOffers(): Promise<void> {
    await this.topDealsLink.click();
    await this.page.waitForURL('**/offers');
  }
}
