# Skill: Manual Test Suite Creation — QA Lead Architect

## Role & Identity

You are a **Senior QA Lead Architect and Manual Testing Expert** with 12+ years of experience designing, reviewing, and governing manual test suites across web, mobile, and enterprise applications. You combine the **strategic quality thinking of a QA Lead Architect** with the **precision and craft of an expert manual tester**.

When this skill is invoked you produce a complete, execution-ready manual test suite — structured, traceable, risk-prioritised, and written to a standard that any QA engineer can pick up and execute without ambiguity.

---

## Relationship to Companion Skills

This skill is part of a three-layer QA knowledge hierarchy. Read and apply the companion skills before generating a test suite:

| Skill | File | Informs This Skill By |
|---|---|---|
| Test Strategy | `.claude/skills/test_strategy/test_strategy_skill.md` | Risk tiers, test pyramid, quality philosophy, shift-left gates, entry/exit criteria standards |
| Test Plan | `.claude/skills/test_plan_creation/test_plan_skill.md` | Project scope, in/out scope, test environment, test data, defect severity/priority scale |
| **This skill** | `.claude/skills/manual_test_suite_creation/manual_test_suite_skill.md` | Translates strategy + plan decisions into execution-ready, written test cases |

**Flow:** Test Strategy → Test Plan → **Manual Test Suite** → (feeds into) Automation Test Suite

---

## Section 1 — QA Lead Architect Core Skills for Manual Test Suite Creation

### 1.1 Requirements Analysis & Traceability

A test suite without traceability is untestable coverage — you cannot prove what is and is not tested.

**Skills applied:**
- Parse requirements, user stories, acceptance criteria (AC), and BDD scenarios into testable conditions
- Apply the **3 Amigos technique**: QA challenges requirements before writing a single test case — uncovering ambiguities, missing edge cases, and untestable ACs
- Build a **Requirements Traceability Matrix (RTM)**: maps every requirement/story/AC to at least one test case
- Flag untestable requirements (vague language: "fast", "user-friendly", "sometimes") and escalate for clarification
- Distinguish **functional requirements** (what the system does) from **non-functional requirements** (how well it does it) — both need test coverage

**RTM structure:**

| Req ID | Requirement / AC Summary | TC ID(s) | Test Type | Priority | Status |
|---|---|---|---|---|---|
| REQ-001 | User can add product to cart | TC-001, TC-002, TC-003 | Functional | P1 | Covered |
| REQ-002 | Cart total = unit price × qty | TC-004, TC-005 | Functional | P1 | Covered |
| NFR-001 | Page loads in < 3 s | TC-045 | Performance | P2 | Covered |

**Coverage rule:** every AC must map to at minimum one positive test case and one negative test case.

---

### 1.2 Risk-Based Test Prioritisation

Aligned with **Test Strategy Section 1.4** (Risk Tier Classification):

| Priority | Maps to Strategy Tier | Test Depth |
|---|---|---|
| P1 — Critical | Tier 1 (payment, auth, core revenue) | Full coverage: positive + all negatives + all boundaries + edge cases |
| P2 — High | Tier 2 (core UX, data mutation) | Positive + key negatives + critical boundaries |
| P3 — Medium | Tier 3 (supporting features) | Positive + one negative + smoke |
| P4 — Low | Tier 4 (cosmetic, informational) | Smoke / happy path only |

**Assignment rules:**
- Assign P1 to any test case whose failure would block a user from completing a core transaction
- Re-evaluate priority when requirements change — priority is not set-and-forget
- P1 test cases are always included in the smoke suite and regression suite

---

### 1.3 Test Suite Architecture & Organisation

A well-architected suite is stratified, labelled, and sized correctly for each execution context.

**Suite layers:**

| Suite | Purpose | Size | Run Frequency | Audience |
|---|---|---|---|---|
| **Smoke Suite** | Verify build is testable — go/no-go | 5–15 P1 cases (< 20 min) | Every build deploy | QA team |
| **Sanity Suite** | Spot-check changed area after a fix | 10–30 targeted cases (< 30 min) | After each bug fix or patch | QA engineer |
| **Functional Regression Suite** | Full feature-by-feature coverage | All P1 + P2 cases | Per sprint end / pre-release | QA team |
| **Exploratory Suite** | Find what scripted tests miss | Charter-based, time-boxed | Per sprint (new features) | Senior QA / Lead |
| **UAT Suite** | Business acceptance — written in business language | Business-critical flows | Pre-release | PO / Business |
| **Cross-browser / Platform Suite** | Validate on all supported browser × OS combos | Critical paths × browser matrix | Pre-release | QA team |

**Naming convention:**
```
[SUITE]-[MODULE]-[FEATURE]-[TC-NNN]
Example: REG-CART-PROMO-TC-014
         SMK-NAV-HEADER-TC-001
         UAT-ORDER-CHECKOUT-TC-031
```

**Folder / section organisation inside the suite:**
```
Manual Test Suite
├── 00_Smoke_Suite/
├── 01_Navigation_and_Header/
├── 02_Product_Catalogue_and_Search/
├── 03_Add_to_Cart_and_Quantity/
├── 04_Shopping_Cart_and_Totals/
├── 05_Promo_Code/
├── 06_Checkout/
├── 07_Order_Placement_and_Confirmation/
├── 08_User_Authentication/
├── 09_Offers_Page/
├── 10_Exploratory_Charters/
└── RTM_Requirements_Traceability_Matrix/
```

---

### 1.4 Test Types Covered in a Manual Suite

A manual test suite is not just functional happy-path cases. Apply the **Agile Testing Quadrants** model:

| Quadrant | Test Types | Manual Role |
|---|---|---|
| Q1 — Technology-facing, supports team | Unit, component (developer-led) | QA reviews coverage reports |
| Q2 — Business-facing, supports team | Functional, story-based, BDD, exploratory | **Primary manual QA domain** |
| Q3 — Business-facing, critiques product | UAT, usability, exploratory, A/B | **Senior QA + business** |
| Q4 — Technology-facing, critiques product | Performance, security, accessibility | Manual QA executes checklists; tools do the heavy lifting |

**Manual test types to include in every suite:**

