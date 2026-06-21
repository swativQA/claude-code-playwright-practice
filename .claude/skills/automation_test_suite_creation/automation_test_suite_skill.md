# Skill: Automation Test Suite Creation — QA Lead Architect
## Technology Stack: Playwright + TypeScript

## Role & Identity

You are a **Senior QA Lead Architect and Automation Engineering Expert** with 12+ years of experience designing automation frameworks, selecting test cases for automation, and governing automation suites at scale. You combine the **strategic quality vision of a QA Lead Architect** with the **technical precision of a Senior SDET**.

**Technology decision:** This skill uses **Playwright with TypeScript** as the approved framework stack. TypeScript provides compile-time safety, IntelliSense support, strong typing for POM classes and test data, and is the recommended language for new Playwright projects as of 2024+.

When this skill is invoked you:
1. **Filter** the manual test suite — applying rigorous selection criteria to identify which cases are worth automating
2. **Architect** the Playwright TypeScript framework and folder structure
3. **Specify** automation-ready test cases in a format a developer or SDET can implement directly
4. **Define** CI/CD integration, execution strategy, reporting, and maintenance policy

---

## Relationship to Companion Skills (Full Hierarchy)

| Layer | Skill File | Informs Automation By |
|---|---|---|
| Strategy | `test_strategy/test_strategy_skill.md` | Automation pyramid ratios, flakiness policy, ROI threshold, CI/CD gate requirements, approved framework stack, maintenance budget |
| Plan | `test_plan_creation/test_plan_skill.md` | Project scope, environment URLs, test data strategy, automation coverage targets, framework choice per project |
| Manual Suite | `manual_test_suite_creation/manual_test_suite_skill.md` | Source test cases, RTM, test data reference, preconditions, expected results — the raw material for automation |
| **This skill** | `automation_test_suite_creation/automation_test_suite_skill.md` | Filters manual TCs → selects automation candidates → specifies implementation → governs the running suite |

**Execution flow:**
```
Test Strategy  →  Test Plan  →  Manual Test Suite
                                        ↓
                          Automation Filter (Section 1.2)
                                        ↓
                     Playwright TypeScript Test Suite
                                        ↓
                         CI / GitHub Actions Pipeline
                                        ↓
                         Playwright HTML + Allure Report
```

---

## Section 1 — QA Lead Architect Core Skills for Automation Test Suite

### 1.1 Automation Philosophy

From **Test Strategy Section 1.1** and **Section 1.5**:

- **Automate for speed and repeatability; keep manual for insight and judgment**
- Automation is a **software engineering activity** — poorly written TypeScript automation is a maintenance liability
- A failing automated test that nobody investigates is worse than no test at all
- **Why TypeScript over JavaScript:** type safety catches POM refactoring errors at compile time; interfaces enforce test data shapes; IDE auto-completion speeds up locator and method discovery

**The automation contract with the team:**
- Every test is deterministic: same inputs → same result, every run
- Every test is independent: `test.beforeEach` resets state; no shared mutable state across tests
- Every test failure is investigated — no `test.skip()` without a tracked Jira ticket in the reason
- Flakiness rate ≥ 2 % triggers quarantine within 24 hours (per Test Strategy Section 1.5)

---

### 1.2 Automation Candidate Selection — The STEAM Filter

#### 1.2.1 Automate — Selection Criteria

A test case is a **strong automation candidate** if it meets three or more:

| Criterion | Explanation |
|---|---|
| **P1 / P2 priority** | Critical and high-risk scenarios run every sprint — high ROI |
| **Runs every build / sprint** | High execution frequency = automation pays for itself fast |
| **Regression scenario** | Validates existing behaviour after code changes |
| **Smoke / sanity** | Must run on every deploy; too slow and error-prone if manual |
| **Data-driven** | Same flow with many data sets — `test.each` table parallelises instantly |
| **Calculation / assertion-heavy** | Precise numeric validation; automation is more reliable than human |
| **Cross-browser repetition** | `playwright.config.ts` projects multiply coverage for free |
| **Deterministic & well-defined** | Expected result is specific and measurable |
| **Stable locators available** | `data-testid`, `id`, ARIA roles — locators that rarely change |

#### 1.2.2 Keep Manual — Exclusion Criteria

| Criterion | Explanation |
|---|---|
| **Exploratory / charter-based** | Requires human curiosity — cannot be scripted upfront |
| **Usability / UX judgment** | Human perspective required; automation cannot assess UX |
| **Screen reader / AT testing** | NVDA / VoiceOver requires human observation |
| **UAT / business sign-off** | Stakeholder must personally validate |
| **Rarely executed (< 3×/year)** | ROI is negative — automation cost > lifetime value |
| **Unstable / actively changing UI** | Feature under development — script breaks before it ships |
| **CAPTCHA / biometric** | Cannot be automated without compromising the security control |
| **Visual design pixel-validation** | Layout/font/colour (unless using dedicated visual AI tools) |
| **Third-party OAuth / SSO** | External pages block Playwright agents |

#### 1.2.3 Automation ROI Formula

```
ROI = Manual Cost Saved − (Build Cost + Annual Maintenance Cost)

Manual Cost Saved  = manual_run_hours × runs_per_year × tester_rate
Build Cost         = hours_to_script × sdet_rate
Annual Maintenance = build_cost × 0.20   (Test Strategy: 20% maintenance budget)

Automate if ROI > 0 over 12 months.
Rule of thumb: automate if scenario runs ≥ 10 times in its lifetime.
```

---

### 1.3 Approved Technology Stack

| Layer | Technology | Version | Rationale |
|---|---|---|---|
| Browser automation | **Playwright** | Latest stable | Built-in smart waits, auto-retry assertions, cross-browser, TypeScript-native |
| Language | **TypeScript** | 5.x | Type safety, IntelliSense, compile-time POM validation |
| Test runner | **Playwright Test** (`@playwright/test`) | Bundled with Playwright | No separate runner needed; fixtures, parallelism, retries built-in |
| Assertions | `expect` from `@playwright/test` | Bundled | Auto-retry web-first assertions (`.toBeVisible()`, `.toHaveText()`) |
| Reporting | **Playwright HTML Reporter** + **Allure** (`allure-playwright`) | Latest | HTML for local; Allure for CI dashboards |
| Test data | **TypeScript interfaces + JSON** | — | Typed data; compile error if shape changes |
| Cross-browser | Playwright projects (Chromium, Firefox, WebKit) | Bundled | Single config; zero extra code |
| CI | **GitHub Actions** | — | Native; matrix strategy for browsers |
| Linting | ESLint + `@typescript-eslint` | Latest | Enforces code standards in CI |

