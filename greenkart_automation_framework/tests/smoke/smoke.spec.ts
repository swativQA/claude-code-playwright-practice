import { test, expect } from '@fixtures/base-fixtures';
import { testData }     from '@data/test-data';
import { OrderBuilder } from '@data/builders/OrderBuilder';

test.describe('Smoke Suite — Critical Path @smoke', () => {

  test('home page loads with product grid and cart badge @smoke', async ({ homePage }) => {
    await homePage.navigate();
    await expect(homePage.page).toHaveTitle(/GreenKart/i);
    await expect(homePage.productCards.first()).toBeVisible();
    const count = await homePage.header.getCartItemCount();
    expect(count).toBe(0);
  });

  test('product search filters the grid @smoke', async ({ homePage }) => {
    await homePage.navigate();
    await homePage.search(testData.search.partialMatch);
    const count = await homePage.getProductCount();
    expect(count).toBe(testData.search.partialMatchExpectedCount);
  });

  test('end-to-end purchase completes with confirmation @smoke', async ({ shoppingFlow }) => {
    const order = new OrderBuilder()
      .withProduct(testData.products.tomato.name)
      .build();

    const confirmation = await shoppingFlow.completePurchase(order);
    expect(confirmation).toMatch(/thank you|placed successfully|order confirmed/i);
  });

});