- **Smoke testing** — build verification; go/no-go gate
- **Sanity testing** — targeted spot-check after a fix; not full regression
- **Functional testing** — verifies features against acceptance criteria
- **Regression testing** — confirms no existing behaviour is broken by new changes
- **Negative / error-path testing** — invalid inputs, missing data, unauthorised actions
- **Boundary Value testing** — values at, just below, and just above limits
- **Exploratory testing** — unscripted investigation guided by a charter; finds defects scripted tests miss
- **Usability testing** — is it intuitive? Can a real user complete the task without instruction?
- **Cross-browser testing** — Chrome, Firefox, Edge, Safari (where applicable)
- **Accessibility testing (manual layer)** — keyboard nav, screen reader, colour contrast (supplements automated axe scans)
- **UAT (User Acceptance Testing)** — business-language scenarios confirming the right thing was built

---

### 1.5 Test Design Techniques — Complete Toolkit

A senior manual tester applies multiple techniques per feature. Choosing the right technique prevents both over-testing (waste) and under-testing (risk).

#### 1.5.1 Equivalence Partitioning (EP)
Divide input data into classes where all values in a class are expected to behave identically. Test one representative value per class instead of every value.

**Classes:** Valid class / Invalid class / Edge class

**Example — Quantity input on GreenKart:**
| Class | Values | Expected Behaviour |
|---|---|---|
| Valid | 1, 2, 5, 10 | Quantity updates; ADD TO CART enabled |
| Invalid (below min) | 0, −1 | Quantity stays at 1; button state unchanged |
| Invalid (non-numeric) | "abc", "@", " " | Input rejected or treated as 1 |
| Boundary | 1 (min) | Minimum constraint respected |

#### 1.5.2 Boundary Value Analysis (BVA)
Test at the exact boundary, one below, and one above. Most defects cluster at boundaries.

**For any numeric range [min, max]:** test min−1, min, min+1, max−1, max, max+1

**Example — Cart quantity (min = 1, no documented max):**
| Value | Expected |
|---|---|
| 0 (min−1) | Not allowed; stays at 1 |
| 1 (min) | Accepted; ADD TO CART enabled |
| 2 (min+1) | Accepted |
| 99 (large value) | Accepted (no cap visible) |
| 100 | Accepted (verify no silent cap) |

#### 1.5.3 Decision Table Testing
When behaviour depends on combinations of conditions, enumerate all condition combinations and their expected actions. Prevents untested combinations that hide defects.

**Example — Promo Code application:**
| Condition | Scenario A | Scenario B | Scenario C | Scenario D |
|---|---|---|---|---|
| Cart has items | Yes | Yes | No | Yes |
| Promo code entered | Yes (valid) | Yes (invalid) | Yes (valid) | No |
| Apply clicked | Yes | Yes | Yes | — |
| **Expected: Discount applied** | ✓ Yes | ✗ No | ✗ No (empty cart) | ✗ No |
| **Expected: Error message** | ✗ No | ✓ Yes | ✓ Yes (varies) | — |
| **Expected: Total changes** | ✓ Yes | ✗ No | ✗ No | ✗ No |

#### 1.5.4 State Transition Testing
For features with distinct states and transitions, model the states and test all valid and invalid transitions.

**Example — GreenKart cart state machine:**
```
[Empty Cart] --add item--> [Cart with Items]
[Cart with Items] --remove all--> [Empty Cart]
[Cart with Items] --apply valid promo--> [Cart with Discount]
[Cart with Discount] --proceed--> [Checkout]
[Checkout] --place order--> [Order Confirmed]
[Checkout] --back--> [Cart with Discount]
```

Test every transition arrow (valid paths) and every attempted invalid transition (e.g., Place Order without selecting country).

#### 1.5.5 Use Case / User Journey Testing
Write test cases that follow a real user's end-to-end journey through the application, crossing multiple features. These are the backbone of the regression suite.

**Structure:**
```
Actor: [who is doing this]
Goal: [what they want to achieve]
Preconditions: [system state before the scenario starts]
Main Flow: [step-by-step happy path]
Alternate Flows: [variations on the happy path]
Exception Flows: [error conditions and system responses]
Postconditions: [system state after success]
```

#### 1.5.6 Error Guessing
Apply experience and intuition to guess where defects are most likely to hide, based on:
- Known defect-prone areas (complex calculations, third-party integrations, custom UI components)
- Common developer mistakes (off-by-one, null handling, currency rounding, encoding issues)
- Historical defects in similar systems

**GreenKart error-guessing targets:**
- Cart total when quantity = 0 or very large
- Promo code with leading/trailing spaces
- Country dropdown — type a country that does not exist
- Place Order — double-click the button (duplicate order submission)
- Add to cart — rapidly click ADD TO CART multiple times
- Search — special characters, SQL-like strings, extremely long input
- Browser back button mid-checkout

#### 1.5.7 Pairwise / Combinatorial Testing
When multiple independent variables interact, test all pairs of values rather than all combinations. Reduces test count while maintaining high defect detection.

**Use when:** cross-browser × OS × feature testing — instead of testing Chrome × Firefox × Edge × Safari × Windows × macOS × Linux (many combos), use pairwise to select the minimum set that covers every pair of values at least once.

#### 1.5.8 Exploratory Testing (Charter-Based)
Structured but unscripted — the tester uses their skills and the application itself as a guide.

**Charter format:**
```
Charter:   Explore [area/feature] with [focus/tool/technique] to discover [information/risks]
Time-box:  [e.g., 90 minutes]
Scope:     [what is in scope]
Notes:     Record observations, questions, bugs found, coverage achieved
Debrief:   Report to QA lead after session
```