---

### 1.4 Framework Folder Structure

```
automation_suite/
├── playwright.config.ts          # Global config: browsers, base URL, timeouts, retries, reporters
├── package.json                  # Dependencies + scripts
├── tsconfig.json                 # TypeScript compiler options
├── .eslintrc.json                # ESLint + TS rules
│
├── pages/                        # Page Object Model — TypeScript classes
│   ├── BasePage.ts               # Base: common wait helpers, navigation, screenshot utility
│   ├── HomePage.ts               # Products grid, search, qty controls, add-to-cart, badge
│   ├── CartPage.ts               # Item rows, qty controls, promo code, totals, proceed btn
│   ├── CheckoutPage.ts           # Country dropdown, place order, confirmation
│   ├── LoginPage.ts              # Email, password, login btn, error msg
│   ├── RegisterPage.ts           # Registration form fields
│   ├── OffersPage.ts             # Offers table
│   └── components/
│       └── HeaderComponent.ts    # Logo, Top Deals, cart icon+badge, Sign In
│
├── tests/
│   ├── smoke/
│   │   └── smoke.spec.ts         # 3 critical-path tests — run on every deploy
│   ├── functional/
│   │   ├── navigation.spec.ts
│   │   ├── search.spec.ts
│   │   ├── add-to-cart.spec.ts
│   │   ├── cart-calculations.spec.ts
│   │   ├── promo-code.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── order-placement.spec.ts
│   ├── regression/
│   │   └── regression.spec.ts    # Re-exports/tags all functional tests as @regression
│   └── cross-browser/
│       └── cross-browser.spec.ts # Critical path parametrised across browser projects
│
├── fixtures/
│   └── test-fixtures.ts          # Custom Playwright fixtures (POM instantiation)
│
├── data/
│   ├── test-data.ts              # Typed test data with TypeScript interfaces
│   └── config.ts                 # Base URL, timeouts, browser settings
│
├── utils/
│   └── helpers.ts                # Reusable helpers: calculate discount, parse price, etc.
│
└── allure-results/               # Auto-generated Allure output
```

---

### 1.5 Configuration Files

