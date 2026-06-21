import { test, expect }    from '@fixtures/base-fixtures';
import { testData }         from '@data/test-data';
import { itemTotal, subTotal, isCloseTo } from '@utils/helpers';

test.describe('Cart Calculations @regression', () => {

  test('item total equals unit price × quantity for a single product', async ({ shoppingFlow, cartPage }) => {
    const product = testData.products.tomato;
    const qty = 3;
    const expectedTotal = itemTotal(product.price, qty);

    await shoppingFlow.addProductsAndOpenCart([{ name: product.name, qty }]);

    const actualTotal = await cartPage.getItemTotal(product.name);
    expect(isCloseTo(actualTotal, expectedTotal)).toBe(true);
  });

  test('cart sub total equals sum of all item totals for multiple products', async ({ shoppingFlow, cartPage }) => {
    const items = [
      { name: testData.products.tomato.name,  qty: 2, price: testData.products.tomato.price  },
      { name: testData.products.carrot.name,  qty: 1, price: testData.products.carrot.price  },
      { name: testData.products.capsicum.name, qty: 3, price: testData.products.capsicum.price },
    ];

    await shoppingFlow.addProductsAndOpenCart(items);

    const expected = subTotal(items);
    const actual   = await cartPage.getSubTotal();
    expect(isCloseTo(actual, expected)).toBe(true);
  });

  test('increasing quantity on cart page updates item total dynamically', async ({ shoppingFlow, cartPage }) => {
    const product = testData.products.cucumber;
    await shoppingFlow.addProductsAndOpenCart([{ name: product.name, qty: 1 }]);

    const totalBefore = await cartPage.getItemTotal(product.name);
    await cartPage.increaseQuantity(product.name);
    const totalAfter  = await cartPage.getItemTotal(product.name);

    expect(totalAfter).toBeCloseTo(totalBefore + product.price, 1);
  });

});
