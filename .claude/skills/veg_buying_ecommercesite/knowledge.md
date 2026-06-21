# GreenKart — Vegetable Buying Site Knowledge Skill

**Site:** https://rahulshettyacademy.com/seleniumPractise/#/  
**Type:** AngularJS SPA (hash routing). Practice site for automation testing.  
**Reference doc:** `requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx`

---

## End-to-End Purchase Flow

```
Open Site → Browse/Search → Set Qty → ADD TO CART → View Cart → Apply Promo → Checkout → Select Country → Place Order → Confirm
```

### Phase 1 — Land on Home Page
| Check | Expected |
|-------|----------|
| Page title | Contains "GreenKart" |
| Product grid | All 15 products visible |
| Cart badge | Shows 0 |
| Search input | Present below header |

### Phase 2 — Search / Browse
- Search input: `input.search-keyword` — filters in real time, case-insensitive
- Clearing input restores full grid
- No-match search → empty grid, no error

### Phase 3 — Set Quantity & Add to Cart
- Default quantity per product: **1**; minimum: **1** (cannot go below)
- `+` button increments, `−` button decrements
- Click **ADD TO CART** → cart badge increments by chosen quantity
- Same product added again → merges (aggregates) in cart, no duplicate row

### Phase 4 — Review Cart  (`#/cart`)
- Columns: Product Name | Unit Price | Quantity (+/−) | Item Total
- **Item Total** = Unit Price × Quantity
- **Sub Total** = sum of all item totals
- Totals recalculate dynamically when quantity changes in cart

### Phase 5 — Promo Code (Optional)
| Code | Result |
|------|--------|
| `rahulshettyacademy` | 10 % discount — Total = Sub Total × 0.90 |
| Any other value | Error message; Total unchanged |

### Phase 6 — Proceed to Checkout
- Click **PROCEED TO CHECKOUT** → checkout page loads
- Country field is a **custom AngularJS searchable dropdown** (NOT native `<select>`)

### Phase 7 — Select Country & Place Order
1. Click country input → type partial name (e.g., `"Ind"`)
2. Dropdown shows filtered options → click `"India"`
3. Click **Place Order**
4. Confirmation message: "Thank you" / "placed successfully"
5. Cart badge resets to 0

---

## Product Catalogue

| Product     | Rs. | Product    | Rs. |
|-------------|-----|------------|-----|
| Brocolli    | 14  | Mushroom   | 25  |
| Cauliflower | 25  | Onion      | 40  |
| Cucumber    | 15  | Radish     | 25  |
| Potato      | 25  | Lettuce    | 6   |
| Tomato      | 30  | Baby Corn  | 12  |
| Beetroot    | 25  | Pumpkin    | 10  |
| Carrot      | 18  | Capsicum   | 13  |
| Beans       | 25  |            |     |

---

## Locators

| Element                    | Selector / Hint |
|----------------------------|-----------------|
| Search input               | `input.search-keyword` |
| All product cards          | `.products .product-item` |
| Product name (in card)     | `.product-item .product-name` |
| Qty `+` button             | `+` button inside product/cart card |
| Qty `−` button             | `−` button inside product/cart card |
| ADD TO CART                | `button` text `ADD TO CART` |
| Cart icon / badge          | `.cartSection a` or `.cart-icon span` |
| Cart item rows             | `table tr` on cart page |
| Sub Total                  | Cell/row labelled "Sub Total" |
| Promo code input           | `input` adjacent to Apply button |
| Apply button               | `button` text `Apply` |
| PROCEED TO CHECKOUT        | `button` text `PROCEED TO CHECKOUT` |
| Country input (checkout)   | `input[placeholder*="country"]` |
| Country dropdown options   | `li` elements in dropdown list |
| Place Order button         | `button` text `Place Order` |
| Confirmation message       | `.confirmation-msg` or text "Thank you" |

---

## Page Routes

| Page     | Hash    |
|----------|---------|
| Home     | `#/`    |
| Cart     | `#/cart` |
| Checkout | `#/checkout` |
| Offers   | `#/offers` |
| Login    | `#/login` |

---

## Test Data

| Item              | Value |
|-------------------|-------|
| Valid promo code  | `rahulshettyacademy` |
| Discount rate     | 10 % |
| Checkout country  | `India` (type `Ind` to filter) |
| Min quantity      | 1 |
| Default quantity  | 1 |

---

## Automation Gotchas

- **Cart is in-memory only** — page refresh wipes it; never rely on persisted cart state between tests
- **Country dropdown is custom** — use `sendKeys` + click-on-list-item, not `Select` class
- Locate products by **name text**, not DOM index (prices/order can change)
- JS must be enabled — the entire app is client-side rendered
- Happy-path promo math: `Total = SubTotal * 0.90`