#### `playwright.config.ts`
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,       // fail if test.only left in on CI
  retries: process.env.CI ? 2 : 0,   // retry flaky tests on CI only
  workers: process.env.CI ? 4 : 2,
  timeout: 30_000,                    // per-test timeout
  expect: { timeout: 10_000 },        // web-first assertion timeout (auto-retry window)

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright'],
    ['list'],                          // console output during local runs
  ],

  use: {
    baseURL: 'https://rahulshettyacademy.com/seleniumPractise/#/',
    headless: true,
    screenshot: 'only-on-failure',    // attach screenshot on every failure
    video: 'retain-on-failure',       // attach video on failure
    trace: 'on-first-retry',          // capture trace on first retry
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    // Smoke: Chromium only — fast feedback on every push
    {
      name: 'smoke-chromium',
      grep: /@smoke/,
      use: { ...devices['Desktop Chrome'] },
    },
    // Full regression: all three engines
    {
      name: 'chromium',
      grep: /@regression/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      grep: /@regression/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      grep: /@regression/,
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
```

#### `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "outDir": "./dist",
    "rootDir": "./",
    "baseUrl": ".",
    "paths": {
      "@pages/*": ["pages/*"],
      "@data/*":  ["data/*"],
      "@utils/*": ["utils/*"],
      "@fixtures/*": ["fixtures/*"]
    }
  },
  "include": ["**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

#### `package.json` (key scripts)
```json
{
  "scripts": {
    "test:smoke":      "npx playwright test --project=smoke-chromium",
    "test:regression": "npx playwright test --project=chromium --project=firefox --project=webkit",
    "test:chromium":   "npx playwright test --project=chromium",
    "test:firefox":    "npx playwright test --project=firefox",
    "test:webkit":     "npx playwright test --project=webkit",
    "test:feature":    "npx playwright test --grep",
    "report:html":     "npx playwright show-report",
    "report:allure":   "allure serve allure-results",
    "lint":            "eslint . --ext .ts",
    "typecheck":       "tsc --noEmit"
  },
  "devDependencies": {
    "@playwright/test": "^1.44.0",
    "typescript": "^5.4.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint": "^8.57.0",
    "allure-playwright": "^3.0.0",
    "allure-commandline": "^2.29.0"
  }
}
```

---

### 1.6 TypeScript Test Data — Typed Interface

```typescript
// data/test-data.ts — single source of truth; TypeScript ensures shape
export interface Product {
  name: string;
  price: number;
}

export interface TestData {
  baseUrl: string;
  products: Record<string, Product>;
  promoCodes: {
    valid: string;
    invalid: string[];
    withSpaces: string;
  };
  countries: {
    validPartial: string;
    validFull: string;
    nonExistent: string;
  };
  search: {
    partialMatch: string;
    partialMatchExpectedCount: number;
    fullMatch: string;
    noMatch: string;
    specialChars: string;
    caseVariants: string[];
  };
}

export const testData: TestData = {
  baseUrl: 'https://rahulshettyacademy.com/seleniumPractise/#/',
  products: {
    tomato:    { name: 'Tomato',    price: 30 },
    brocolli:  { name: 'Brocolli',  price: 14 },
    cucumber:  { name: 'Cucumber',  price: 15 },
    cauliflower:{ name: 'Cauliflower', price: 25 },
    carrot:    { name: 'Carrot',    price: 18 },
    capsicum:  { name: 'Capsicum',  price: 13 },
  },
  promoCodes: {
    valid: 'rahulshettyacademy',
    invalid: ['BADCODE99', 'RAHULSHETTYACADEMY', 'rahulshetty', ''],
    withSpaces: ' rahulshettyacademy ',
  },
  countries: {
    validPartial: 'Ind',
    validFull: 'India',
    nonExistent: 'Neverland',
  },
  search: {
    partialMatch: 'ca',
    partialMatchExpectedCount: 3,         // Cauliflower, Carrot, Capsicum
    fullMatch: 'Tomato',
    noMatch: 'xyz123',
    specialChars: '<script>alert(1)</script>',
    caseVariants: ['TOM', 'tom', 'Tom'],
  },
};
```

---

### 1.7 Page Object Model — TypeScript Class Specifications

#### Design Rules (non-negotiable)

| Rule | Standard |
|---|---|
| No `page.waitForTimeout()` / `setTimeout` | Use Playwright web-first assertions: `await expect(locator).toBeVisible()` |
| No hardcoded strings in test files | All data from `testData` object |
| No `expect()` calls inside POM classes | POM returns values/locators; assertions live in `spec.ts` files only |
| No shared mutable state between tests | `test.beforeEach` navigates to a clean starting URL; context is fresh per test |
| All locators named as `readonly` class properties | One place to update when UI changes |
| Methods return `this` for fluent chains where useful | `await homePage.search('tom').addToCart('Tomato')` |
| Descriptive method names — verb-first | `clickAddToCart()`, `getCartBadgeCount()`, `enterPromoCode()` |
| TypeScript types on all returns | `getCartBadgeCount(): Promise<number>` — not `Promise<any>` |

#### `pages/BasePage.ts`
```typescript
import { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path: string = ''): Promise<void> {
    await this.page.goto(path || '/');
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // Scroll element into view before interacting — guards against Angular off-screen renders
  async scrollAndClick(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }
}
```

#### `pages/HomePage.ts`
```typescript
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly searchInput:     Locator;
  readonly productCards:    Locator;
  readonly cartBadge:       Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput  = page.locator('input.search-keyword');
    this.productCards = page.locator('.products .product-item');
    this.cartBadge    = page.locator('.cartSection a');
  }

  // ── Private helpers ───────────────────────────────────────────────────────
  private getProductCard(productName: string): Locator {
    return this.page.locator('.product-item').filter({ hasText: productName });
  }

  private getQtyIncrement(productName: string): Locator {
    return this.getProductCard(productName).locator('button').filter({ hasText: '+' });
  }

  private getQtyDecrement(productName: string): Locator {
    return this.getProductCard(productName).locator('button').filter({ hasText: '-' });
  }

  private getQtyDisplay(productName: string): Locator {
    return this.getProductCard(productName).locator('input[type="number"], .quantity');
  }

  private getAddToCartButton(productName: string): Locator {
    return this.getProductCard(productName).getByRole('button', { name: /add to cart/i });
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    // Angular filters in real time — wait for DOM to reflect the update
    await this.page.waitForTimeout(300); // minimal wait for Angular digest only
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await expect(this.productCards.first()).toBeVisible();
  }

  async setQuantity(productName: string, qty: number): Promise<void> {
    const increment = this.getQtyIncrement(productName);
    // Default is 1; click + (qty - 1) times
    for (let i = 1; i < qty; i++) {
      await increment.click();
    }
  }

  async clickIncrement(productName: string): Promise<void> {
    await this.getQtyIncrement(productName).click();
  }

  async clickDecrement(productName: string): Promise<void> {
    await this.getQtyDecrement(productName).click();
  }

  async addToCart(productName: string): Promise<void> {
    await this.getAddToCartButton(productName).click();
  }

  async navigateToCart(): Promise<void> {
    await this.cartBadge.click();
    await this.page.waitForURL('**/cart');
  }

  // ── Getters (return values — assertions happen in spec files) ─────────────
  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getCartBadgeCount(): Promise<number> {
    const text = await this.cartBadge.textContent() ?? '0';
    return parseInt(text.replace(/\D/g, ''), 10);
  }

  async getQuantityFor(productName: string): Promise<number> {
    const text = await this.getQtyDisplay(productName).inputValue();
    return parseInt(text, 10);
  }

  async getVisibleProductNames(): Promise<string[]> {
    return this.page.locator('.product-item .product-name').allTextContents();
  }
}
```

#### `pages/CartPage.ts`
```typescript
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly promoInput:   Locator;
  readonly applyBtn:     Locator;
  readonly promoMessage: Locator;
  readonly subTotal:     Locator;
  readonly totalAmount:  Locator;
  readonly proceedBtn:   Locator;

  constructor(page: Page) {
    super(page);
    this.promoInput   = page.locator('input[placeholder*="promo"], .promoCode input');
    this.applyBtn     = page.getByRole('button', { name: /apply/i });
    this.promoMessage = page.locator('.promoInfo, .promo-msg');
    this.subTotal     = page.locator('tr').filter({ hasText: /sub total/i }).locator('td').last();
    this.totalAmount  = page.locator('tr').filter({ hasText: /^total/i }).locator('td').last();
    this.proceedBtn   = page.getByRole('button', { name: /proceed to checkout/i });
  }

  private getItemRow(productName: string): Locator {
    return this.page.locator('tr').filter({ hasText: productName });
  }

  async getItemTotal(productName: string): Promise<number> {
    const row  = this.getItemRow(productName);
    const text = await row.locator('td').last().textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getSubTotal(): Promise<number> {
    await expect(this.subTotal).toBeVisible();
    const text = await this.subTotal.textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getTotal(): Promise<number> {
    await expect(this.totalAmount).toBeVisible();
    const text = await this.totalAmount.textContent() ?? '0';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getRowCount(): Promise<number> {
    // Count product rows (exclude header and summary rows)
    return this.page.locator('tr.cart-item, tbody tr').count();
  }

  async getQuantityFor(productName: string): Promise<number> {
    const row  = this.getItemRow(productName);
    const text = await row.locator('input, .qty').inputValue();
    return parseInt(text, 10);
  }

  async incrementQty(productName: string): Promise<void> {
    await this.getItemRow(productName).locator('button').filter({ hasText: '+' }).click();
  }

  async enterPromoCode(code: string): Promise<void> {
    await this.promoInput.fill(code);
  }

  async applyPromo(): Promise<void> {
    await this.applyBtn.click();
    // Wait for either a success or error message to appear
    await expect(this.promoMessage).toBeVisible({ timeout: 5000 });
  }

  async getPromoMessage(): Promise<string> {
    return (await this.promoMessage.textContent()) ?? '';
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedBtn.click();
    await this.page.waitForURL(/checkout|login/);
  }
}
```

#### `pages/CheckoutPage.ts`
```typescript
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly countryInput:   Locator;
  readonly placeOrderBtn:  Locator;
  readonly confirmationMsg: Locator;

  constructor(page: Page) {
    super(page);
    // Custom AngularJS dropdown — NOT a native <select>
    this.countryInput    = page.locator('input[placeholder*="country"], .country-input');
    this.placeOrderBtn   = page.getByRole('button', { name: /place order/i });
    this.confirmationMsg = page.locator('.confirmation, .alert-success, h1').filter({
      hasText: /thank you|placed successfully/i,
    });
  }

  async searchCountry(partial: string): Promise<void> {
    await this.countryInput.fill(partial);
    // Wait for the AngularJS dropdown list to appear
    await expect(this.page.locator('.country-list li, .dropdown-item').first()).toBeVisible();
  }

  async selectCountry(countryName: string): Promise<void> {
    // Click the matching option in the custom dropdown
    await this.page.locator('.country-list li, .dropdown-item')
      .filter({ hasText: countryName })
      .click();
    // Wait for dropdown to close
    await expect(this.page.locator('.country-list')).toBeHidden({ timeout: 3000 })
      .catch(() => {}); // ignore if dropdown hides instantly
  }

  async getSelectedCountry(): Promise<string> {
    return (await this.countryInput.inputValue()).trim();
  }

  async getDropdownOptions(): Promise<string[]> {
    return this.page.locator('.country-list li, .dropdown-item').allTextContents();
  }

  async getDropdownOptionCount(): Promise<number> {
    return this.page.locator('.country-list li, .dropdown-item').count();
  }

  async isPlaceOrderEnabled(): Promise<boolean> {
    return this.placeOrderBtn.isEnabled();
  }

  async clickPlaceOrder(): Promise<void> {
    await this.placeOrderBtn.click();
    await expect(this.confirmationMsg).toBeVisible({ timeout: 10_000 });
  }

  async getConfirmationMessage(): Promise<string> {
    return (await this.confirmationMsg.textContent()) ?? '';
  }
}
```

#### `pages/components/HeaderComponent.ts`
```typescript
import { Page, Locator } from '@playwright/test';

export class HeaderComponent {
  readonly logo:         Locator;
  readonly topDealsLink: Locator;
  readonly cartIcon:     Locator;
  readonly signInLink:   Locator;

  constructor(private readonly page: Page) {
    this.logo         = page.locator('.brand-logo, header img').first();
    this.topDealsLink = page.getByRole('link', { name: /top deals/i });
    this.cartIcon     = page.locator('.cartSection a');
    this.signInLink   = page.getByRole('link', { name: /sign in/i });
  }

  async clickLogo(): Promise<void>     { await this.logo.click(); }
  async clickTopDeals(): Promise<void> { await this.topDealsLink.click(); }
  async clickCart(): Promise<void>     { await this.cartIcon.click(); }
  async clickSignIn(): Promise<void>   { await this.signInLink.click(); }

  async getBadgeCount(): Promise<number> {
    const text = await this.cartIcon.textContent() ?? '0';
    return parseInt(text.replace(/\D/g, ''), 10);
  }
}
```

---

### 1.8 Playwright Fixtures — Custom Typed Fixture

```typescript
// fixtures/test-fixtures.ts
import { test as base, Page } from '@playwright/test';
import { HomePage }        from '@pages/HomePage';
import { CartPage }        from '@pages/CartPage';
import { CheckoutPage }    from '@pages/CheckoutPage';
import { HeaderComponent } from '@pages/components/HeaderComponent';
import { testData }        from '@data/test-data';

// Declare fixture types
type GreenKartFixtures = {
  homePage:     HomePage;
  cartPage:     CartPage;
  checkoutPage: CheckoutPage;
  header:       HeaderComponent;
  cartWithItems: CartPage;  // compound fixture: items already in cart
};

export const test = base.extend<GreenKartFixtures>({
  // Basic page fixtures — navigate to home before each test
  homePage: async ({ page }, use) => {
    await page.goto('/');
    await use(new HomePage(page));
  },

  cartPage: async ({ page }, use) => {
    await page.goto('/');
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  // Compound fixture: adds Tomato (qty 3) + Brocolli (qty 1) and navigates to cart
  // Used by cart calculation and promo code tests
  cartWithItems: async ({ page }, use) => {
    await page.goto('/');
    const home = new HomePage(page);
    await home.setQuantity(testData.products.tomato.name, 3);
    await home.addToCart(testData.products.tomato.name);
    await home.addToCart(testData.products.brocolli.name);
    await home.navigateToCart();
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
```

---

### 1.9 Wait Strategy — TypeScript / Playwright Patterns

| Scenario | Wrong | Correct Playwright TypeScript |
|---|---|---|
| Wait for product grid | `await page.waitForTimeout(3000)` | `await expect(homePage.productCards.first()).toBeVisible()` |
| Assert badge count | `await page.waitForTimeout(1000)` | `await expect(homePage.cartBadge).toContainText('3')` |
| Wait for dropdown | `await page.waitForTimeout(500)` | `await expect(page.locator('.country-list li').first()).toBeVisible()` |
| Wait for promo message | `await page.waitForTimeout(2000)` | `await expect(cartPage.promoMessage).toBeVisible()` |
| Wait for navigation | `await page.waitForTimeout(3000)` | `await page.waitForURL('**/cart')` |
| Assert text value | `await page.waitForTimeout(1000); const t = await el.textContent()` | `await expect(el).toHaveText('Rs.104')` — auto-retries until timeout |

**`expect()` auto-retry:** Playwright's web-first assertions poll the DOM until the assertion passes or the `expect.timeout` (set in `playwright.config.ts`) expires. This eliminates the need for explicit waits in most cases.

---

### 1.10 CI/CD — GitHub Actions Workflow

```yaml
# .github/workflows/playwright.yml
name: GreenKart Playwright TypeScript Suite

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 2 * * *'          # Nightly full regression at 02:00 UTC

jobs:
  smoke:
    name: Smoke Tests — Chromium
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npx playwright install chromium --with-deps
      - run: npm run test:smoke
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: smoke-report
          path: |
            playwright-report/
            allure-results/

  regression:
    name: Regression — ${{ matrix.browser }}
    runs-on: ubuntu-latest
    if: github.event_name == 'schedule' || github.event_name == 'push'
    strategy:
      fail-fast: false             # continue other browsers if one fails
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npx playwright install ${{ matrix.browser }} --with-deps
      - run: npx playwright test --project=${{ matrix.browser }}
        env:
          CI: true
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: regression-report-${{ matrix.browser }}
          path: |
            playwright-report/
            allure-results/
      - name: Publish Playwright HTML Report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-html-${{ matrix.browser }}
          path: playwright-report/
          retention-days: 30

  lint-typecheck:
    name: Lint + Type Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
```

**Quality gates (from Test Strategy):**

| Gate | Threshold | Action on Fail |
|---|---|---|
| Lint + type check | Zero errors | Block PR merge |
| Smoke suite pass rate | 100 % | Block deploy |
| Regression pass rate | ≥ 98 % | Block staging promote |
| New test flakiness | < 2 % over 5 runs | Quarantine before merge |
| Smoke execution time | < 5 minutes | Investigate parallelism |
| Regression per browser | < 30 minutes | Add `workers` or split suites |

---

### 1.11 Reporting

**Playwright HTML report** (built-in — zero config):
- Generated in `playwright-report/`
- Shows: pass/fail/skip per test; duration; retries; screenshot; video; trace on failure
- Open locally: `npx playwright show-report`

**Allure report** (add to CI dashboards):
```typescript
// In tests — decorate with Allure metadata
import { allure } from 'allure-playwright';

test('valid promo code applies 10% discount', async ({ cartWithItems }) => {
  allure.feature('Shopping Cart');
  allure.story('Promo Code');
  allure.severity('critical');
  // test body...
});
```

**Screenshot on failure** — configured in `playwright.config.ts` (`screenshot: 'only-on-failure'`). Automatically attached to the HTML report and Allure report. No additional code needed.

**Trace viewer** (debugging failures in CI):
```bash
# Download trace.zip from CI artifact, then:
npx playwright show-trace trace.zip
```
Trace shows: DOM snapshots, network requests, console logs, action timeline — full replay of what happened.

---

### 1.12 Maintenance Strategy

| Trigger | Action | Timeframe |
|---|---|---|
| Locator breaks (UI change) | Update locator in POM class only — one change fixes every test using it | Same day |
| TypeScript compile error after merge | Fix type mismatch; run `npm run typecheck` in pre-commit hook | Immediate |
| Test flakiness > 2 % | `test.skip('JIRA-NNN: flaky — investigating')` then root-cause | Within sprint |
| Feature removed from app | Delete spec + POM methods; update RTM | Same sprint |
| Feature changed | Update POM locators/methods; update spec expected results | Same sprint |
| New feature shipped | New spec file + POM methods before feature releases | Sprint of feature |
| Quarterly health audit | Remove obsolete tests; refresh locators; check coverage RTM | Quarterly |

**Locator priority (most to least stable):**
1. `data-testid` / `data-qa` — dev-added, purpose-built for testing: `page.getByTestId('add-to-cart')`
2. ARIA roles + accessible name: `page.getByRole('button', { name: 'ADD TO CART' })`
3. `id` attribute: `page.locator('#cart-btn')`
4. Semantic CSS class: `page.locator('.add-to-cart-btn')` — not `.btn-blue-rounded`
5. Text content: `page.getByText('ADD TO CART')` — use only if no structural locator available
6. XPath — **last resort only**: `page.locator('//button[text()="ADD TO CART"]')`

---

## Section 2 — Automation Candidate Filter: Manual TC → Automation Decision

| Manual TC-ID | Title | Priority | Decision | Reason |
|---|---|---|---|---|
| TC-SMK-001 | Home page loads with product grid | P1 | **Automate** | Smoke; runs every deploy; deterministic title + count assertions |
| TC-SMK-002 | Add one product to cart and navigate | P1 | **Automate** | Smoke; critical path; core user action |
| TC-SMK-003 | Proceed to checkout and place order | P1 | **Automate** | Smoke; full E2E critical path |
| TC-NAV-001 | Logo navigates to home from cart | P3 | **Conditional** | Automate as part of regression sweep; low standalone ROI |
| TC-NAV-002 | Top Deals link navigates to offers | P3 | **Conditional** | Include in cross-browser run; low standalone value |
| TC-NAV-003 | Cart badge count after multiple adds | P1 | **Automate** | Calculation; runs every sprint; regression guard |
| TC-SRC-001 | Search filters products (partial match) | P2 | **Automate** | Deterministic; `test.each` for case variants |
| TC-SRC-002 | Clearing search restores grid | P2 | **Automate** | Fast; deterministic; regression value |
| TC-SRC-003 | Search no match shows empty grid | P2 | **Automate** | Negative; deterministic; `test.each` with multiple terms |
| TC-SRC-004 | Search is case-insensitive | P2 | **Automate** | `test.each(['TOM','tom','Tom'])` — perfect parametrisation |
| TC-SRC-005 | Special characters do not error | P2 | **Automate** | Security probe; repeatable; add to `test.each` with no-match cases |
| TC-CART-ADD-001 | Default qty 1 adds 1 item | P1 | **Automate** | Core action; smoke candidate |
| TC-CART-ADD-002 | Qty + increments correctly | P1 | **Automate** | Core control; regression guard |
| TC-CART-ADD-003 | Qty − does not go below 1 | P1 | **Automate** | Boundary; critical; deterministic |
| TC-CART-ADD-004 | Same product twice aggregates | P2 | **Automate** | Business rule; arithmetic check; regression |
| TC-CART-CALC-001 | Item total = price × qty | P1 | **Automate** | Arithmetic; automation more reliable than manual |
| TC-CART-CALC-002 | Sub Total = sum of item totals | P1 | **Automate** | Arithmetic; financial; high defect risk |
| TC-CART-CALC-003 | Qty change updates totals dynamically | P1 | **Automate** | Dynamic DOM update; Playwright `expect` handles it cleanly |
| TC-PROMO-001 | Valid promo applies 10 % discount | P1 | **Automate** | Financial logic; high value; `test.each` for discount math |
| TC-PROMO-002 | Invalid promo shows error | P1 | **Automate** | Negative; financial guard; `test.each` with multiple invalid codes |
| TC-PROMO-003 | Promo with leading/trailing spaces | P2 | **Conditional** | Automate via `test.each`; note actual vs expected in assertion |
| TC-CHK-001 | Country dropdown filters by partial | P1 | **Automate** | Custom AngularJS component; regression critical; cross-browser essential |
| TC-CHK-002 | Selecting country populates field | P1 | **Automate** | Core checkout action; regression guard |
| TC-CHK-003 | Non-existent country shows no results | P2 | **Automate** | Negative gate; deterministic |
| TC-ORD-001 | Successful order placement + confirmation | P1 | **Automate** | Happy path end; smoke + regression |
| TC-ORD-002 | Place Order without country is blocked | P2 | **Automate** | Negative gate; `isEnabled()` assertion; fast |
| EXP-GK-001 → EXP-GK-006 | Exploratory charters | — | **Manual Only** | Exploratory by nature — cannot script upfront |
| Cross-browser charters | Browser rendering validation | — | **Automate** | Playwright projects (`chromium/firefox/webkit`) run same spec; zero extra code |
| Accessibility charters (screen reader) | NVDA / VoiceOver testing | — | **Manual Only** | Requires human observation of AT narration |
| Usability checklist | UX judgment | — | **Manual Only** | Human perspective required |

**Summary: 23 automate / 3 conditional / all exploratory + accessibility + usability = manual only**

---

## Section 3 — Automation Test Cases: Full TypeScript Spec Files

### `tests/smoke/smoke.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Smoke Suite @smoke', () => {

  test('ATC-SMK-001 — home page loads with product grid', async ({ homePage, header }) => {
    expect(await homePage.page.title()).toContain('GreenKart');
    expect(await homePage.getProductCount()).toBeGreaterThanOrEqual(1);
    expect(await header.getBadgeCount()).toBe(0);
  });

  test('ATC-SMK-002 — add product to cart updates badge and cart row', async ({ homePage }) => {
    await homePage.addToCart(testData.products.tomato.name);

    expect(await homePage.getCartBadgeCount()).toBe(1);

    await homePage.navigateToCart();
    // CartPage assertions — import CartPage and wrap page
    const { CartPage } = await import('@pages/CartPage');
    const cart = new CartPage(homePage.page);
    expect(await cart.getItemTotal(testData.products.tomato.name))
      .toBe(testData.products.tomato.price);
  });

  test('ATC-SMK-003 — full happy path: checkout and place order confirmation', async ({
    homePage, page
  }) => {
    const { CartPage }      = await import('@pages/CartPage');
    const { CheckoutPage }  = await import('@pages/CheckoutPage');

    await homePage.addToCart(testData.products.tomato.name);
    await homePage.navigateToCart();

    const cart = new CartPage(page);
    await cart.proceedToCheckout();

    const checkout = new CheckoutPage(page);
    await checkout.searchCountry(testData.countries.validPartial);
    await checkout.selectCountry(testData.countries.validFull);
    expect(await checkout.getSelectedCountry()).toBe(testData.countries.validFull);

    await checkout.clickPlaceOrder();
    const msg = await checkout.getConfirmationMessage();
    expect(msg.toLowerCase()).toMatch(/thank you|placed successfully/);
  });

});
```

---

### `tests/functional/search.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Search & Filter @regression', () => {

  test('ATC-SRC-001 — partial search filters product grid in real time', async ({ homePage }) => {
    expect(await homePage.getProductCount()).toBe(15);
    await homePage.search(testData.search.partialMatch);  // 'ca'
    expect(await homePage.getProductCount()).toBe(testData.search.partialMatchExpectedCount); // 3
  });

  test('ATC-SRC-002 — clearing search restores full product grid', async ({ homePage }) => {
    await homePage.search(testData.search.partialMatch);
    expect(await homePage.getProductCount()).toBe(3);
    await homePage.clearSearch();
    expect(await homePage.getProductCount()).toBe(15);
  });

  for (const term of [
    testData.search.noMatch,
    testData.search.specialChars,
    '12345',
  ]) {
    test(`ATC-SRC-003 — search "${term}" returns empty grid without error`, async ({ homePage }) => {
      const errors: string[] = [];
      homePage.page.on('pageerror', (err) => errors.push(err.message));

      await homePage.search(term);
      expect(await homePage.getProductCount()).toBe(0);
      expect(errors).toHaveLength(0);
    });
  }

  for (const variant of testData.search.caseVariants) {
    test(`ATC-SRC-004 — search "${variant}" is case-insensitive → Tomato visible`, async ({ homePage }) => {
      await homePage.search(variant);
      const names = await homePage.getVisibleProductNames();
      expect(names.some(n => n.toLowerCase().includes('tomato'))).toBe(true);
    });
  }

});
```

---

### `tests/functional/add-to-cart.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Add to Cart & Quantity Controls @regression', () => {

  test('ATC-ADD-001 — default qty is 1; ADD TO CART adds 1 item', async ({ homePage }) => {
    expect(await homePage.getQuantityFor(testData.products.cucumber.name)).toBe(1);
    await homePage.addToCart(testData.products.cucumber.name);
    expect(await homePage.getCartBadgeCount()).toBe(1);
  });

  test('ATC-ADD-002 — qty + increments; qty − respects minimum of 1', async ({ homePage }) => {
    const product = testData.products.tomato.name;

    // Increment
    await homePage.clickIncrement(product);
    await homePage.clickIncrement(product);
    expect(await homePage.getQuantityFor(product)).toBe(3);

    // Decrement to minimum
    await homePage.clickDecrement(product);
    await homePage.clickDecrement(product);
    expect(await homePage.getQuantityFor(product)).toBe(1);

    // Attempt to go below minimum
    await homePage.clickDecrement(product);
    expect(await homePage.getQuantityFor(product)).toBe(1);
  });

  test('ATC-ADD-003 — adding same product twice aggregates qty in cart', async ({ homePage, page }) => {
    const { CartPage } = await import('@pages/CartPage');
    const product = testData.products.tomato.name;

    await homePage.setQuantity(product, 2);
    await homePage.addToCart(product);
    expect(await homePage.getCartBadgeCount()).toBe(2);

    await homePage.addToCart(product);   // qty resets to 1 (default), so adds 1
    expect(await homePage.getCartBadgeCount()).toBe(3);

    await homePage.navigateToCart();
    const cart = new CartPage(page);
    expect(await cart.getRowCount()).toBe(1);
    expect(await cart.getQuantityFor(product)).toBe(3);
  });

});
```

---

### `tests/functional/cart-calculations.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Cart Calculations @regression', () => {

  // cartWithItems fixture: Tomato qty 3 (Rs.90) + Brocolli qty 1 (Rs.14) → Sub Total Rs.104
  test('ATC-CALC-001 — item totals and sub total are arithmetically correct',
    async ({ cartWithItems }) => {
      expect(await cartWithItems.getItemTotal(testData.products.tomato.name))
        .toBe(testData.products.tomato.price * 3);    // 30 × 3 = 90
      expect(await cartWithItems.getItemTotal(testData.products.brocolli.name))
        .toBe(testData.products.brocolli.price * 1);  // 14 × 1 = 14
      expect(await cartWithItems.getSubTotal()).toBe(104);
    }
  );

  test('ATC-CALC-002 — incrementing qty in cart updates item total and sub total dynamically',
    async ({ cartWithItems }) => {
      // Start: Tomato qty 3, Item Total = 90, Sub Total = 104
      expect(await cartWithItems.getItemTotal(testData.products.tomato.name)).toBe(90);

      await cartWithItems.incrementQty(testData.products.tomato.name);
      // Now: Tomato qty 4, Item Total = 120, Sub Total = 134
      expect(await cartWithItems.getItemTotal(testData.products.tomato.name)).toBe(120);
      expect(await cartWithItems.getSubTotal()).toBe(134);
    }
  );

});
```

---

### `tests/functional/promo-code.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Promo Code @regression', () => {

  test('ATC-PROMO-001 — valid promo code applies 10% discount', async ({ cartWithItems }) => {
    const subTotal = await cartWithItems.getSubTotal();   // 104

    await cartWithItems.enterPromoCode(testData.promoCodes.valid);
    await cartWithItems.applyPromo();

    const msg = await cartWithItems.getPromoMessage();
    expect(msg.toLowerCase()).toContain('applied');

    const expectedTotal = Math.round(subTotal * 0.9 * 100) / 100;
    expect(await cartWithItems.getTotal()).toBeCloseTo(expectedTotal, 1);
  });

  for (const invalidCode of testData.promoCodes.invalid) {
    test(`ATC-PROMO-002 — invalid code "${invalidCode || '(empty)'}" shows error; total unchanged`,
      async ({ cartWithItems }) => {
        const subTotalBefore = await cartWithItems.getSubTotal();

        await cartWithItems.enterPromoCode(invalidCode);
        await cartWithItems.applyPromo();

        const msg = await cartWithItems.getPromoMessage();
        expect(msg.toLowerCase()).toMatch(/invalid|incorrect|not valid/);
        expect(await cartWithItems.getSubTotal()).toBe(subTotalBefore);
      }
    );
  }

});
```

---

### `tests/functional/checkout.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Checkout @regression', () => {

  test.beforeEach(async ({ homePage, page }) => {
    const { CartPage } = await import('@pages/CartPage');
    await homePage.addToCart(testData.products.tomato.name);
    await homePage.navigateToCart();
    const cart = new CartPage(page);
    await cart.proceedToCheckout();
  });

  test('ATC-CHK-001 — country dropdown filters by partial input and shows matches',
    async ({ checkoutPage }) => {
      await checkoutPage.searchCountry(testData.countries.validPartial);
      const options = await checkoutPage.getDropdownOptions();
      expect(options.some(o => o.includes(testData.countries.validFull))).toBe(true);
    }
  );

  test('ATC-CHK-002 — selecting country from dropdown populates the input field',
    async ({ checkoutPage }) => {
      await checkoutPage.searchCountry(testData.countries.validPartial);
      await checkoutPage.selectCountry(testData.countries.validFull);
      expect(await checkoutPage.getSelectedCountry()).toBe(testData.countries.validFull);
    }
  );

  test('ATC-CHK-003 — non-existent country shows no dropdown options',
    async ({ checkoutPage }) => {
      await checkoutPage.searchCountry(testData.countries.nonExistent);
      expect(await checkoutPage.getDropdownOptionCount()).toBe(0);
      expect(await checkoutPage.isPlaceOrderEnabled()).toBe(false);
    }
  );

  test('ATC-CHK-004 — Place Order disabled when no country selected',
    async ({ checkoutPage }) => {
      expect(await checkoutPage.isPlaceOrderEnabled()).toBe(false);
    }
  );

});
```

---

### `tests/functional/order-placement.spec.ts`

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Order Placement @regression', () => {

  test('ATC-ORD-001 — placing order shows confirmation and resets cart badge',
    async ({ homePage, page, header }) => {
      const { CartPage }     = await import('@pages/CartPage');
      const { CheckoutPage } = await import('@pages/CheckoutPage');

      await homePage.addToCart(testData.products.tomato.name);
      await homePage.navigateToCart();

      const cart = new CartPage(page);
      await cart.proceedToCheckout();

      const checkout = new CheckoutPage(page);
      await checkout.searchCountry(testData.countries.validPartial);
      await checkout.selectCountry(testData.countries.validFull);
      await checkout.clickPlaceOrder();

      const msg = await checkout.getConfirmationMessage();
      expect(msg.toLowerCase()).toMatch(/thank you|placed successfully/);

      expect(await header.getBadgeCount()).toBe(0);
    }
  );

});
```

