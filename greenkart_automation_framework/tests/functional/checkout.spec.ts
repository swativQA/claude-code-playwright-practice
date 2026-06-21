import { test, expect }  from '@fixtures/base-fixtures';
import { testData }       from '@data/test-data';
import { OrderBuilder }   from '@data/builders/OrderBuilder';

test.describe('Checkout & Order Placement @regression', () => {

  test('complete purchase without promo code shows confirmation message', async ({ shoppingFlow }) => {
    const order = new OrderBuilder()
      .withProduct(testData.products.tomato.name)
      .withProduct(testData.products.carrot.name, 2)
      .build();

    const confirmation = await shoppingFlow.completePurchase(order);
    expect(confirmation).toMatch(/thank you|placed successfully|order confirmed/i);
  });

  test('complete purchase with valid promo code shows confirmation message', async ({ shoppingFlow }) => {
    const order = new OrderBuilder()
      .withProduct(testData.products.brocolli.name, 3)
      .withPromoCode(testData.promoCodes.valid)
      .build();

    const confirmation = await shoppingFlow.completePurchase(order);
    expect(confirmation).toMatch(/thank you|placed successfully|order confirmed/i);
  });

  test('country dropdown filters options when partial name is typed', async ({ shoppingFlow, cartPage, checkoutPage }) => {
    await shoppingFlow.addProductsAndOpenCart([
      { name: testData.products.capsicum.name, qty: 1 },
    ]);
    await cartPage.proceedToCheckout();

    await checkoutPage.selectCountry(
      testData.countries.validPartial,
      testData.countries.validFull,
    );

    await expect(checkoutPage.countryInput).toHaveValue(testData.countries.validFull);
  });

  test('cart badge resets to zero after order is placed', async ({ shoppingFlow, homePage }) => {
    const order = new OrderBuilder()
      .withProduct(testData.products.mushroom.name)
      .build();

    await shoppingFlow.completePurchase(order);
    await homePage.navigate();

    expect(await homePage.header.getCartItemCount()).toBe(0);
  });

});
