import { test, expect } from '@fixtures/base-fixtures';
import { testData }     from '@data/test-data';

test.describe('Add to Cart @regression', () => {

  test.beforeEach(async ({ homePage }) => {
    await homePage.navigate();
  });

  test('cart badge increments by one when product is added with default quantity', async ({ homePage }) => {
    await homePage.search(testData.products.tomato.name);
    await homePage.addToCart(testData.products.tomato.name);
    expect(await homePage.header.getCartItemCount()).toBe(1);
  });

  test('cart badge shows one distinct product when carrot is added with quantity set to 3', async ({ homePage }) => {
    await homePage.search(testData.products.carrot.name);
    await homePage.setQuantity(testData.products.carrot.name, 3);
    await homePage.addToCart(testData.products.carrot.name);
    // Badge counts distinct products in cart, not total units
    expect(await homePage.header.getCartItemCount()).toBe(1);
  });

  test('adding two different products increments badge by total quantity', async ({ homePage }) => {
    await homePage.search(testData.products.tomato.name);
    await homePage.addToCart(testData.products.tomato.name);

    await homePage.clearSearch();
    await homePage.search(testData.products.cucumber.name);
    await homePage.addToCart(testData.products.cucumber.name);

    expect(await homePage.header.getCartItemCount()).toBe(2);
  });

  test('quantity increment button increases count above default of 1', async ({ homePage }) => {
    await homePage.search(testData.products.brocolli.name);
    await homePage.clickIncrement(testData.products.brocolli.name);
    const qty = await homePage.getQuantityFor(testData.products.brocolli.name);
    expect(qty).toBe(2);
  });

  test('quantity decrement does not go below minimum of 1', async ({ homePage }) => {
    await homePage.search(testData.products.beetroot.name);
    await homePage.clickDecrement(testData.products.beetroot.name);
    const qty = await homePage.getQuantityFor(testData.products.beetroot.name);
    expect(qty).toBe(testData.quantities.min);
  });

  test('each product added is visible in the cart', async ({ homePage, cartPage }) => {
    await homePage.search(testData.products.cauliflower.name);
    await homePage.addToCart(testData.products.cauliflower.name);
    await homePage.header.navigateToCart();

    expect(await cartPage.isProductInCart(testData.products.cauliflower.name)).toBe(true);
  });

});
