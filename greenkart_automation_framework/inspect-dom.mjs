import { chromium } from '@playwright/test';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
try {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('.product', { timeout: 15000 });

  // Search for Tomato first (since search filters products)
  await page.fill('input.search-keyword', 'Tomato');
  await page.waitForTimeout(500);

  // Click ADD TO CART on Tomato
  const tomatoCard = page.locator('.product').filter({ hasText: 'Tomato' });
  await tomatoCard.getByRole('button', { name: /add to cart/i }).click();

  // Wait for cart badge to show 1
  await page.waitForFunction(() => {
    const badge = document.querySelector('span.total-item');
    return badge && parseInt(badge.textContent || '0', 10) === 1;
  }, { timeout: 10000 });
  console.log('Cart badge count:', await page.locator('span.total-item').textContent());

  // Test: click increment 2x (to reach qty=3), then addToCart, then read badge
  await page.fill('input.search-keyword', 'Brocolli');
  await page.waitForTimeout(500);

  const brocCard = page.locator('.product').filter({ hasText: 'Brocolli' });
  const incrementBtn = brocCard.locator('a.increment');
  const qtyInput = brocCard.locator('input.quantity');

  // Click 1st increment
  await incrementBtn.click();
  const qtyAfter1 = await qtyInput.inputValue();
  console.log('Qty after 1 increment click:', qtyAfter1);

  // Click 2nd increment
  await incrementBtn.click();
  const qtyAfter2 = await qtyInput.inputValue();
  console.log('Qty after 2 increment clicks:', qtyAfter2);

  // Add to cart
  await brocCard.getByRole('button', { name: /add to cart/i }).click();
  await page.waitForTimeout(500);
  const badgeAfterQty3 = await page.locator('span.total-item').textContent();
  console.log('Badge after adding Brocolli ×3:', badgeAfterQty3);

  // Navigate to cart
  await page.click('a.cart-icon');
  await page.waitForTimeout(500);
  await page.evaluate(() => { window.location.hash = '/cart'; });
  await page.waitForTimeout(2000);
  console.log('URL after nav:', page.url());

  const info = await page.evaluate(() => {
    // Dump all elements with classes that might be cart rows
    const body = document.body;
    const allEls = Array.from(body.querySelectorAll('*'));
    // Find elements containing product name 'Tomato'
    const tomatoEls = allEls.filter(el =>
      el.children.length === 0 && el.textContent?.includes('Tomato')
    );
    const tomatoPath = tomatoEls.slice(0, 3).map(el => {
      const path = [];
      let node = el;
      for (let i = 0; i < 6 && node; i++) {
        path.push(`${node.tagName}.${(node.className || '').split(' ')[0]}`);
        node = node.parentElement;
      }
      return path;
    });

    // Dump the full innerHTML of the cart page body sections
    const cartSection = document.querySelector('.cart-section, .cartSection, [class*="cart"]');
    const cartHtml = cartSection ? cartSection.outerHTML.substring(0, 1500) : 'not found';

    // All elements with class containing 'cart'
    const cartClassEls = allEls.filter(e => e.className && e.className.includes('cart')).map(e => ({
      tag: e.tagName,
      cls: e.className?.substring(0, 50),
      childCount: e.children.length,
      text: e.textContent?.trim().substring(0, 30),
    }));

    // Tables
    const tables = Array.from(document.querySelectorAll('table')).map(t => ({
      cls: t.className,
      rowCount: t.querySelectorAll('tr').length,
      firstRowHtml: t.querySelector('tr')?.outerHTML.substring(0, 200) || '',
    }));

    // Promo code input
    const promoInputs = Array.from(document.querySelectorAll('input')).map(i => ({
      type:        i.type,
      cls:         i.className,
      placeholder: i.placeholder,
      id:          i.id,
    }));

    // Amount display elements
    const amountEls = Array.from(document.querySelectorAll('[class*="Amt"], [class*="amount"], [class*="total"], [class*="discount"]')).map(el => ({
      tag:  el.tagName,
      cls:  el.className?.substring(0, 40) || '',
      text: el.textContent?.trim().substring(0, 30) || '',
    }));

    return { tomatoPath, cartHtml, cartClassEls, tables, promoInputs, amountEls };
  });
  console.log(JSON.stringify(info, null, 2));
} catch(e) {
  console.log('ERROR:', e.message);
}
await browser.close();
