# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Automation practice repository targeting the **GreenKart** vegetable & fruit e-commerce site:  
`https://rahulshettyacademy.com/seleniumPractise/#/`

AngularJS SPA with hash routing. No backend — cart state is in-memory only (clears on page refresh).

## Site Knowledge

Full buying-flow requirements and locator reference:

- **Requirements doc:** `requirements_veg_ecommerce/GreenKart_BuyingFlow_Requirements.docx`
- **Knowledge skill:** `.claude/skills/veg_buying_ecommercesite/knowledge.md`

The knowledge skill covers the complete purchase flow (landing → search → add to cart → cart review → promo code → checkout → place order → confirmation), the full product catalogue with prices, all locator hints, page routes, and automation gotchas.

## Key Facts for Test Development

- **Valid promo code:** `rahulshettyacademy` (10 % discount)
- **Country dropdown on checkout:** custom AngularJS component — use sendKeys + list-item click, not the Selenium `Select` class
- Locate products by **name text**, not DOM index
- Cart is cleared on page refresh — each test must build its own cart state
- **Automation framework: Playwright + TypeScript** (`greenkart_automation_framework/`)

## Skills Library (`.claude/skills/`)

| Skill Folder | File | Purpose |
|---|---|---|
| `veg_buying_ecommercesite/` | `knowledge.md` | GreenKart site knowledge: flow, locators, test data, gotchas |
| `test_plan_creation/` | `test_plan_skill.md` | QA Lead Architect skill — generates complete IEEE 829 test plans, risk registers, entry/exit criteria, resource plans, metrics |
| `test_strategy/` | `test_strategy_skill.md` | QA Lead Architect skill — generates programme-level test strategy: quality philosophy, test pyramid, shift-left/right, automation strategy, CI/CD gates, security, performance, accessibility, metrics, toolchain governance |
| `automation_architecture/` | `automation_architecture_skill.md` | QA Lead Architect skill — full framework architecture blueprint: 6-layer model, SOLID patterns (POM, COM, Factory, Builder, Strategy, Facade), fixture DI system, configuration & secrets architecture, wait strategy hierarchy, resilience & flakiness policy, observability, parallel execution, CI/CD pipeline, TypeScript strictness, ESLint governance, ADR template, PR review checklist |
| `automation_test_suite_creation/` | `automation_test_suite_skill.md` | QA Lead Architect + SDET skill — STEAM filter (which manual TCs to automate), ROI formula, POM architecture spec, Playwright+pytest framework structure, wait strategy, data-driven patterns, CI/CD pipeline YAML, Allure reporting, maintenance policy, 23 pre-specified GreenKart automation TCs with POM method calls |
| `manual_test_suite_creation/` | `manual_test_suite_skill.md` | QA Lead Architect + Manual Tester skill — test design techniques (EP, BVA, Decision Table, State Transition, Error Guessing, Exploratory charters), test case anatomy standards, defect reporting, RTM, suite organisation, cross-browser and accessibility checklists, full pre-filled GreenKart test cases |
| `review_code/` | `review_code_skill.md` | QA Lead Architect skill — Playwright TypeScript code review: 10 dimensions (TypeScript quality, POM compliance, locator quality, wait strategy, test isolation, assertions, test structure, test data, observability, GreenKart-specific gotchas), severity scale, graded finding report |
| `review_manual_test_suite/` | `review_manual_test_suite_skill.md` | QA Lead Architect skill — Manual test suite review: buying-flow coverage map, test case anatomy, step quality, design technique application (EP, BVA, Decision Table, State Transition), test data precision, expected results correctness, GreenKart-specific UI behaviours |
| `review_steam_filter/` | `review_steam_filter_skill.md` | QA Lead Architect skill — STEAM filter review: inclusion/exclusion decision audit, ROI justification, coverage balance, implementation readiness (POM mapping, locator hints, assertable expected results), tag strategy alignment with CI gates |

## Project Structure

| Folder | Purpose |
|---|---|
| `requirements_veg_ecommerce/` | Site requirements Word documents |
| `manual_test_suite/` | Manual test cases — `GreenKart_Manual_Test_Suite.xlsx` (30 TCs, all buying-flow areas) |
| `automation_test_suite/` | STEAM-filtered automation TCs — `GreenKart_Automation_Test_Suite.xlsx` (20 TCs + Coverage Map + STEAM Legend) |
| `greenkart_automation_framework/` | Playwright + TypeScript automation framework — 25 source files, 6-layer POM architecture |
| `.claude/skills/` | QA skill knowledge bases (see table above) |
| `.claude/commands/` | Claude Code slash commands |

### Excel column standard (both test suite files)
`Test Case ID` · `Test Case Title` · `Test Steps` · `Test Data` · `Expected Results` · `Actual Results`

Automation file additionally has: `Priority` · `Test Tag` · `Playwright Method / Fixture` · `Status`