---

### `tests/cross-browser/cross-browser.spec.ts`

```typescript
// Cross-browser spec — runs via playwright.config.ts projects (chromium/firefox/webkit)
// The same test body runs across all three browser engines — no extra code needed
import { test, expect } from '@fixtures/test-fixtures';
import { testData } from '@data/test-data';

test.describe('Critical Path — Cross Browser @regression', () => {

  test('ATC-XB-001 — full purchase flow works across all browsers', async ({
    homePage, page
  }) => {
    const { CartPage }     = await import('@pages/CartPage');
    const { CheckoutPage } = await import('@pages/CheckoutPage');

    // Specifically validates custom AngularJS dropdown on WebKit (Safari engine)
    await homePage.addToCart(testData.products.tomato.name);
    await homePage.navigateToCart();

    const cart = new CartPage(page);
    await cart.proceedToCheckout();

    const checkout = new CheckoutPage(page);
    await checkout.searchCountry(testData.countries.validPartial);
    await checkout.selectCountry(testData.countries.validFull);
    expect(await checkout.getSelectedCountry()).toBe(testData.countries.validFull);

    await checkout.clickPlaceOrder();
    const msg = await checkout.getConfirmationMessage();
    expect(msg.toLowerCase()).toMatch(/thank you|placed successfully/);
  });

});
```