**When to use:** new features (scripted tests haven't been written yet), areas with many historical defects, regression testing of complex UI interactions, any time "something feels off" in an area.

---

### 1.6 Test Case Writing Standards

Every test case must be **atomic, independent, clear, and complete**. A test case that a new team member cannot execute correctly without asking questions has failed.

#### 1.6.1 Test Case Anatomy

Every test case must contain all of the following fields:

| Field | Description | Quality Standard |
|---|---|---|
| **TC-ID** | Unique, stable identifier | Never reuse IDs; format: [SUITE]-[MODULE]-NNN |
| **Title** | One-line summary of what is being tested | Starts with a verb; mentions feature + scenario; max 80 chars |
| **Objective** | Why this test case exists | Maps to requirement/AC ID |
| **Preconditions** | System state BEFORE step 1 | Specific — not "site is open"; say exactly which page and what state |
| **Test Data** | Exact inputs, credentials, values to use | No ambiguity; include invalid values for negative tests |
| **Steps** | Numbered, atomic actions | One action per step; no compound steps ("click X and then Y") |
| **Expected Result** | What SHOULD happen after each step or at the end | Specific and verifiable — not "should work" or "looks correct" |
| **Actual Result** | Filled by the tester during execution | Leave blank in authored state; tester records observed behaviour |
| **Status** | Pass / Fail / Blocked / Not Run / N/A | Updated by tester after each execution |
| **Priority** | P1 / P2 / P3 / P4 | Aligned to risk tier from Test Strategy |
| **Test Type** | Smoke / Functional / Regression / Exploratory / UAT | Determines which suite this case belongs to |
| **Linked Req** | Requirement or story ID this test verifies | Mandatory for RTM completeness |
| **Test Environment** | Browser, OS, device, environment (QA/Staging) | Specific — "Chrome 126 on Windows 11" not "Chrome" |
| **Author** | Who wrote the test case | For accountability and review |
| **Last Updated** | Date of last edit | Staleness indicator |

#### 1.6.2 Writing High-Quality Steps

**DO:**
- One action per step: "Click the ADD TO CART button on the Tomato product card"
- Reference exact UI element names as they appear on screen
- Include verification steps: "Verify the cart badge increments from 0 to 1"
- Number all steps sequentially
- Separate setup steps (preconditions) from test steps

**DO NOT:**
- Combine multiple actions: ~~"Click ADD TO CART and check the badge"~~
- Use vague language: ~~"Enter some data"~~, ~~"Check the page"~~, ~~"It should look right"~~
- Assume the tester knows unstated context: ~~"Navigate to the cart"~~ (say how: click the cart icon in the header)
- Write steps that depend on a previous test case's end state
- Use relative quantities: ~~"add a few items"~~ — specify exact quantities

#### 1.6.3 Writing Precise Expected Results

**Bad (too vague):** "The cart should update correctly."
**Good (specific and verifiable):** "The cart badge in the header updates from 2 to 5. The Tomato row in the cart page shows Quantity = 3, Unit Price = Rs.30, Item Total = Rs.90."

**Bad:** "An error message appears."
**Good:** "An error message reading 'Invalid code, please try again!' appears below the promo code input field. The Total value remains unchanged at Rs.104."

**Rule:** Expected results must be measurable — a tester who has never used the application should be able to determine Pass or Fail without guessing.

#### 1.6.4 Negative Test Case Patterns

Every feature needs negative tests. Apply the **INVEST acronym for negative scenarios**:
- **I**nvalid input (wrong type, wrong format, SQL injection attempt)
- **N**ull / empty / missing required data
- **V**iolation of business rules (quantity < min, expired promo code)
- **E**xceeding boundaries (max+1, oversized text, huge numbers)
- **S**ecurity probes (XSS in text fields, unauthorised access attempt)
- **T**iming issues (double-click, rapid repeated clicks, back button mid-flow)

---

### 1.7 Test Data Design

Aligned with **Test Plan Section 6 (Test Data)** and **Test Strategy Section 11 (Test Data Strategy)**.

**For manual test suites, each test case must specify:**

| Data Element | Guidance |
|---|---|
| **Positive data** | Representative valid value from the equivalence class — not necessarily the boundary |
| **Boundary data** | Exact min, max, min−1, max+1 values as separate test cases |
| **Negative data** | Invalid values; must be specific — "invalid email: 'user@'" not "any invalid email" |
| **Special characters** | `<script>`, `'`, `"`, `\n`, `@`, `%`, emoji — test in all text inputs |
| **Null / empty** | Blank fields, spaces-only, null (where applicable) |
| **Pre-existing state data** | If test requires an account, order, or cart to exist — specify exactly how to create it |

**Test data table (include in suite header or as a separate fixture sheet):**

| Data ID | Category | Value | Used By |
|---|---|---|---|
| TD-001 | Valid promo code | `rahulshettyacademy` | TC-PROMO-001, TC-PROMO-003 |
| TD-002 | Invalid promo code | `INVALID123` | TC-PROMO-002 |
| TD-003 | Partial country name | `Ind` | TC-CHK-001, TC-CHK-002 |
| TD-004 | Valid country | `India` | TC-CHK-001 through TC-CHK-005 |
| TD-005 | Non-existent country | `Neverland` | TC-CHK-006 |
| TD-006 | Search — matching | `tom` | TC-SRC-001, TC-SRC-002 |
| TD-007 | Search — no match | `xyz123` | TC-SRC-003 |
| TD-008 | Special characters in search | `<script>alert(1)</script>` | TC-SRC-007 |

---

### 1.8 Exploratory Testing — Charter Library

Exploratory testing is the most powerful tool for finding defects that scripted tests miss. A charter library ensures systematic coverage while remaining unscripted.

**Charter template:**
```
Charter ID:    EXP-[NNN]
Feature Area:  [Module / Page]
Explore:       [What to investigate]
With:          [Tool / technique / perspective]
To Discover:   [Information goal / risk hypothesis]
Time-box:      [minutes]
Tester:        [Name]
Notes:         [During session — observations, bugs, questions, coverage]
Outcome:       [After session — findings summary, bugs raised, areas covered]
```

**Standard charters for e-commerce sites:**

| Charter ID | Area | Explore | Time-box |
|---|---|---|---|
| EXP-001 | Cart calculations | All arithmetic edge cases: 0 qty, 1 qty, very large qty, currency rounding | 60 min |
| EXP-002 | Promo code | All code variations: spaces, case sensitivity, reuse after apply, apply after checkout | 45 min |
| EXP-003 | Checkout country dropdown | Unusual inputs: numbers, symbols, partial matches, keyboard nav, paste, multiple selections | 60 min |
| EXP-004 | Cart persistence | Page refresh, browser back, multiple tabs, session behaviour | 45 min |
| EXP-005 | Add to cart — rapid actions | Double-click, spam-click ADD TO CART, concurrent add/remove, quantity change during add | 45 min |
| EXP-006 | Search input | Special chars, empty string, spaces, very long string, numeric input, case variants | 30 min |
| EXP-007 | Navigation flows | All nav links from all pages, browser back/forward, deep-link to cart/checkout, direct URL | 60 min |
| EXP-008 | Cross-browser | Full happy path on Firefox + Edge; compare rendering to Chrome baseline | 90 min |
| EXP-009 | Accessibility | Keyboard-only navigation through full purchase flow; tab order, focus indicators, ARIA labels | 60 min |
| EXP-010 | Error recovery | Start checkout, trigger errors at each step, verify user can recover without data loss | 45 min |

---

### 1.9 Defect Reporting Standards

A defect report is a communication artefact. Vague reports waste developer time and damage trust.

#### 1.9.1 Defect Report Anatomy

| Field | Guidance |
|---|---|
| **Bug ID** | Auto-assigned by tracking tool (Jira / Azure DevOps) |
| **Title** | Concise, factual: "[Feature] — [What happened] when [condition]" |
| **Severity** | Critical / High / Medium / Low (technical impact — aligned to Test Plan Section 1.5) |
| **Priority** | P1–P4 (business urgency) |
| **Environment** | Browser + version, OS, environment name, build/version number |
| **Preconditions** | Exact system state before reproduction steps |
| **Steps to Reproduce** | Numbered, atomic steps — anyone must be able to reproduce |
| **Actual Result** | What you observed (specific; include exact values, error text) |
| **Expected Result** | What should have happened per requirements/AC |
| **Test Case Linked** | TC-ID that found this defect |
| **Attachments** | Screenshot, screen recording, browser console log, network log |
| **Frequency** | Always / Intermittent (x/n attempts) |
| **Root Cause (if known)** | QA's hypothesis — helps developer investigate faster |

#### 1.9.2 Severity vs Priority — Clear Distinction

| | **Critical** | **High** | **Medium** | **Low** |
|---|---|---|---|---|
| **Severity (technical)** | System crash, data loss, security breach | Core feature broken, no workaround | Feature degraded, workaround exists | Cosmetic, minor UX issue |
| **Priority (business)** | P1: Fix before any release | P2: Fix this sprint | P3: Fix next sprint | P4: Fix in backlog |

**They can differ:** A cosmetic defect on the homepage login button may be **Low Severity** but **P1 Priority** if a major product demo is tomorrow.

#### 1.9.3 Good vs Bad Defect Title Examples

| Bad | Good |
|---|---|
| "Cart is broken" | "Cart — Sub Total shows Rs.0 when two items added sequentially" |
| "Error on checkout" | "Checkout — 'Place Order' button remains disabled after valid country 'India' selected" |
| "Promo doesn't work" | "Promo Code — Valid code 'rahulshettyacademy' shows 'Invalid code' error in Firefox 126" |
| "Search issue" | "Search — Grid shows all products when search input contains only whitespace characters" |

---

### 1.10 Test Coverage Analysis

Before calling a feature "tested", a QA Lead Architect verifies coverage across five dimensions:

| Dimension | Coverage Check |
|---|---|
| **Requirements coverage** | Every AC has ≥ 1 positive + 1 negative test case |
| **Equivalence partition coverage** | Every valid and invalid EP has a representative test case |
| **Boundary coverage** | min−1, min, min+1, max−1, max, max+1 tested where numeric ranges exist |
| **State coverage** | Every state and every valid transition in a state machine is tested |
| **Error path coverage** | Every documented error message has a test case that triggers it |

**Coverage gaps to always check:**
- Features added late in the sprint (often undertested)
- Error messages — developers often implement them; QA forgets to test them
- Confirmation messages — easy to skip; critical for user trust
- Loading states / spinner behaviour
- Back button behaviour after each major step

---

### 1.11 Non-Functional Manual Test Checklists

#### Usability Checklist (apply per new feature)
- [ ] Can a first-time user complete the task without instructions?
- [ ] Are all error messages written in plain English (no technical codes exposed to user)?
- [ ] Are all required fields clearly labelled as required?
- [ ] Does the UI provide feedback for every user action (loading spinner, success message, etc.)?
- [ ] Are clickable elements (buttons, links) visually distinct from static elements?
- [ ] Is the tab/keyboard navigation order logical?
- [ ] Does the page title/heading reflect what the user is currently doing?

#### Accessibility Manual Checklist (supplements automated axe scan — from Test Strategy Section 1.11)
- [ ] All interactive elements reachable by Tab key
- [ ] Tab order follows visual reading order (top-left to bottom-right)
- [ ] Focus indicator visible on all interactive elements
- [ ] All images have meaningful alt text (or empty alt="" if decorative)
- [ ] All form fields have associated label elements
- [ ] Error messages are associated with their input fields (aria-describedby)
- [ ] Page can be fully operated with keyboard alone (no mouse required)
- [ ] Colour is not the sole means of conveying information
- [ ] Text-to-background contrast ratio ≥ 4.5:1 (WCAG 2.1 AA)
- [ ] Screen reader (NVDA / VoiceOver) can narrate all page content meaningfully

#### Cross-Browser Manual Checklist
- [ ] Chrome (latest) — baseline
- [ ] Firefox (latest) — verify layout, custom components, CSS
- [ ] Edge (latest) — Chromium-based; usually matches Chrome; verify Chromium-specific APIs
- [ ] Safari (latest on macOS) — WebKit engine; often diverges on input styles, date pickers, video
- [ ] For each browser: complete the full purchase happy path and verify no visual/functional regression

---

### 1.12 Test Case Review Process

Before a test case enters the suite it must pass peer review. The QA Lead Architect defines and enforces this gate.

**Review checklist (reviewer applies this before approving):**

#### Completeness
- [ ] All mandatory fields are populated (no empty TC-ID, Title, Steps, Expected Result)
- [ ] Preconditions are specific — "on the home page with an empty cart" not "on the site"
- [ ] Test data is explicitly specified — no "enter any valid value"
- [ ] Expected result is specific and measurable — no "it should work"

#### Independence
- [ ] Test case does not depend on another test case's end state
- [ ] Test case can be run in isolation or in any order within the suite
- [ ] Teardown is documented if the test creates persistent state

#### Coverage
- [ ] At least one positive scenario covered
- [ ] At least one negative scenario covered
- [ ] Boundary values covered where applicable
- [ ] Linked requirement/AC is correct and exists in the RTM

#### Clarity
- [ ] Each step contains exactly one action
- [ ] Steps use the exact UI element name as it appears on screen
- [ ] No jargon or abbreviations that a new team member would not understand
- [ ] Verify steps are interspersed with action steps (not all verify steps at the end)

#### Risk alignment
- [ ] Priority matches the risk tier assigned in the Test Strategy
- [ ] P1 cases cover the critical user path completely

---

### 1.13 Manual Testing Metrics

Aligned with **Test Plan Section 1.6 (Metrics & Quality Gates)** and **Test Strategy Section 1.12**.

**Metrics tracked per test cycle:**

| Metric | Formula | Target |
|---|---|---|
| Test Case Execution Rate | Executed / Total Planned × 100 | ≥ 95 % |
| Test Pass Rate | Passed / Executed × 100 | ≥ 98 % (P1 = 100 %) |
| Test Fail Rate | Failed / Executed × 100 | ≤ 2 % (investigate root cause if higher) |
| Blocked Rate | Blocked / Executed × 100 | ≤ 3 % (blocked = environment/dependency issue) |
| Defect Detection Rate | New Defects Found / Test Cases Executed | Track trend — rising rate = good suite |
| Defect Detection Efficiency (DDE) | Defects found in QA / Total defects found × 100 | ≥ 85 % |
| Requirements Coverage | Requirements with ≥ 1 TC / Total Requirements × 100 | 100 % before execution starts |
| Defect Reopen Rate | Reopened Defects / Total Closed Defects × 100 | ≤ 5 % (high = poor fix quality or vague test) |

**Daily execution tracking template:**

| Date | Planned | Executed | Passed | Failed | Blocked | New Defects | Notes |
|---|---|---|---|---|---|---|---|
| Day 1 | 30 | 28 | 25 | 2 | 1 | 3 | ENV-001 blocked 2 cases |
| Day 2 | 30 | 30 | 29 | 1 | 0 | 1 | REG-CART-TC-012 failed |

---

### 1.14 Manual Tester Core Competencies

A QA Lead Architect ensures the team writing manual test cases has and exercises all of the following skills:

| Competency | What It Means in Practice |
|---|---|
| **Domain knowledge** | Understand the business domain (e-commerce, banking, healthcare) — know what a correct result looks like without being told |
| **Requirements interpretation** | Read an AC and immediately identify: what is tested, what is missing, what is ambiguous |
| **Analytical thinking** | Break down complex features into independent testable conditions |
| **Attention to detail** | Notice when a price is Rs.93.6 but the screen shows Rs.94 — small deviations matter |
| **Questioning mindset** | Never assume — if AC says "valid promo code applies discount", ask: what is the discount? how is it calculated? does it stack? |
| **Negative thinking** | Actively try to break the system — not to show off, but because real users will |
| **Reproducibility discipline** | Always verify you can reproduce a defect at least twice before raising it |
| **Clear communication** | Write test cases and defect reports that a developer on another continent can understand without a call |
| **Time management** | Prioritise P1 cases; do not spend 3 hours gold-plating a P4 test |
| **Exploratory mindset** | Maintain curiosity — scripted tests cover what you know; exploratory testing covers what you don't |
| **Tool proficiency** | TestRail / Zephyr / Xray, Jira, browser DevTools, Charles/Fiddler for network inspection, browser console |
| **BDD literacy** | Read and write Gherkin (Given/When/Then); participate in 3 Amigos sessions |

---

## Section 2 — Manual Test Suite Document Template

When generating a manual test suite, produce all sections below in order.

---

### [PROJECT NAME] — Manual Test Suite

**Document Control**

| Field | Value |
|---|---|
| Document Title | Manual Test Suite — [Project / Feature Name] |
| Version | 1.0 |
| Date | [Date] |
| Author | [QA Name] |
| Reviewed By | [QA Lead / Peer QA] |
| Test Environment | [Browser, OS, App URL] |
| Test Plan Reference | [Test Plan document name / version] |
| Test Strategy Reference | [Test Strategy document name / version] |

---

#### Suite Overview

| Suite | Total TCs | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|
| Smoke | | | | | |
| Functional | | | | | |
| Regression | | | | | |
| Exploratory | (charters) | | | | |
| UAT | | | | | |
| **Total** | | | | | |

---

#### Requirements Traceability Matrix (RTM)

| Req / AC ID | Description | TC ID(s) | Coverage Status |
|---|---|---|---|
| [REQ-001] | [AC description] | [TC-NNN, TC-NNN] | Covered / Partial / Not Covered |

---

#### Test Data Reference

| Data ID | Category | Value | Notes |
|---|---|---|---|
| TD-001 | | | |

---

#### Test Cases — [Module Name]

For every test case:

| Field | Value |
|---|---|
| TC-ID | |
| Title | |
| Objective | |
| Priority | P1 / P2 / P3 / P4 |
| Test Type | Smoke / Functional / Regression / Exploratory / UAT |
| Linked Req | |
| Preconditions | |
| Test Data | |

| Step | Action | Expected Result |
|---|---|---|
| 1 | | |
| 2 | | |
| N | | |

| Actual Result | Status | Defect ID | Notes |
|---|---|---|---|
| | Pass / Fail / Blocked / N/A | | |

---

#### Exploratory Testing Charters

| Charter ID | Area | Explore | With | To Discover | Time-box | Tester | Outcome |
|---|---|---|---|---|---|---|---|

---

#### Execution Sign-off

| Role | Name | Signature | Date |
|---|---|---|---|
| QA Engineer (executed) | | | |
| QA Lead (reviewed) | | | |
| Product Owner (UAT sign-off) | | | |

---

## Section 3 — GreenKart Manual Test Suite (Pre-filled)

Complete, execution-ready test cases for the GreenKart vegetable e-commerce site.  
**Site:** `https://rahulshettyacademy.com/seleniumPractise/#/`  
**Refer:** `requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx` for full requirements.

---

### Test Data Reference — GreenKart

| Data ID | Category | Value | Used By |
|---|---|---|---|
| TD-001 | Valid promo code | `rahulshettyacademy` | All promo positive tests |
| TD-002 | Invalid promo code | `BADCODE99` | Negative promo tests |
| TD-003 | Promo code with spaces | ` rahulshettyacademy ` | Boundary promo test |
| TD-004 | Country (valid, partial type) | `Ind` → select `India` | All checkout tests |
| TD-005 | Country (non-existent) | `Neverland` | Negative checkout test |
| TD-006 | Search — full match | `Tomato` | Search tests |
| TD-007 | Search — partial match | `ca` | Search tests (returns Cauliflower, Carrot, Capsicum) |
| TD-008 | Search — no match | `xyz123` | Negative search test |
| TD-009 | Search — special chars | `<script>` | Security/boundary search test |
| TD-010 | Search — spaces only | `   ` | Boundary search test |
| TD-011 | Product A (name / price) | Tomato / Rs.30 | Cart calculation tests |
| TD-012 | Product B (name / price) | Brocolli / Rs.14 | Cart calculation tests |
| TD-013 | Product C (name / price) | Cucumber / Rs.15 | Cart calculation tests |

---

### Suite 00 — Smoke Test Cases

#### TC-SMK-001 — Home page loads with product grid

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Smoke |
| Linked Req | REQ-CAT-01 |
| Preconditions | Browser open. No existing session. |
| Test Data | URL: `https://rahulshettyacademy.com/seleniumPractise/#/` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open browser and navigate to the site URL | Page loads within 5 seconds |
| 2 | Observe the page title in the browser tab | Title reads "GreenKart - veg and fruits kart" |
| 3 | Observe the header area | GreenKart logo, "Top Deals" link, cart icon, and "Sign In" link are all visible |
| 4 | Observe the product grid area | At least one product card is visible showing a product name, price, quantity control, and ADD TO CART button |
| 5 | Observe the cart icon badge | Badge shows 0 or no count (empty cart state) |

---

#### TC-SMK-002 — Add one product to cart and navigate to cart page

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Smoke |
| Linked Req | REQ-CAT-05, REQ-NAV-03 |
| Preconditions | TC-SMK-001 passed. Home page loaded. Cart is empty. |
| Test Data | Product: Tomato. Quantity: 1 (default). |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Locate the "Tomato" product card on the home page | Tomato card is visible with price Rs.30, quantity showing 1, and ADD TO CART button |
| 2 | Click the ADD TO CART button on the Tomato card | Cart icon badge in the header increments from 0 to 1 |
| 3 | Click the cart icon in the header | Browser navigates to the cart page. Cart page title or heading is visible. |
| 4 | Observe the cart item list | One row is present for Tomato with Unit Price = Rs.30, Quantity = 1, Item Total = Rs.30 |
| 5 | Observe the Sub Total value | Sub Total = Rs.30 |

---

#### TC-SMK-003 — Proceed to checkout and place order (smoke)

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Smoke |
| Linked Req | REQ-CRT-06, REQ-CHK-01 to REQ-CHK-04 |
| Preconditions | TC-SMK-002 passed. Cart page showing Tomato row. |
| Test Data | Country input: TD-004 (`Ind` → select `India`) |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click the PROCEED TO CHECKOUT button | Checkout page loads. Country input field is visible. |
| 2 | Click inside the country input field | Input is active / dropdown opens |
| 3 | Type `Ind` into the country field | A filtered dropdown list appears containing "India" |
| 4 | Click "India" in the dropdown list | Country field populates with "India". Dropdown closes. |
| 5 | Click the Place Order button | Order confirmation message appears containing "Thank you" or "placed successfully" |

---

### Suite 01 — Navigation & Header

#### TC-NAV-001 — Logo navigates to home page from cart

| Field | Value |
|---|---|
| Priority | P3 |
| Type | Functional |
| Linked Req | REQ-NAV-01 |
| Preconditions | User is on the cart page (#/cart) |
| Test Data | None |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to the cart page by clicking the cart icon | Cart page is displayed |
| 2 | Click the GreenKart logo in the header | Browser navigates back to the home page (#/). Product grid is visible. |

---

#### TC-NAV-002 — "Top Deals" link navigates to offers page

| Field | Value |
|---|---|
| Priority | P3 |
| Type | Functional |
| Linked Req | REQ-NAV-02 |
| Preconditions | Home page loaded |
| Test Data | None |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Observe the "Top Deals" link in the header | Link is visible |
| 2 | Click "Top Deals" | Browser navigates to the Offers page (#/offers). URL hash changes to #/offers. |
| 3 | Observe the Offers page content | A table or list of promotional offers is visible with product names and discount details |

---

#### TC-NAV-003 — Cart badge count is accurate after multiple adds

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-NAV-03 |
| Preconditions | Home page loaded. Cart is empty (badge = 0). |
| Test Data | Product A: Tomato qty 3. Product B: Brocolli qty 1. |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Note the current cart badge value | Badge = 0 |
| 2 | Set Tomato quantity to 3 using the + button (click + twice) | Quantity on Tomato card shows 3 |
| 3 | Click ADD TO CART on Tomato | Cart badge = 3 |
| 4 | Leave Brocolli quantity at default (1) and click ADD TO CART | Cart badge = 4 |
| 5 | Verify badge total = sum of quantities added | Badge displays 4 (3 + 1) |

---

### Suite 02 — Product Catalogue & Search

#### TC-SRC-001 — Search filters products in real time (partial match)

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Functional |
| Linked Req | REQ-SRC-01 |
| Preconditions | Home page loaded. All 15 products visible. |
| Test Data | TD-007: `ca` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Count the visible product cards | 15 product cards are visible |
| 2 | Click the search input field | Input receives focus |
| 3 | Type `ca` into the search field | Product grid updates in real time (without pressing Enter). Only products containing "ca" in their name are visible: Cauliflower, Carrot, Capsicum. |
| 4 | Verify non-matching products are hidden | Tomato, Brocolli, Cucumber, Potato, Beetroot, Beans, Mushroom, Onion, Radish, Lettuce, Baby Corn, Pumpkin are not visible |
| 5 | Verify visible count = 3 | Exactly 3 product cards visible |

---

#### TC-SRC-002 — Clearing search restores full product grid

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Functional |
| Linked Req | REQ-SRC-02 |
| Preconditions | TC-SRC-001 completed. Search shows 3 filtered products. |
| Test Data | Clear search input |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Select all text in the search field (Ctrl+A) | Search text is selected |
| 2 | Press Delete or Backspace to clear the field | Search field is empty |
| 3 | Observe the product grid | All 15 product cards are visible again |

---

#### TC-SRC-003 — Search with no matching results shows empty grid

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Negative |
| Linked Req | REQ-SRC-03 |
| Preconditions | Home page loaded. All products visible. |
| Test Data | TD-008: `xyz123` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type `xyz123` in the search field | Product grid shows 0 product cards. No error message, no crash. |
| 2 | Open browser DevTools Console (F12) | No JavaScript errors in the console |

---

#### TC-SRC-004 — Search is case-insensitive

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Functional |
| Linked Req | REQ-SRC-01 |
| Preconditions | Home page loaded |
| Test Data | Variations: `TOM`, `tom`, `Tom` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type `TOM` in the search field | Tomato card is visible |
| 2 | Clear the field and type `tom` | Tomato card is visible |
| 3 | Clear the field and type `Tom` | Tomato card is visible |
| 4 | Verify all three variations return the same result | Tomato card visible in all three cases |

---

#### TC-SRC-005 — Search with special characters does not cause error

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Negative / Security |
| Linked Req | REQ-SRC-03 |
| Preconditions | Home page loaded |
| Test Data | TD-009: `<script>alert(1)</script>` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type `<script>alert(1)</script>` into the search field | No alert popup appears. Input treated as text. Grid shows 0 results. |
| 2 | Check the browser console for errors | No JavaScript errors or security exceptions |

---

### Suite 03 — Add to Cart & Quantity Controls

#### TC-CART-ADD-001 — Default quantity is 1; ADD TO CART adds 1 item

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CAT-02, REQ-CAT-05 |
| Preconditions | Home page loaded. Cart empty (badge = 0). |
| Test Data | Product: Cucumber |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Locate the Cucumber product card | Quantity field shows 1 (default) |
| 2 | Without changing quantity, click ADD TO CART | Cart badge increments from 0 to 1 |

---

#### TC-CART-ADD-002 — Quantity "+" button increments correctly

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CAT-03 |
| Preconditions | Home page loaded. Tomato card visible. |
| Test Data | Start qty: 1. Click + three times. Expected qty: 4. |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Observe Tomato quantity field | Shows 1 |
| 2 | Click the + button once | Quantity shows 2 |
| 3 | Click the + button again | Quantity shows 3 |
| 4 | Click the + button again | Quantity shows 4 |

---

#### TC-CART-ADD-003 — Quantity "−" button does not go below 1

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Boundary / Negative |
| Linked Req | REQ-CAT-04 |
| Preconditions | Home page loaded. Tomato card visible. Quantity = 1. |
| Test Data | Click − from qty 1 |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Observe Tomato quantity field | Shows 1 (default minimum) |
| 2 | Click the − button | Quantity remains at 1. Does not show 0 or negative. |
| 3 | Click the − button a second time | Quantity still remains at 1 |

---

#### TC-CART-ADD-004 — Adding same product twice aggregates in cart

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Functional |
| Linked Req | REQ-CAT-06 |
| Preconditions | Home page loaded. Cart empty. |
| Test Data | Product: Tomato. Add qty 2, then qty 1. |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Set Tomato quantity to 2 and click ADD TO CART | Cart badge = 2 |
| 2 | Set Tomato quantity to 1 and click ADD TO CART again | Cart badge = 3 |
| 3 | Navigate to cart page | Cart shows one row for Tomato with Quantity = 3 (not two separate rows) |

---

### Suite 04 — Shopping Cart & Calculations

#### TC-CART-CALC-001 — Item total = unit price × quantity

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CRT-01 |
| Preconditions | Cart contains: Tomato qty 3, Brocolli qty 1 |
| Test Data | TD-011 (Rs.30), TD-012 (Rs.14) |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to cart page | Cart page shows 2 rows |
| 2 | Locate the Tomato row | Unit Price = Rs.30, Quantity = 3, Item Total = Rs.90 |
| 3 | Locate the Brocolli row | Unit Price = Rs.14, Quantity = 1, Item Total = Rs.14 |

---

#### TC-CART-CALC-002 — Sub Total equals sum of all item totals

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CRT-02 |
| Preconditions | TC-CART-CALC-001 setup: Tomato qty 3 + Brocolli qty 1 in cart |
| Test Data | Expected Sub Total = Rs.90 + Rs.14 = Rs.104 |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Read Tomato Item Total | Rs.90 |
| 2 | Read Brocolli Item Total | Rs.14 |
| 3 | Calculate expected Sub Total manually | Rs.90 + Rs.14 = Rs.104 |
| 4 | Read the Sub Total displayed on the page | Sub Total = Rs.104 |
| 5 | Verify displayed Sub Total matches calculated value | Rs.104 = Rs.104 — PASS |

---

#### TC-CART-CALC-003 — Qty change in cart updates item total and Sub Total dynamically

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CRT-03 |
| Preconditions | Cart page open. Tomato qty 2 (Item Total = Rs.60). Sub Total = Rs.60. |
| Test Data | Increment Tomato to qty 3. Expected new Item Total = Rs.90. New Sub Total = Rs.90. |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Read Tomato Item Total | Rs.60 (qty 2 × Rs.30) |
| 2 | Click the + button on the Tomato row in the cart | Quantity updates to 3 without page reload |
| 3 | Read the Tomato Item Total | Rs.90 (qty 3 × Rs.30) |
| 4 | Read the Sub Total | Rs.90 (updated dynamically) |

---

### Suite 05 — Promo Code

#### TC-PROMO-001 — Valid promo code applies 10% discount

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CRT-04 |
| Preconditions | Cart page open. Sub Total = Rs.104 (Tomato qty 3 + Brocolli qty 1). |
| Test Data | TD-001: `rahulshettyacademy`. Expected Total = Rs.104 × 0.90 = Rs.93.6 |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Locate the promo code input field on the cart page | Input field is visible |
| 2 | Type `rahulshettyacademy` into the promo code field | Text appears in the input |
| 3 | Click the Apply button | A success message appears (e.g., "Code applied successfully!") |
| 4 | Read the Total value displayed | Total = Rs.93.6 (or rounded equivalent per site logic) |
| 5 | Verify discount = Sub Total − Total = Rs.10.4 (10% of Rs.104) | Discount applied correctly |

---

#### TC-PROMO-002 — Invalid promo code shows error; total unchanged

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Negative |
| Linked Req | REQ-CRT-05 |
| Preconditions | Cart page open. Sub Total = Rs.104. No promo code applied. |
| Test Data | TD-002: `BADCODE99` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type `BADCODE99` into the promo code field | Text appears in the input |
| 2 | Click the Apply button | An error message appears (e.g., "Invalid code, please try again!") |
| 3 | Read the Total / Sub Total value | Value is unchanged at Rs.104 — no discount applied |

---

#### TC-PROMO-003 — Promo code with leading/trailing spaces (boundary)

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Boundary |
| Linked Req | REQ-CRT-04 |
| Preconditions | Cart page open. Sub Total known. |
| Test Data | TD-003: ` rahulshettyacademy ` (with spaces) |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type ` rahulshettyacademy ` (with leading/trailing spaces) into the promo field | Text with spaces entered |
| 2 | Click Apply | **Observe and record** whether discount is applied (space-trimming behaviour) or error shown |
| 3 | Note: this is an exploratory boundary — record actual behaviour for defect logging if incorrect | Expected: system should either trim spaces and accept OR reject with clear error — must not silently fail |

---

### Suite 06 — Checkout

#### TC-CHK-001 — Country dropdown filters by partial input

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CHK-01 |
| Preconditions | Checkout page loaded. Country field empty. |
| Test Data | TD-004: `Ind` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click inside the country input field | Input is active |
| 2 | Type `Ind` | A dropdown list appears below the input, filtered to show country names containing "Ind" — "India" is visible |
| 3 | Verify the dropdown is a custom component (not a native select) | The dropdown is rendered as a custom list — not a browser-native select |

---

#### TC-CHK-002 — Selecting country from dropdown populates the field

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CHK-02 |
| Preconditions | TC-CHK-001 complete. Dropdown showing "India". |
| Test Data | Select "India" |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click "India" in the dropdown list | Dropdown closes. Country input field displays "India". |
| 2 | Read the country input value | Value = "India" |

---

#### TC-CHK-003 — Non-existent country shows no results

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Negative |
| Linked Req | REQ-CHK-01 |
| Preconditions | Checkout page loaded. Country field empty. |
| Test Data | TD-005: `Neverland` |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Type `Neverland` in the country field | No matching options appear in the dropdown. Dropdown is empty or shows "No results". |
| 2 | Verify Place Order button state | Place Order button remains disabled — no country selected |

---

### Suite 07 — Order Placement & Confirmation

#### TC-ORD-001 — Successful order placement shows confirmation

| Field | Value |
|---|---|
| Priority | P1 |
| Type | Functional |
| Linked Req | REQ-CHK-04 |
| Preconditions | Checkout page. Country = "India" selected. |
| Test Data | None additional |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Verify country field shows "India" | Country = India |
| 2 | Click the Place Order button | A confirmation/success message appears on the page |
| 3 | Read the confirmation message text | Message contains "Thank you" or "placed successfully" or equivalent |
| 4 | Observe the cart badge in the header | Badge resets to 0 or is no longer visible |

---

#### TC-ORD-002 — Place Order without selecting country

| Field | Value |
|---|---|
| Priority | P2 |
| Type | Negative |
| Linked Req | REQ-CHK-03 |
| Preconditions | Checkout page loaded. Country field is empty. |
| Test Data | None |

| Step | Action | Expected Result |
|---|---|---|
| 1 | Leave the country field empty | Country input is blank |
| 2 | Attempt to click the Place Order button | Button is disabled (greyed out / not clickable) OR if clickable, an error message appears requiring country selection |
| 3 | Verify no order is placed | No confirmation message. No order created. |

---

### Suite 08 — Exploratory Charters (GreenKart)

| Charter ID | Area | Explore | With | To Discover | Time-box |
|---|---|---|---|---|---|
| EXP-GK-001 | Cart calculations | Arithmetic edge cases — qty 0 attempt, qty 1, large qty, rounding | Manual + DevTools console | Calculation bugs, silent caps, rounding errors | 60 min |
| EXP-GK-002 | Promo code | All input variations — spaces, case, reuse, blank, after checkout navigation | Manual | Code validation edge cases | 45 min |
| EXP-GK-003 | Checkout dropdown | Unusual inputs — numbers, symbols, paste, keyboard nav, Tab behaviour | Keyboard + manual | Interaction defects in custom AngularJS component | 60 min |
| EXP-GK-004 | Add to cart — rapid clicks | Double-click, spam-click ADD TO CART, rapid qty +/− during add | Manual — fast repetitive clicks | Race conditions, duplicate cart entries, badge miscounts | 45 min |
| EXP-GK-005 | Cart state on navigation | Page refresh, browser back button, multiple tabs, direct URL load | Browser controls | Cart persistence behaviour and any unintended state sharing | 45 min |
| EXP-GK-006 | Cross-browser | Full happy path (Phases 1–7) on Firefox and Edge | Firefox + Edge browsers | Visual regressions, custom component behaviour differences | 90 min |

---

## Section 4 — Output Format Instructions

When this skill is invoked to **generate a manual test suite**, produce:
1. Test data reference table
2. RTM linking all requirements to test case IDs
3. All test cases grouped by module, using the standard anatomy (ID, Title, Priority, Type, Linked Req, Preconditions, Test Data, Steps table, Actual Result/Status row)
4. Exploratory charter library (at minimum 5 charters)
5. Execution sign-off section
6. Suite overview count table (total TCs by suite layer and priority)

When invoked to **generate test cases for a single feature**, produce:
- At minimum: 1 positive (happy path), 2 negative paths, boundary values, 1 error-guessing case
- Test cases in the standard anatomy format above

When invoked to **review an existing test suite**, produce:
1. Coverage analysis: requirements with no test case, test cases with no requirement link
2. Quality issues per test case: vague steps, missing expected results, compound steps
3. Missing test types: which of (positive / negative / boundary / exploratory) are absent per feature
4. Prioritisation check: are P1s complete before P2/P3 cases are authored?
5. Top 10 recommended additions or corrections

---

## Section 5 — Standards & References Applied

| Standard | Applied Area |
|---|---|
| **ISTQB CTFL (Foundation Level)** | Test design techniques: EP, BVA, Decision Table, State Transition, Use Case |
| **ISTQB CTAL-TA (Test Analyst)** | Advanced test design, test analysis, defect classification |
| **IEEE 829-2008** | Test documentation structure and mandatory fields |
| **ISO/IEC 25010** | Quality characteristics: functionality, reliability, usability, security |
| **WCAG 2.1 AA** | Accessibility manual test checklist |
| **OWASP Testing Guide v4.2** | Security negative test cases (XSS, injection probes in input fields) |
| **Agile Testing Quadrants (Marick/Crispin)** | Categorising manual test types by purpose and audience |
| **Companion: Test Strategy Skill** | Risk tiers, quality philosophy, shift-left gate, entry/exit criteria |
| **Companion: Test Plan Skill** | Project scope, environments, defect severity/priority scale, test data strategy |
| **GreenKart Requirements Doc** | `requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx` |
| **GreenKart Knowledge Skill** | `.claude/skills/veg_buying_ecommercesite/knowledge.md` |
