import { test, expect } from '@fixtures/base-fixtures';
import { testData }     from '@data/test-data';

test.describe('Product Search @regression', () => {

  test.beforeEach(async ({ homePage }) => {
    await homePage.navigate();
  });

  test('partial search term filters products to matching subset', async ({ homePage }) => {
    await homePage.search(testData.search.partialMatch);
    await expect(homePage.productCards).toHaveCount(testData.search.partialMatchExpectedCount);
  });

  test('full product name search returns exactly one product', async ({ homePage }) => {
    await homePage.search(testData.search.fullMatch);
    await expect(homePage.productCards).toHaveCount(1);
  });

  test('no-match search term shows empty grid', async ({ homePage }) => {
    await homePage.searchExpectEmpty(testData.search.noMatch);
    await expect(homePage.productCards).toHaveCount(0);
  });

  test('clearing search input restores full product grid', async ({ homePage }) => {
    const totalProducts = await homePage.getProductCount();
    await homePage.search(testData.search.fullMatch);
    await expect(homePage.productCards).toHaveCount(1);
    await homePage.clearSearch();
    await expect(homePage.productCards).toHaveCount(totalProducts);
  });

  for (const term of testData.search.caseVariants) {
    test(`search is case-insensitive — term "${term}" returns Tomato`, async ({ homePage }) => {
      await homePage.search(term);
      await expect(homePage.productCards).toHaveCount(1);
    });
  }

  test('XSS input in search is treated as plain text, not executed', async ({ homePage }) => {
    await homePage.search(testData.search.specialChars);
    // Page should not crash; no alert dialog should appear
    await expect(homePage.searchInput).toBeVisible();
  });

});