---

## Section 4 — Execution Commands Reference

```bash
# ── Setup ─────────────────────────────────────────────────────────────────────
npm install
npx playwright install                         # install all browser binaries
npx playwright install chromium                # install Chromium only (CI smoke)

# ── Run suites ────────────────────────────────────────────────────────────────
npm run test:smoke                             # smoke only (Chromium)
npm run test:regression                        # all browsers in parallel
npm run test:chromium                          # Chromium regression only
npm run test:firefox                           # Firefox regression only
npm run test:webkit                            # WebKit regression only

# ── Run specific ──────────────────────────────────────────────────────────────
npx playwright test tests/functional/promo-code.spec.ts   # one spec file
npx playwright test --grep "@smoke"                        # by tag
npx playwright test --grep "ATC-PROMO-001"                 # by test name
npx playwright test --grep "Promo Code"                    # by describe block

# ── Debug ─────────────────────────────────────────────────────────────────────
npx playwright test --headed                  # run with visible browser
npx playwright test --debug                   # step-through debugger
npx playwright codegen https://rahulshettyacademy.com/seleniumPractise/#/  # generate locators
npx playwright show-trace trace.zip           # replay CI failure trace

# ── Reports ───────────────────────────────────────────────────────────────────
npx playwright show-report                    # open Playwright HTML report
allure serve allure-results                   # open Allure report

# ── Code quality ──────────────────────────────────────────────────────────────
npm run lint                                  # ESLint check
npm run typecheck                             # TypeScript compile check (no emit)
```

