import { test, expect }    from '@fixtures/base-fixtures';
import { testData }         from '@data/test-data';
import { applyPromoDiscount, isCloseTo } from '@utils/helpers';

test.describe('Promo Code @regression', () => {

  test.beforeEach(async ({ shoppingFlow }) => {
    await shoppingFlow.addProductsAndOpenCart([
      { name: testData.products.tomato.name, qty: 2 },
    ]);
  });

  test('valid promo code reduces total by 10%', async ({ cartPage }) => {
    const totalBefore = await cartPage.getSubTotal();

    await cartPage.applyPromoCode(testData.promoCodes.valid);

    const totalAfter  = await cartPage.getTotalAmount();
    const expected    = applyPromoDiscount(totalBefore, testData.discount.promoPercent);
    expect(isCloseTo(totalAfter, expected)).toBe(true);
  });

  for (const invalidCode of testData.promoCodes.invalid.filter(code => code.length > 0)) {
    test(`invalid promo code "${invalidCode}" does not change the total`, async ({ cartPage }) => {
      const totalBefore = await cartPage.getSubTotal();
      await cartPage.applyPromoCode(invalidCode);
      const totalAfter  = await cartPage.getTotalAmount();
      expect(isCloseTo(totalAfter, totalBefore)).toBe(true);
    });
  }

  test('empty promo code field shows no discount', async ({ cartPage }) => {
    const totalBefore = await cartPage.getSubTotal();
    await cartPage.applyPromoCode('');
    const totalAfter  = await cartPage.getTotalAmount();
    expect(isCloseTo(totalAfter, totalBefore)).toBe(true);
  });

  test('promo code with leading/trailing spaces is treated as invalid', async ({ cartPage }) => {
    const totalBefore = await cartPage.getSubTotal();
    await cartPage.applyPromoCode(testData.promoCodes.withSpaces);
    const totalAfter  = await cartPage.getTotalAmount();
    // Site trims or rejects — total should not equal the valid-promo discounted amount
    expect(totalAfter).not.toBeCloseTo(applyPromoDiscount(totalBefore), 1);
  });

});
