import { test as base } from '@playwright/test';
import { HomePage }     from '@pages/HomePage';
import { CartPage }     from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { ShoppingFlow } from '@flows/ShoppingFlow';

export type GreenKartFixtures = {
  homePage:     HomePage;
  cartPage:     CartPage;
  checkoutPage: CheckoutPage;
  shoppingFlow: ShoppingFlow;
};

export const test = base.extend<GreenKartFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  shoppingFlow: async ({ homePage, cartPage, checkoutPage }, use) => {
    await use(new ShoppingFlow(homePage, cartPage, checkoutPage));
  },
});

export { expect } from '@playwright/test';