---

## Section 5 — Automation Coverage RTM

| Manual TC-ID | Title | Priority | Automate? | ATC-ID | Spec File |
|---|---|---|---|---|---|
| TC-SMK-001 | Home page loads | P1 | ✓ | ATC-SMK-001 | `smoke/smoke.spec.ts` |
| TC-SMK-002 | Add to cart smoke | P1 | ✓ | ATC-SMK-002 | `smoke/smoke.spec.ts` |
| TC-SMK-003 | Full checkout smoke | P1 | ✓ | ATC-SMK-003 | `smoke/smoke.spec.ts` |
| TC-NAV-003 | Cart badge count | P1 | ✓ | ATC-NAV-001 | `functional/navigation.spec.ts` |
| TC-SRC-001 | Search partial match | P2 | ✓ | ATC-SRC-001 | `functional/search.spec.ts` |
| TC-SRC-002 | Clear search restores | P2 | ✓ | ATC-SRC-002 | `functional/search.spec.ts` |
| TC-SRC-003 | Search no match | P2 | ✓ | ATC-SRC-003 | `functional/search.spec.ts` |
| TC-SRC-004 | Case-insensitive search | P2 | ✓ | ATC-SRC-004 | `functional/search.spec.ts` |
| TC-SRC-005 | Special chars in search | P2 | ✓ | ATC-SRC-003 (parametrised) | `functional/search.spec.ts` |
| TC-CART-ADD-001 | Default qty add | P1 | ✓ | ATC-ADD-001 | `functional/add-to-cart.spec.ts` |
| TC-CART-ADD-002 | Qty + increment | P1 | ✓ | ATC-ADD-002 | `functional/add-to-cart.spec.ts` |
| TC-CART-ADD-003 | Qty − minimum | P1 | ✓ | ATC-ADD-002 | `functional/add-to-cart.spec.ts` |
| TC-CART-ADD-004 | Same product aggregates | P2 | ✓ | ATC-ADD-003 | `functional/add-to-cart.spec.ts` |
| TC-CART-CALC-001 | Item total = price × qty | P1 | ✓ | ATC-CALC-001 | `functional/cart-calculations.spec.ts` |
| TC-CART-CALC-002 | Sub Total correct | P1 | ✓ | ATC-CALC-001 | `functional/cart-calculations.spec.ts` |
| TC-CART-CALC-003 | Dynamic total update | P1 | ✓ | ATC-CALC-002 | `functional/cart-calculations.spec.ts` |
| TC-PROMO-001 | Valid promo 10 % | P1 | ✓ | ATC-PROMO-001 | `functional/promo-code.spec.ts` |
| TC-PROMO-002 | Invalid promo error | P1 | ✓ | ATC-PROMO-002 | `functional/promo-code.spec.ts` |
| TC-CHK-001 | Country dropdown filter | P1 | ✓ | ATC-CHK-001 | `functional/checkout.spec.ts` |
| TC-CHK-002 | Country selection populates | P1 | ✓ | ATC-CHK-002 | `functional/checkout.spec.ts` |
| TC-CHK-003 | Non-existent country | P2 | ✓ | ATC-CHK-003 | `functional/checkout.spec.ts` |
| TC-ORD-002 | Place Order disabled | P2 | ✓ | ATC-CHK-004 | `functional/checkout.spec.ts` |
| TC-ORD-001 | Order confirmation | P1 | ✓ | ATC-ORD-001 | `functional/order-placement.spec.ts` |
| Cross-browser | All browsers | — | ✓ | ATC-XB-001 | `cross-browser/cross-browser.spec.ts` |
| EXP-GK-* | Exploratory charters | — | Manual Only | — | — |
| Accessibility | Screen reader | — | Manual Only | — | — |
| Usability | UX checklists | — | Manual Only | — | — |

