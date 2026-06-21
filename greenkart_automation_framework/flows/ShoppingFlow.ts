import { HomePage }              from '@pages/HomePage';
import { CartPage }              from '@pages/CartPage';
import { CheckoutPage }          from '@pages/CheckoutPage';
import { OrderConfig }           from '@data/builders/OrderBuilder';
import { testData }              from '@data/test-data';

export class ShoppingFlow {
  constructor(
    private readonly homePage:     HomePage,
    private readonly cartPage:     CartPage,
    private readonly checkoutPage: CheckoutPage,
  ) {}

  /**
   * Complete buying flow: land → add products → (optionally apply promo) → checkout → place order.
   * Returns the confirmation message text.
   */
  async completePurchase(order: OrderConfig): Promise<string> {
    await this.homePage.navigate();

    for (const item of order.products) {
      await this.homePage.search(item.name);
      if (item.qty > 1) {
        await this.homePage.setQuantity(item.name, item.qty);
      }
      await this.homePage.addToCart(item.name);
      await this.homePage.clearSearch();
    }

    await this.homePage.header.navigateToCart();

    if (order.promoCode) {
      await this.cartPage.applyPromoCode(order.promoCode);
    }

    await this.cartPage.proceedToCheckout();

    await this.checkoutPage.selectCountry(
      testData.countries.validPartial,
      order.country,
    );

    await this.checkoutPage.placeOrder();
    return this.checkoutPage.getConfirmationMessage();
  }

  /** Adds products and lands on the cart page — useful for cart-focused tests. */
  async addProductsAndOpenCart(products: OrderConfig['products']): Promise<void> {
    await this.homePage.navigate();

    for (const item of products) {
      await this.homePage.search(item.name);
      if (item.qty > 1) {
        await this.homePage.setQuantity(item.name, item.qty);
      }
      await this.homePage.addToCart(item.name);
      await this.homePage.clearSearch();
    }

    await this.homePage.header.navigateToCart();
  }
}
