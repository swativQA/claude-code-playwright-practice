import { defineConfig, devices } from '@playwright/test';
import { config }                from './data/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries:  process.env.CI ? 2 : 0,
  workers:  process.env.CI ? 4 : undefined,
  timeout:  config.timeouts.navigation,
  expect:   { timeout: config.timeouts.assertion },

  reporter: [
    ['html',            { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright'],
    process.env.CI ? ['github'] : ['list'],
  ],

  use: {
    baseURL:           config.baseUrl,
    headless:          !!process.env.CI,
    screenshot:        'only-on-failure',
    video:             'retain-on-failure',
    trace:             'on-first-retry',
    actionTimeout:     config.timeouts.action,
    navigationTimeout: config.timeouts.navigation,
  },

  projects: [
    {
      name: 'smoke-chromium',
      grep: /@smoke/,
      use:  { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium',
      grep: /@regression/,
      use:  { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      grep: /@regression/,
      use:  { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      grep: /@regression/,
      use:  { ...devices['Desktop Safari'] },
    },
  ],
});