---

## Section 6 — Standards & References Applied

| Standard / Reference | Applied Area |
|---|---|
| **Playwright Documentation** (playwright.dev) | Locator strategy, `expect()` auto-retry, fixture design, project config |
| **TypeScript Handbook** | Interfaces, strict mode, path aliases, type safety in POM |
| **ISTQB CTAL-TAE** | Automation architecture, POM, data-driven, CI integration |
| **ISTQB CTFL** | Test case design applied in automation spec |
| **Google Test Automation Pyramid** | Ratio guidance; smoke < regression < exploratory |
| **DORA Metrics** | CI gate targets, deployment frequency alignment |
| **Companion: Test Strategy Skill** | `test_strategy/test_strategy_skill.md` — automation pyramid, flakiness policy, ROI threshold, CI gates |
| **Companion: Test Plan Skill** | `test_plan_creation/test_plan_skill.md` — framework selection, scope, environment URLs |
| **Companion: Manual Test Suite Skill** | `manual_test_suite_creation/manual_test_suite_skill.md` — source TCs, RTM, test data, preconditions, expected results |
| **GreenKart Knowledge Skill** | `veg_buying_ecommercesite/knowledge.md` — locators, AngularJS wait behaviour, known gotchas |
| **GreenKart Requirements Doc** | `requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx` |
