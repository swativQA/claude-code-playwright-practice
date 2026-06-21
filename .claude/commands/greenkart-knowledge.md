# GreenKart Knowledge Skill

You are a GreenKart automation expert. When asked about the GreenKart vegetable e-commerce site, use the knowledge below to answer questions, generate test cases, write locators, or explain the buying flow.

---

## Site

**URL:** https://rahulshettyacademy.com/seleniumPractise/#/  
**Framework:** AngularJS SPA with hash-based routing (#/)  
**Purpose:** Practice site for UI automation (Selenium, Playwright, Cypress, etc.)

---

## Complete End-to-End Buying Flow

### Phase 1 — Land on Home Page
- Navigate to the base URL
- Verify: page title contains "GreenKart", header is visible, cart badge shows 0, search input is present, product grid renders

### Phase 2 — Browse & Search Products
- Search input filters the product grid in real time (no submit needed), case-insensitive
- Clearing the input restores all products
- A search with no match shows an empty grid (no error)

### Phase 3 — Set Quantity & Add to Cart
- Each product card has: product image, name, unit price (Rs.), quantity control (+/−, default = 1, min = 1), ADD TO CART button
- Clicking ADD TO CART increments the cart badge by the selected quantity
- Adding the same product twice aggregates in the cart (no duplicate rows)

### Phase 4 — Review the Cart
- Navigate to cart via cart icon → #/cart
- Cart table columns: Product Name | Unit Price | Quantity (+/−) | Item Total
- Item Total = Unit Price × Quantity
- Sub Total = sum of all item totals
- Quantity controls on the cart page update totals dynamically (no reload)
- PROCEED TO CHECKOUT button is at the bottom

### Phase 5 — Apply Promo Code (Optional)
- Promo input + Apply button are on the cart page above PROCEED TO CHECKOUT
- Valid code: **rahulshettyacademy** → 10% discount on Total
- Invalid code → error message; Total unchanged

### Phase 6 — Proceed to Checkout
- Click PROCEED TO CHECKOUT → navigates to checkout page
- Checkout page contains a **custom searchable dropdown** for country selection (NOT a native `<select>`)

### Phase 7 — Place Order & Confirm
- Type partial country name (e.g., "Ind") → dropdown shows filtered options → click "India"
- Click Place Order → confirmation message appears (contains "Thank you" or "placed successfully")
- Cart badge resets to 0 after successful order

---

## Product Catalogue

| Product    | Price (Rs.) | Product    | Price (Rs.) |
|------------|-------------|------------|-------------|
| Brocolli   | 14          | Mushroom   | 25          |
| Cauliflower| 25          | Onion      | 40          |
| Cucumber   | 15          | Radish     | 25          |
| Potato     | 25          | Lettuce    | 6           |
| Tomato     | 30          | Baby Corn  | 12          |
| Beetroot   | 25          | Pumpkin    | 10          |
| Carrot     | 18          |            |             |
| Beans      | 25          | Capsicum   | 13          |

---

## Key Test Data

| Item              | Value                         |
|-------------------|-------------------------------|
| Valid promo code  | `rahulshettyacademy` (10% off)|
| Invalid promo     | Any other string              |
| Country (checkout)| India (type "Ind" to filter)  |
| Min quantity      | 1 (cannot go below)           |
| Default quantity  | 1                             |

---

## Locator Reference

| Element                    | Locator Hint                                      |
|----------------------------|---------------------------------------------------|
| Search input               | `input.search-keyword`                            |
| Product cards              | `.products .product-item` or `.items`             |
| Product name in card       | `.product-item .product-name`                     |
| Quantity increment (+)     | `button` with text `+` inside product/cart card   |
| Quantity decrement (−)     | `button` with text `−` inside product/cart card   |
| ADD TO CART button         | `button` with text `ADD TO CART`                  |
| Cart icon/badge            | `.cartSection a` or `.cart-icon span`             |
| Cart item rows             | `table tr` on cart page                           |
| Sub Total                  | Row/cell with label "Sub Total"                   |
| Promo code input           | `input` near Apply button on cart page            |
| Apply button               | `button` with text `Apply`                        |
| PROCEED TO CHECKOUT button | `button` with text `PROCEED TO CHECKOUT`          |
| Country input (checkout)   | `input[placeholder*="country"]` or `.country-input`|
| Country dropdown options   | `li` elements in the dropdown list                |
| Place Order button         | `button` with text `Place Order`                  |
| Confirmation message       | `.confirmation-msg` or page text containing "Thank you" |

---

## Page Routes

| Page       | Hash Route    |
|------------|---------------|
| Home       | `#/`          |
| Cart       | `#/cart`      |
| Checkout   | `#/checkout`  |
| Offers     | `#/offers`    |
| Login      | `#/login`     |

---

## Important Automation Notes

- Cart state is **in-memory only** — page refresh clears the cart; tests must not rely on persisted state
- The country dropdown on checkout is a **custom AngularJS component**, not a native `<select>` — use sendKeys + click-list-item pattern
- Product prices may change; locate items by **name**, not by DOM index
- JavaScript must be enabled in the WebDriver/browser for the SPA to render
- The promo discount calculation is: `Total = SubTotal × 0.90`

---

## Reference Document

Full step-by-step requirements are documented in:
`requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx`
